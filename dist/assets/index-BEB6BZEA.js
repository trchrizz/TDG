var Ud=Object.defineProperty;var Nd=(i,t,e)=>t in i?Ud(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Y=(i,t,e)=>Nd(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();var ve,gu,_i,Da,xo,_u,ro,vu,Fc,Ua,Do=Symbol.for("pv"),Mo={},yo=[],Fd=/^m(i|n|o|s|text|space)$/,Oc=Array.isArray,xu=yo.slice,Wi=Object.assign;function zi(i){i&&i.parentNode&&i.remove()}function oo(i,t,e,n,s){var r={type:i,props:t,key:e,ref:n,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Do,__v:s||++gu,__i:-1,__u:0};return!s&&ve.vnode&&ve.vnode(r),r}function Xi(i){return i.children}function ao(i,t){this.props=i,this.context=t,this.__g=0}function yi(i,t){if(t==null)return i.__&&yi(i.__,i.__i+1);for(var e;t<i.__k.length;t++)if((e=i.__k[t])&&e.__e)return e.__e;return typeof i.type!="function"||i.props.__P?null:yi(i)}function Od(i){var t,e=i.__v,n=e.__e,s=[],r=[],o=i.__P;o&&((t=Wi({constructor:Do},e)).__v=e.__v+1,ve.vnode&&ve.vnode(t),Bc(o,t,e,i.__n,o.namespaceURI,32&e.__u?[n]:null,s,n||yi(e),32&e.__u,r),t.__v=e.__v,t.__.__k[t.__i]=t,Eu(s,t,r),e.__=e.__e=null,t.__e!=n&&Mu(t))}function Mu(i){if((i=i.__)&&i.__c&&!i.props.__P)return i.__e=null,i.__k.some(function(t){return t&&(i.__e=t.__e)}),Mu(i)}function xl(i){(8&i.__g||(i.__g|=8,_i.push(i),xo++))&&Da==ve.debounceRendering||((Da=ve.debounceRendering)||queueMicrotask)(yu)}function yu(){try{for(var i,t=1;_i.length;)_i.length>t&&_i.sort(_u),i=_i.shift(),t=_i.length,8&i.__g&&Od(i)}finally{(xo=_i.length)&&(Da||queueMicrotask)(yu)}}function wu(i,t,e,n,s,r,o,a,c,l,h){var u,f,d,g,_,p,m=n.__k||yo,x=t.length;for(c=Bd(e,t,m,c,x),u=0;u<x;u++)(d=e.__k[u])!=null&&(f=~d.__i&&m[d.__i]||Mo,d.__i=u,p=Bc(i,d,f,s,r,o,a,c,l,h),g=d.__e,(f.ref!=d.ref||8&f.__u)&&(f.ref&&zc(f.ref,null,d,f),d.ref&&h.push(d.ref,d.__c||g,d)),_=_||g,4&d.__u?(c=Su(d,c,i,!f.__v),f.__e&&(f.__e=null)):typeof d.type=="function"&&p!==void 0?c=p:g&&(c=g.nextSibling),d.__u&=-21);return e.__e=_,c}function Bd(i,t,e,n,s){var r,o,a,c,l,h,u,f,d,g=e.length,_=g,p=0,m=0,x=i.__k=Array(s);for(r=0;r<s;r++)(o=t[r])!=null&&typeof o!="boolean"&&typeof o!="function"?(typeof o!="object"||o.constructor===String?o=x[r]=oo(null,o):Oc(o)?o=x[r]=oo(Xi,{children:o}):o.constructor===Do&&o.__b?o=x[r]=oo(o.type,o.props,o.key,o.ref,o.__v):x[r]=o,c=r+p,o.__=i,o.__b=i.__b+1,a=null,~(l=o.__i=zd(o,e,c,_))&&(_--,(a=e[l])&&(a.__u|=2)),a&&a.__v?(o.__u|=16,l==c-1?p--:l==c+1?p++:l!=c&&(l>c?p--:p++,m=1)):(~l||(s>g?p--:s<g&&p++),typeof o.type!="function"&&(o.__u|=4))):x[r]=null;if(m){for(h=[],u=[],r=0;r<s;r++)if((o=x[r])&&16&o.__u){for(p=0,f=h.length;p<f;)h[d=p+f>>1]<o.__i?p=d+1:f=d;h[p]=o.__i,u[r]=p+1}for(p=h.length;r--;)u[r]&&(u[r]==p?p--:x[r].__u|=4)}if(_)for(r=0;r<g;r++)!(a=e[r])||2&a.__u||(a.__e==n&&(n=yi(a)),kc(a,a));return n}function Su(i,t,e,n){var s,r,o,a;if(typeof i.type=="function"){if(i.props.__P)return t;if(s=i.__k)for(r=0;r<s.length;r++)s[r]&&(s[r].__=i,t=Su(s[r],t,e,!1));return t}for(t&&!t.parentNode&&(t=yi(i))&&!t.parentNode&&(t=null),o=i.__e,a=t;a&&a.nodeType==8;)a=a.nextSibling;for(o!=a&&(!n&&e.moveBefore&&o.parentNode?e.moveBefore(o,t):e.insertBefore(o,t||null)),t=o;(t=t&&t.nextSibling)&&t.nodeType==8&&!t.data.startsWith("$s"););return t}function zd(i,t,e,n){var s,r=i.key,o=i.type,a=t[e],c=a&&!(2&a.__u);if(a===null&&r==null||c&&r==a.key&&o==a.type)return e;if(n>(c?1:0)){for(s=e-1;s>=0;s--)if((a=t[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s;for(s=e+1;s<t.length;s++)if((a=t[s])&&!(2&a.__u)&&r==a.key&&o==a.type)return s}return-1}function Ml(i,t,e){e==null&&(e=""),t[0]=="-"?i.setProperty(t,e):i[t]=e}function wr(i,t,e,n,s){var r,o;if(t=="style")if(typeof e=="string")i.style.cssText=e;else{if(typeof n=="string"&&(i.style.cssText=n=""),n)for(t in n)e&&t in e||Ml(i.style,t);if(e)for(t in e)n&&e[t]==n[t]||Ml(i.style,t,e[t])}else if(t[0]=="o"&&t[1]=="n")typeof e!="function"&&(e=null),typeof n!="function"&&(n=null),(i.__e||(i.__e={}))[t]=e,e&&n||(o=Ua[t]||(Ua[t]=kd(t)),(i.__a||(i.__a={}))[t]=Fc,r=t!=(t=t.replace(vu,"$1")),(t=t.slice(2))[0]<"a"&&(t=t.toLowerCase()),e?i.addEventListener(t,o,r):i.removeEventListener(t,o,r));else{if(s=="http://www.w3.org/2000/svg")t=t.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(t!="width"&&t!="height"&&t!="href"&&t!="list"&&t!="form"&&t!="tabIndex"&&t!="download"&&t!="rowSpan"&&t!="colSpan"&&t!="role"&&t!="popover"&&t in i)try{return void(i[t]=e??"")}catch{}if(typeof e=="function")return;e==null||e===!1&&t[4]!="-"?i.removeAttribute(t):i.setAttribute(t,t=="popover"&&e==1?"":e)}}function kd(i){return function(t){var e=this.__e;if(e){if(e=e[i],t[ro]==null)t[ro]=Fc++;else if(t[ro]<this.__a[i])return;return e(ve.event?ve.event(t):t)}}}function Bc(i,t,e,n,s,r,o,a,c,l){var h,u,f,d,g,_,p,m,x,y,v,A,S,b,R,M,w,C,U=t.type;if(t.constructor!==Do)return null;128&e.__u&&(c=32&e.__u,h=e.__c.__z)&&(t.__u|=c,u=r=[],h.nodeType==8?a=co(h,r):r.push(h),a=r[0]||a),(h=ve.__b)&&h(t);t:if(typeof U=="function"){f=o.length;try{if(m=t.props,x=(h=U.prototype)&&h.render,y=(h=U.contextType)&&n[h.__c],v=h?y?y.props.value:h.__:n,(d=e.__c)?(t.__c=d,2&d.__g&&(d.__g|=1)):(x?t.__c=d=new U(m,v):(t.__c=d=new ao(m,v),d.constructor=U,d.render=Gd),y&&y.sub(d),d.state||(d.state={}),d.__n=n,d.__g|=8,d.__h=[],d.__k=[]),x&&(d.__s||(d.__s=d.state),U.getDerivedStateFromProps&&(d.__s==d.state&&(d.__s=Wi({},d.__s)),Wi(d.__s,U.getDerivedStateFromProps(m,d.__s)))),g=d.props,_=d.state,d.__v=t,e.__c){if(m!==g&&x&&!U.getDerivedStateFromProps&&d.componentWillReceiveProps&&d.componentWillReceiveProps(m,v),t.__v==e.__v&&!(8&d.__g)||!(4&d.__g)&&d.shouldComponentUpdate&&d.shouldComponentUpdate(m,d.__s,v)===!1){t.__v!=e.__v&&(d.props=m,d.state=d.__s,d.__g&=-9),t.__e=e.__e,t.__k=e.__k,t.__k.some(function(N){N&&(N.__=t)}),yo.push.apply(d.__h,d.__k),d.__k=[],d.__h.length&&o.push(d),a=yi(e);break t}d.componentWillUpdate&&d.componentWillUpdate(m,d.__s,v),x&&d.componentDidUpdate&&d.__h.push(function(){d.componentDidUpdate(g,_,p)})}else x&&!U.getDerivedStateFromProps&&d.componentWillMount&&d.componentWillMount(),x&&d.componentDidMount&&d.__h.push(d.componentDidMount);d.context=v,d.props=m,d.__P=i,d.__g&=-5,A=ve.__r,S=x?25:0;do d.__g&=-9,A&&A(t),h=d.render(d.props,d.state=d.__s,d.context);while(8&d.__g&&++S<25);x&&(yo.push.apply(d.__h,d.__k),d.__k=[]),d.state=d.__s,d.getChildContext&&(n=Wi({},n,d.getChildContext())),x&&e.__c&&d.getSnapshotBeforeUpdate&&(p=d.getSnapshotBeforeUpdate(g,_)),b=h&&h.type===Xi&&h.key==null?h.props.children:h,m.__P&&(h=a,s=(i=m.__P).namespaceURI,c=r=null,e.props&&e.props.__P!=i&&(e.__k.some(function(N){N&&kc(N,N)}),e.__k=null),a=e.__k?yi(e,0):null),a=wu(i,Oc(b)?b:[b],t,e,n,s,r,o,a,c,l),m.__P&&(t.__e=null,a=h),t.__u&=-161,u&&u.some(zi),d.__h.length&&o.push(d),1&d.__g&&(d.__g&=-4)}catch(N){if(o.length=f,t.__v=null,c||r)if(N&&N.then){if(t.__u|=128|c,r){for(~(w=r.indexOf(a||void 0))||(w=r.length);(C=r[w-1])&&C.nodeType==8;)w--;for(;w<r.length;w++)if(C=r[w])if(r[w]=null,R){if(C==M)break}else{if(C.nodeType!=8)break;C.data.startsWith("$s")&&(M=co(R=C))}}if(!R){for(;a&&a.nodeType==8&&a.nextSibling;)a=a.nextSibling;R=a}(h=co(R=t.__c.__z||(t.__c.__z=R)))?(t.__e=R,a=h):t.__e=a,a=a&&a.nextSibling}else r&&r.some(zi);else t.__e=e.__e;t.__k||(t.__k=e.__k||[]),N&&N.then||bu(t),ve.__e(N,t,e)}}else a=t.__e=Hd(e.__e,t,e,n,s,r,o,c,l,i);return(h=ve.diffed)&&h(t),a}function co(i,t){if(i&&i.nodeType==8&&i.data.startsWith("$s"))for(var e=1;i=i.nextSibling;){if(i.nodeType==8){if(i.data.startsWith("$s"))e++;else if(i.data.startsWith("/$s")&&!--e)return i}t&&t.push(i)}}function bu(i){i&&(i.__c&&(i.__c.__g|=4),i.__k&&i.__k.some(bu))}function Eu(i,t,e){for(var n=0;n<e.length;)zc(e[n++],e[n++],e[n++]);ve.__c&&ve.__c(t,i),i.some(function(s){try{i=s.__h,s.__h=[],i.some(function(r){r.call(s)})}catch(r){ve.__e(r,s.__v)}})}function Hd(i,t,e,n,s,r,o,a,c,l){var h,u,f,d,g,_,p,m,x=e.props||Mo,y=t.props,v=t.type;if(v=="svg"?s="http://www.w3.org/2000/svg":v=="math"?s="http://www.w3.org/1998/Math/MathML":s||(s="http://www.w3.org/1999/xhtml"),r){for(h=0;h<r.length;h++)if((g=r[h])&&(v?g.localName==v:g.nodeType==3)){i=g,r[h]=null;break}}if(!i){if(m=l.ownerDocument||document,!v)return m.createTextNode(y);i=m.createElementNS(s,v,y.is?y:l),a&&(ve.__m&&ve.__m(t,r),a=!1),r=null}if(v){if(l=v=="template"&&i.content||i,r=v=="textarea"&&y.defaultValue!=null?null:r&&xu.call(l.childNodes),!a&&r)for(x={},h=0;h<i.attributes.length;h++)x[(g=i.attributes[h]).name]=g.value;for(h in x)g=x[h],h=="dangerouslySetInnerHTML"?f=g:h=="children"||h in y||h=="value"&&"defaultValue"in y||h=="checked"&&"defaultChecked"in y||wr(i,h,null,g,s);for(h in y)g=y[h],h=="children"?d=g:h=="dangerouslySetInnerHTML"?u=g:h=="value"?_=g:h=="checked"?p=g:a&&typeof g!="function"||x[h]===g||wr(i,h,g,x[h],s);u?(a||f&&(u.__html==f.__html||u.__html==i.innerHTML)||(i.innerHTML=u.__html),t.__k=[]):(f&&(i.textContent=""),(v=="foreignObject"||s=="http://www.w3.org/1998/Math/MathML"&&Fd.test(v))&&(s="http://www.w3.org/1999/xhtml"),wu(l,Oc(d)?d:[d],t,e,n,s,r,o,r?r[0]:e.__k&&yi(e,0),a,c),r&&r.some(zi)),a&&v!="textarea"||(h="value",v=="progress"&&_==null?i.removeAttribute(h):_==null||_===i[h]&&(v!="progress"||_)||wr(i,h,_,x[h],s),h="checked",p!=null&&p!=i[h]&&wr(i,h,p,x[h],s))}else x===y||a&&i.data==y||(i.data=y);return i}function zc(i,t,e,n){try{typeof i=="function"?t?t.__x=i(t)||1:n&&(n=n.__c||n.__e)&&(t=n.__x)&&(n.__x=null,typeof t=="function"?t():i(null)):i.current=t}catch(s){ve.__e(s,e)}}function kc(i,t,e){var n,s,r,o;if(ve.unmount&&ve.unmount(i),!(n=i.ref)||n.current&&n.current!=i.__e||zc(n,null,t,i),n=i.__c){if(n.componentWillUnmount)try{n.componentWillUnmount()}catch(a){ve.__e(a,t)}n.__P=n.__n=null}if(n=i.__k)for(o=0;o<n.length;o++)n[o]&&kc(n[o],t,typeof i.type!="function"||e&&!i.props.__P);!e&&(n=i.__c)&&(n=n.__z)&&(s=co(n,r=[]))&&(n==i.__e&&r.some(zi),zi(s),zi(n)),e||zi(i.__e),i.__e=i.__c=i.__=null}function Gd(i,t,e){return this.constructor(i,e)}function Vd(i,t){var e,n,s,r;ve.__&&ve.__(i,t),t.nodeType==9&&(t=t.documentElement),n=(e=i&&32&i.__u)?null:t.__k,t.__k=oo(Xi,{children:[i]}),s=[],r=[],Bc(t,t.__k,n||Mo,Mo,t.namespaceURI,n?null:t.firstChild?xu.call(t.childNodes):null,s,n?n.__e:t.firstChild,e,r),Eu(s,t.__k,r),t.__k.props.children=null}ve={__e:function(i,t,e,n){for(var s,r,o;t=t.__;)if((s=t.__c)&&!(1&s.__g)){s.__g|=4;try{if((o=(r=s.constructor)&&r.getDerivedStateFromError)&&s.setState(r.getDerivedStateFromError(i)),s.componentDidCatch&&(s.componentDidCatch(i,n||{}),o=1),o&&8&s.__g)return void(s.__g|=2)}catch(a){i=a}}throw xo=0,i}},gu=0,ao.prototype.setState=function(i,t){var e=this.__s;e&&e!=this.state||(e=this.__s=Wi({},this.state)),typeof i=="function"&&(i=i(Wi({},e),this.props)),i&&(Wi(e,i),this.__v&&(t&&this.__k.push(t),xl(this)))},ao.prototype.forceUpdate=function(i){this.__v&&(this.__g|=4,i&&this.__h.push(i),xl(this))},ao.prototype.render=Xi,_i=[],xo=0,_u=function(i,t){return i.__v.__b-t.__v.__b},ro=Symbol(),vu=/(PointerCapture)$|Capture$/i,Fc=0,Ua={};var Wd=Symbol.for("pv"),Xd=0;function at(i,t,e,n,s,r){t||(t={});var o,a,c=t;if("ref"in c&&typeof i!="function")for(a in c={},t)a=="ref"?o=t[a]:c[a]=t[a];var l={type:i,props:c,key:e,ref:o,__k:null,__:null,__b:0,__e:null,__c:null,constructor:Wd,__v:--Xd,__i:-1,__u:0};return ve.vnode&&ve.vnode(l),l}class Yd{constructor(t,e){Y(this,"world");Y(this,"id");this.world=t,this.id=e}add(t,e){return this.world.addComponent(t,this.id,e),this}get(t){return this.world.getComponent(t,this.id)}has(t){return this.world.hasComponent(t,this.id)}delete(t){return t===void 0?this.world.removeEntity(this.id):this.world.deleteComponent(t,this.id),this}}class qd{constructor(){Y(this,"nextCompId",0);Y(this,"nextEntityId",1);Y(this,"generation",0);Y(this,"entities",new Map);Y(this,"componentMap",new Map);Y(this,"systems",[])}defineComponent(t,e){const n=e??(()=>null),s={id:this.nextCompId++,factory:n,store:new Map};return Object.defineProperty(s,"name",{value:t,enumerable:!1}),this.componentMap.set(s.id,s),s}createEntity(){const t=this.nextEntityId++,e=new Yd(this,t);return this.entities.set(t,e),e}getEntity(t){return this.entities.get(t)}removeEntity(t){if(this.entities.delete(t))for(const e of this.componentMap.values())e.store.delete(t)}query(...t){return this.match(t)}defineSystem(t,e={}){this.systems.push({fn:t,with:e.with?[...e.with]:[],without:e.without?[...e.without]:[]})}step(t){for(const e of this.systems){const n=this.match(e.with);if(n.length>0&&e.without.length>0){let s=0;for(let r=0;r<n.length;r++){const o=n[r];this.hasAny(o.id,e.without)||(n[s++]=o)}n.length=s}e.fn(n,{dt:t})}}clear(){this.entities.clear(),this.nextEntityId=1,this.generation++;for(const t of this.componentMap.values())t.store.clear()}addComponent(t,e,n){if(!this.entities.has(e))return;const s=this.componentMap.get(t.id);s.store.set(e,n===void 0?s.factory():n)}getComponent(t,e){return this.componentMap.get(t.id).store.get(e)}hasComponent(t,e){return this.componentMap.get(t.id).store.has(e)}deleteComponent(t,e){this.componentMap.get(t.id).store.delete(e)}hasAny(t,e){for(let n=0;n<e.length;n++)if(e[n].store.has(t))return!0;return!1}match(t){const e=t.length;if(e===0)return[];let n=t[0];for(let o=1;o<e;o++)t[o].store.size<n.store.size&&(n=t[o]);const s=n.store;if(s.size===0)return[];const r=[];for(const o of s.keys()){let a=!0;for(let c=0;c<e;c++){const l=t[c];if(l!==n&&!l.store.has(o)){a=!1;break}}if(a){const c=this.entities.get(o);c&&r.push(c)}}return r}}function $d(){return new qd}const He={cannon:{id:"cannon",displayName:"Cannon",cost:50,range:2.5,cooldown:1.2,targeting:"first",payload:{type:"projectile",damage:12,speed:24,radius:.8},meshRecipe:"cannon",color:[.35,.55,.8],upgradeTiers:[{cost:75,rangeMultiplier:1.15,cooldownMultiplier:.9,damageMultiplier:1.4},{cost:150,rangeMultiplier:1.2,cooldownMultiplier:.85,damageMultiplier:1.6}]},sniper:{id:"sniper",displayName:"Sniper",cost:90,range:4.5,cooldown:2.2,targeting:"strongest",payload:{type:"projectile",damage:40,radius:0,speed:40},meshRecipe:"sniper",color:[.75,.3,.4],upgradeTiers:[{cost:120,rangeMultiplier:1.2,cooldownMultiplier:.92,damageMultiplier:1.5},{cost:260,rangeMultiplier:1.25,cooldownMultiplier:.9,damageMultiplier:1.8}]},splash:{id:"splash",displayName:"Bomber",cost:80,range:2.8,cooldown:1.8,targeting:"closest",payload:{type:"aoe",damage:8,radius:1.6,speed:18},meshRecipe:"bomber",color:[.8,.7,.3],upgradeTiers:[{cost:100,rangeMultiplier:1.1,cooldownMultiplier:.9,damageMultiplier:1.3},{cost:200,rangeMultiplier:1.15,cooldownMultiplier:.88,damageMultiplier:1.6}]},frost:{id:"frost",displayName:"Frost",cost:70,range:2.2,cooldown:1,targeting:"closest",payload:{type:"projectile",damage:3,speed:28,status:{type:"slow",factor:.5,duration:1.5}},meshRecipe:"frost",color:[.4,.75,.85],upgradeTiers:[{cost:90,rangeMultiplier:1.1,cooldownMultiplier:.85,damageMultiplier:1.2},{cost:180,rangeMultiplier:1.15,cooldownMultiplier:.8,damageMultiplier:1.4}]}},Na={grunt:{id:"grunt",displayName:"Grunt",reward:5,health:20,speed:2.2,damage:1,meshRecipe:"grunt",color:[.75,.35,.35]},runner:{id:"runner",displayName:"Runner",reward:7,health:12,speed:4.2,damage:1,meshRecipe:"runner",color:[.85,.6,.25]},tank:{id:"tank",displayName:"Tank",reward:18,health:90,speed:1.4,damage:3,statusResistance:.5,meshRecipe:"tank",color:[.45,.6,.4]},boss:{id:"boss",displayName:"Boss",reward:60,health:600,speed:1.2,damage:10,meshRecipe:"boss",color:[.6,.25,.7]}},Tu={"plain-01":{id:"plain-01",displayName:"Open Fields",width:16,height:12,tiles:new Array(16*12).fill(0).map((i,t)=>{const e=t%16,n=Math.floor(t/16);return e===2&&n<=3||e===13&&n>=3&&n<=8||n===3&&e>=2&&e<=13||n===8&&e>=0&&e<=13?1:0}),waypoints:[2,50,61,141,128],startWave:{groups:[{defId:"grunt",count:8,spacing:.8},{defId:"runner",count:4,spacing:.5}]}}},jt=$d();function Au(i,t){var a;const e=He[i];if(!e)throw new Error(`Unknown tower def: ${i}`);let n=e.range,s=e.cooldown,r=e.payload.damage;for(let c=0;c<t;c++){const l=(a=e.upgradeTiers)==null?void 0:a[c];if(!l)break;n*=l.rangeMultiplier,s*=l.cooldownMultiplier,r*=l.damageMultiplier}const o=e.payload;return{range:n,cooldown:s,damage:r,kind:o.type,projectileSpeed:o.speed??0,splashRadius:o.radius??0,status:o.status?o.status.type==="burn"?{kind:"burn",factor:0,damagePerSecond:o.status.damagePerSecond,duration:o.status.duration}:{kind:"slow",factor:o.status.factor,damagePerSecond:0,duration:o.status.duration}:void 0}}const oe=jt.defineComponent("Position"),ai=jt.defineComponent("Velocity"),dn=jt.defineComponent("Health"),Ue=jt.defineComponent("Enemy"),fn=jt.defineComponent("Status"),Ee=jt.defineComponent("Tower"),hr=jt.defineComponent("Projectile"),Un=jt.defineComponent("Movable"),We=jt.defineComponent("Dead");jt.defineComponent("SpawnPoint");jt.defineSystem((i,{dt:t})=>{for(const e of i){const n=e.get(oe),s=e.get(ai);n.x+=s.dx*t,n.y+=s.dy*t}},{with:[oe,ai]});jt.defineSystem((i,{dt:t})=>{for(const e of i){const n=e.get(Ee);n.cooldownTimer>0&&(n.cooldownTimer=Math.max(0,n.cooldownTimer-t)),n.recoil>0&&(n.recoil=Math.max(0,n.recoil-t*6))}},{with:[Ee]});jt.defineSystem((i,{dt:t})=>{for(const e of i){const n=e.get(fn);n.remaining-=t,n.kind==="burn"&&n.damagePerSecond>0&&(e.get(dn).current-=n.damagePerSecond*t),n.remaining<=0&&e.delete(fn)}},{with:[fn,dn],without:[We]});function Zd(){jt.clear()}let Fa=null;function Oa(i){Fa=i}function pn(){if(!Fa)throw new Error("Sim context not set. Call setContext before stepping.");return Fa}jt.defineSystem((i,{dt:t})=>{const e=pn(),n=e.map.waypoints,s=n.length-1;for(const r of i){const o=r.get(oe),a=r.get(ai),c=r.get(Ue);let l=c.speed;if(r.has(fn)){const u=r.get(fn);u.kind==="slow"&&u.remaining>0&&(l*=Math.max(.1,1-u.factor))}let h=l*t;for(;h>0&&c.waypointIndex<=s;){const u=n[c.waypointIndex],f=e.tileCenterX[u],d=e.tileCenterY[u],g=f-o.x,_=d-o.y,p=Math.hypot(g,_);if(p<=Math.max(.06,h)){if(o.x=f,o.y=d,h-=p,c.waypointIndex++,c.waypointIndex>s){a.dx=0,a.dy=0,e.lives=Math.max(0,e.lives-c.damage),e.onLivesChange(e.lives),e.onEnemyReachesEnd(),r.add(We,null);break}}else{a.dx=g/p*l,a.dy=_/p*l;break}}}},{with:[oe,ai,Ue,Un],without:[We]});class jd{constructor(t=4){Y(this,"cellSize");Y(this,"cellW");Y(this,"cellH");Y(this,"map",new Map);Y(this,"_px",new Float32Array(0));Y(this,"_py",new Float32Array(0));this.cellSize=t,this.cellW=0,this.cellH=0}resize(t,e){const n=Math.max(1,Math.ceil(t/this.cellSize)),s=Math.max(1,Math.ceil(e/this.cellSize));n!==this.cellW||s!==this.cellH?(this.cellW=n,this.cellH=s,this.map.clear()):this.clear()}key(t,e){return e*this.cellW+t}clampCell(t,e){return t=Math.max(0,Math.min(this.cellW-1,t)),e=Math.max(0,Math.min(this.cellH-1,e)),{cx:t,cy:e}}insert(t,e,n){const{cx:s,cy:r}=this.clampCell(Math.floor(e/this.cellSize),Math.floor(n/this.cellSize));let o=this.map.get(this.key(s,r));o||(o=new Set,this.map.set(this.key(s,r),o)),o.add(t)}clear(){for(const t of this.map.values())t.clear()}query(t,e,n,s){s.length=0;const r=Math.max(0,Math.floor((t-n)/this.cellSize)),o=Math.min(this.cellW-1,Math.floor((t+n)/this.cellSize)),a=Math.max(0,Math.floor((e-n)/this.cellSize)),c=Math.min(this.cellH-1,Math.floor((e+n)/this.cellSize)),l=n*n;for(let u=a;u<=c;u++)for(let f=r;f<=o;f++){const d=this.map.get(this.key(f,u));if(d)for(const g of d)s.push(g)}let h=s.length;for(let u=0;u<h;u++){const f=this._px[s[u]]-t,d=this._py[s[u]]-e;f*f+d*d>l&&(s[u]=s[--h],u--)}s.length=h}setPositions(t,e){this._px=t,this._py=e}}const or=new jd(4);let ki=new Float32Array(4096),ur=new Float32Array(4096);const Sr=[];function Kd(i){if(i<ki.length)return;let t=ki.length*2;for(;t<=i;)t*=2;const e=new Float32Array(t),n=new Float32Array(t);e.set(ki),n.set(ur),ki=e,ur=n}jt.defineSystem(()=>{const i=pn();or.resize(i.width,i.height);for(const t of jt.query(oe,Ue)){if(t.has(We))continue;const e=t.get(oe);Kd(t.id),ki[t.id]=e.x,ur[t.id]=e.y,or.insert(t.id,e.x,e.y)}or.setPositions(ki,ur)},{});jt.defineSystem(i=>{const t=pn(),e=t.map.waypoints;or.setPositions(ki,ur);for(const n of i){const s=n.get(Ee),r=n.get(oe),o=s.range*s.range;if(s.targetId!=null){const l=jt.getEntity(s.targetId);if(l&&l.has(Ue)&&l.has(oe)&&!l.has(We)){const h=l.get(oe),u=h.x-r.x,f=h.y-r.y;if(u*u+f*f<=o)continue}}Sr.length=0,or.query(r.x,r.y,s.range,Sr);let a=null,c=1/0;for(let l=0;l<Sr.length;l++){const h=jt.getEntity(Sr[l]);if(!h||!h.has(Ue)||h.has(We))continue;const u=h.get(Ue),f=h.get(oe),d=f.x-r.x,g=f.y-r.y,_=d*d+g*g;if(_>o)continue;let p;switch(s.targeting){case"closest":p=_;break;case"strongest":p=-h.get(dn).current;break;case"last":{const m=e[Math.min(u.waypointIndex,e.length-1)],x=Math.hypot(t.tileCenterX[m]-f.x,t.tileCenterY[m]-f.y);p=u.waypointIndex-x*.01;break}case"first":default:{const m=e[Math.min(u.waypointIndex,e.length-1)],x=Math.hypot(t.tileCenterX[m]-f.x,t.tileCenterY[m]-f.y);p=-u.waypointIndex+x*.01;break}}p<c&&(c=p,a=h.id)}s.targetId=a}},{with:[oe,Ee]});jt.defineSystem(i=>{for(const t of i){const e=t.get(Ee);if(e.cooldownTimer>0||e.targetId==null)continue;const n=jt.getEntity(e.targetId);if(!n||!n.has(Ue)||n.has(We)){e.targetId=null;continue}const s=t.get(oe),r=n.get(oe);let o=r.x-s.x,a=r.y-s.y;const c=Math.hypot(o,a)||1;if(o/=c,a/=c,e.recoil=1,e.kind==="beam"){Jd(n,e.damage,e.status),e.cooldownTimer=e.cooldown;continue}const l=jt.createEntity();l.add(oe,{x:s.x,y:s.y}),l.add(ai,{dx:o*e.projectileSpeed,dy:a*e.projectileSpeed}),l.add(hr,{targetId:e.targetId,targetX:r.x,targetY:r.y,speed:e.projectileSpeed,damage:e.damage,radius:e.splashRadius,kind:e.kind,visual:e.defId==="cannon"?"shell":e.defId==="splash"?"bomb":e.defId==="sniper"?"bullet":e.defId==="frost"?"frost":e.kind==="aoe"?"bomb":"shell",tracer:e.defId==="sniper"||e.defId==="frost",status:e.status}),l.add(Un,null),e.cooldownTimer=e.cooldown}},{with:[Ee,Un]});function Jd(i,t,e){if(!i||!i.has(dn)||i.has(We)||(i.get(dn).current-=t,!e))return;const n=i.has(Ue)?i.get(Ue).statusResistance:0,s=Math.max(0,e.factor*(1-n)),r=e.kind==="burn"?e.damagePerSecond:0;if(i.has(fn)){const o=i.get(fn);if(o.remaining>0&&o.kind===e.kind){o.factor=Math.max(o.factor,s),o.damagePerSecond=Math.max(o.damagePerSecond,r),o.remaining=Math.max(o.remaining,e.duration);return}}i.add(fn,{kind:e.kind,factor:s,damagePerSecond:r,remaining:e.duration})}jt.defineSystem((i,{dt:t})=>{for(const e of i){const n=e.get(hr),s=e.get(oe),r=n.targetId!=null?jt.getEntity(n.targetId):null;if(r&&r.has(Ue)&&r.has(oe)&&!r.has(We)){const u=r.get(oe);n.targetX=u.x,n.targetY=u.y}if(n.targetX==null||n.targetY==null){e.delete();continue}const o=n.targetX-s.x,a=n.targetY-s.y,c=Math.hypot(o,a),l=Math.max(.4,n.speed*t);if(c<=l){Qd(n,{x:n.targetX,y:n.targetY}),e.delete();continue}const h=e.get(ai);h.dx=o/c*n.speed,h.dy=a/c*n.speed}},{with:[oe,ai,hr,Un]});function Qd(i,t){if(i.kind==="aoe"&&i.radius>0){const e=i.radius*i.radius;for(const n of jt.query(Ue,dn,Un)){if(n.has(We))continue;const s=n.get(oe),r=s.x-t.x,o=s.y-t.y;r*r+o*o<=e&&(n.get(dn).current-=i.damage,yl(n,i.status))}}else{const e=i.targetId!=null?jt.getEntity(i.targetId):null;e&&e.has(dn)&&!e.has(We)&&(e.get(dn).current-=i.damage,yl(e,i.status))}}function yl(i,t){if(!t)return;const e=i.has(Ue)?i.get(Ue).statusResistance:0,n=Math.max(0,t.factor*(1-e)),s=t.kind==="burn"?t.damagePerSecond:0;if(i.has(fn)){const r=i.get(fn);if(r.remaining>0&&r.kind===t.kind){r.factor=Math.max(r.factor,n),r.damagePerSecond=Math.max(r.damagePerSecond,s),r.remaining=Math.max(r.remaining,t.duration);return}}i.add(fn,{kind:t.kind,factor:n,damagePerSecond:s,remaining:t.duration})}jt.defineSystem((i,{dt:t})=>{const e=pn();if(e.waveActive){let n=!0;for(const s of e.waveGroups)if(s.spawned<s.count){for(s.timer+=t;s.timer>=s.spacing&&s.spawned<s.count;)s.timer-=s.spacing,ef(e,s.defId),s.spawned++;s.spawned<s.count&&(n=!1)}n&&tf()===0&&nf(e)}},{});function tf(){let i=0;for(const t of jt.query(Ue,Un))t.has(We)||i++;return i}function ef(i,t){const e=Na[t];if(!e)return;const n=Math.max(1,i.waveIndex),s=1+(n-1)*.16+Math.pow(Math.max(0,n-6),1.6)*.12,r=1+Math.min(.45,(n-1)*.018),o=Math.max(1,Math.round(e.reward*(1+(n-1)*.04)/(1+(n-1)*.02))),a=i.map.waypoints[0],c=jt.createEntity();c.add(oe,{x:i.tileCenterX[a],y:i.tileCenterY[a]}),c.add(ai,{dx:0,dy:0}),c.add(dn,{current:Math.round(e.health*s),max:Math.round(e.health*s)}),c.add(Ue,{defId:e.id,waypointIndex:0,reward:o,damage:e.damage,statusResistance:Math.min(.85,(e.statusResistance??0)+Math.max(0,n-8)*.015),speed:e.speed*r*.5}),c.add(Un,null)}function nf(i){i.waveActive=!1,i.betweenWaves=!0,i.waveGroups=[],i.onWaveCleared()}jt.defineSystem(i=>{const t=pn();let e=!1;for(const n of i)n.get(dn).current<=0&&(n.has(Ue)&&(t.gold+=n.get(Ue).reward,e=!0),n.add(We,null));e&&t.onGoldChange(t.gold)},{with:[dn],without:[We]});jt.defineSystem(i=>{for(const t of i)t.delete()},{with:[We]});function wl(i,t){const e=Tu[i];if(!e)throw new Error(`Unknown map: ${i}`);const n=new Float32Array(e.width*e.height),s=new Float32Array(e.width*e.height);for(let r=0;r<e.height;r++)for(let o=0;o<e.width;o++){const a=r*e.width+o;n[a]=o+.5,s[a]=r+.5}return{map:e,width:e.width+1,height:e.height+1,tileCenterX:n,tileCenterY:s,gold:t.gold??200,lives:t.lives??20,waveIndex:0,waveGroups:[],waveActive:!1,betweenWaves:!0,nextId:1,onEnemyReachesEnd:()=>{},onGoldChange:()=>{},onLivesChange:()=>{},onWaveCleared:()=>{}}}function Sl(i){if(i.waveActive)return;i.waveIndex++;const t=i.waveIndex,e=i.map.startWave,n=1+(t-1)*.18,s=1+(t-1)*.04,r=e.groups.map(o=>({defId:o.defId,count:Math.round(o.count*n),spacing:Math.max(.25,o.spacing/s),spawned:0,timer:0}));if(t>=4&&t%4===0&&r.push({defId:"runner",count:Math.round(5+t*.8),spacing:Math.max(.25,.5/s),spawned:0,timer:-.8}),t>=2){const o=t>=5&&t%5===0;r.push({defId:"tank",count:Math.floor(t*(o?.8:.5)),spacing:Math.max(.9,2.2/s),spawned:0,timer:-1.5})}if(t>=6){const o=1+Math.floor((t-6)/4);r.push({defId:"boss",count:o,spacing:Math.max(2,5/s),spawned:0,timer:-3.5})}i.waveGroups=r,i.waveActive=!0,i.betweenWaves=!1}function sf(i){return 25+i.waveIndex*8}const ko=1/60,bl=8;let ws=0,lo=0,Cu=1,Hc=!1,ar=0,Ba=()=>{};function El(i,t){Pu(),Oa(i),Ba=t,ws=0,Hc=!0,lo=performance.now(),ar=requestAnimationFrame(Ru)}function Ru(i){if(!Hc)return;if(ar=requestAnimationFrame(Ru),pn().lives<=0){lo=i,ws=0,Ba();return}const t=Math.min(.25,Math.max(0,(i-lo)/1e3));ws+=t*Cu,lo=i;let e=0;for(;ws>=ko&&e<bl;)jt.step(ko),ws-=ko,e++;e===bl&&(ws=0),Ba()}function rf(i){Cu=i}function Pu(){Hc=!1,ar&&(cancelAnimationFrame(ar),ar=0)}const Ho=["first","strongest","closest","last"];function of(i){const t=i.get(Ee),e=Ho.indexOf(t.targeting??"first");return t.targeting=Ho[(e+1)%Ho.length],t.targetId=null,t.targeting}function Gc(i,t,e){if(t<0||e<0||t>=i.map.width||e>=i.map.height)return!1;const n=e*i.map.width+t;return i.map.tiles[n]!==0?!1:Vc(t,e)==null}function Vc(i,t){for(const e of jt.query(Ee,Un)){const n=e.get(oe);if(Math.floor(n.x)===i&&Math.floor(n.y)===t)return e}return null}function af(i,t,e,n){const s=He[n];if(!s)return{ok:!1,reason:"unknown-tower"};if(i.gold<s.cost)return{ok:!1,reason:"not-enough-gold"};if(!Gc(i,t,e))return{ok:!1,reason:"invalid-tile"};if(Vc(t,e))return{ok:!1,reason:"occupied"};const r=Au(n,0),o=jt.createEntity();return o.add(oe,{x:t+.5,y:e+.5}),o.add(Ee,{defId:s.id,tier:0,targeting:n==="sniper"?"strongest":"first",cooldownTimer:0,targetId:null,recoil:0,range:r.range,cooldown:r.cooldown,damage:r.damage,kind:r.kind,projectileSpeed:r.projectileSpeed,splashRadius:r.splashRadius,status:r.status}),o.add(Un,null),i.gold-=s.cost,i.onGoldChange(i.gold),{ok:!0,entity:o}}function cf(i,t){var a;const e=t.get(Ee),n=He[e.defId],s=e.tier,r=(a=n.upgradeTiers)==null?void 0:a[s];if(!r)return{ok:!1,reason:"max-tier"};if(i.gold<r.cost)return{ok:!1,reason:"not-enough-gold"};e.tier=s+1;const o=Au(e.defId,e.tier);return e.range=o.range,e.cooldown=o.cooldown,e.damage=o.damage,e.kind=o.kind,e.projectileSpeed=o.projectileSpeed,e.splashRadius=o.splashRadius,e.status=o.status,i.gold-=r.cost,i.onGoldChange(i.gold),{ok:!0}}function lf(i,t){var o,a;if(!t||!t.has(Ee))return{ok:!1,reason:"unknown-tower"};const e=t.get(Ee),n=He[e.defId];let s=n.cost;for(let c=0;c<e.tier;c++)s+=((a=(o=n.upgradeTiers)==null?void 0:o[c])==null?void 0:a.cost)??0;const r=i.betweenWaves?1:.7;return s=Math.floor(s*r),i.gold+=s,i.onGoldChange(i.gold),t.delete(),{ok:!0}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wc="170",hf=0,Tl=1,uf=2,Iu=1,Lu=2,Kn=3,wi=0,Ze=1,rn=2,ei=0,Es=1,on=2,wo=3,Al=4,df=5,Fi=100,ff=101,pf=102,mf=103,gf=104,_f=200,vf=201,xf=202,Mf=203,za=204,ka=205,yf=206,wf=207,Sf=208,bf=209,Ef=210,Tf=211,Af=212,Cf=213,Rf=214,Ha=0,Ga=1,Va=2,Rs=3,Wa=4,Xa=5,Ya=6,qa=7,Du=0,Pf=1,If=2,xi=0,Uu=1,Nu=2,Fu=3,Xc=4,Lf=5,Ou=6,Bu=7,zu=300,Ps=301,Is=302,$a=303,Za=304,Uo=306,dr=1e3,Hi=1001,ja=1002,mn=1003,Df=1004,br=1005,zn=1006,Go=1007,Gi=1008,ci=1009,ku=1010,Hu=1011,fr=1012,Yc=1013,$i=1014,kn=1015,ni=1016,qc=1017,$c=1018,Ls=1020,Gu=35902,Vu=1021,Wu=1022,In=1023,Xu=1024,Yu=1025,Ts=1026,Ds=1027,Zc=1028,jc=1029,qu=1030,Kc=1031,Jc=1033,ho=33776,uo=33777,fo=33778,po=33779,Ka=35840,Ja=35841,Qa=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37808,rc=37809,oc=37810,ac=37811,cc=37812,lc=37813,hc=37814,uc=37815,dc=37816,fc=37817,pc=37818,mc=37819,gc=37820,_c=37821,mo=36492,vc=36494,xc=36495,$u=36283,Mc=36284,yc=36285,wc=36286,Uf=3200,Nf=3201,Zu=0,Ff=1,Jn="",sn="srgb",Os="srgb-linear",No="linear",ue="srgb",es=7680,Cl=519,Of=512,Bf=513,zf=514,ju=515,kf=516,Hf=517,Gf=518,Vf=519,Rl=35044,Bn=35048,Pl="300 es",Qn=2e3,So=2001;class Bs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vo=Math.PI/180,Sc=180/Math.PI;function _r(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function Ge(i,t,e){return Math.max(t,Math.min(e,i))}function Wf(i,t){return(i%t+t)%t}function Wo(i,t,e){return(1-e)*i+e*t}function Ys(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function nn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Gt{constructor(t=0,e=0){Gt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(t,e,n,s,r,o,a,c,l){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],p=s[3],m=s[6],x=s[1],y=s[4],v=s[7],A=s[2],S=s[5],b=s[8];return r[0]=o*_+a*x+c*A,r[3]=o*p+a*y+c*S,r[6]=o*m+a*v+c*b,r[1]=l*_+h*x+u*A,r[4]=l*p+h*y+u*S,r[7]=l*m+h*v+u*b,r[2]=f*_+d*x+g*A,r[5]=f*p+d*y+g*S,r[8]=f*m+d*v+g*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xo.makeScale(t,e)),this}rotate(t){return this.premultiply(Xo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Xo=new Zt;function Ku(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function bo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xf(){const i=bo("canvas");return i.style.display="block",i}const Il={};function ir(i){i in Il||(Il[i]=!0,console.warn(i))}function Yf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function qf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function $f(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ie={enabled:!0,workingColorSpace:Os,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(i.r=ii(i.r),i.g=ii(i.g),i.b=ii(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(i.r=As(i.r),i.g=As(i.g),i.b=As(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Jn?No:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function As(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Ll=[.64,.33,.3,.6,.15,.06],Dl=[.2126,.7152,.0722],Ul=[.3127,.329],Nl=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fl=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[Os]:{primaries:Ll,whitePoint:Ul,transfer:No,toXYZ:Nl,fromXYZ:Fl,luminanceCoefficients:Dl,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:Ll,whitePoint:Ul,transfer:ue,toXYZ:Nl,fromXYZ:Fl,luminanceCoefficients:Dl,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}});let ns;class Zf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ns===void 0&&(ns=bo("canvas")),ns.width=t.width,ns.height=t.height;const n=ns.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ns}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=bo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ii(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ii(e[n]/255)*255):e[n]=ii(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let jf=0;class Ju{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=_r(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yo(s[o].image)):r.push(Yo(s[o]))}else r=Yo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Yo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Kf=0;class je extends Bs{constructor(t=je.DEFAULT_IMAGE,e=je.DEFAULT_MAPPING,n=Hi,s=Hi,r=zn,o=Gi,a=In,c=ci,l=je.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=_r(),this.name="",this.source=new Ju(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dr:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dr:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=zu;je.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,n=0,s=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],_=c[2],p=c[6],m=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(l+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(d+1)/2,A=(m+1)/2,S=(h+f)/4,b=(u+_)/4,R=(g+p)/4;return y>v&&y>A?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=b/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=R/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=b/r,s=R/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-_)/x,this.z=(f-h)/x,this.w=Math.acos((l+d+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jf extends Bs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new je(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ju(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ln extends Jf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Qu extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qf extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Dn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==f||l!==d||h!==g){let p=1-a;const m=c*f+l*d+h*g+u*_,x=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const A=Math.sqrt(y),S=Math.atan2(A,m*x);p=Math.sin(p*S)/A,a=Math.sin(a*S)/A}const v=a*x;if(c=c*p+f*v,l=l*p+d*v,h=h*p+g*v,u=u*p+_*v,p===1-a){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){const d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){const d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ol.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ol.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qo.copy(this).projectOnVector(t),this.sub(qo)}reflect(t){return this.sub(qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qo=new L,Ol=new Dn;class Qi{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(t.matrixWorld),this.union(Er)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(qs),Tr.subVectors(this.max,qs),is.subVectors(t.a,qs),ss.subVectors(t.b,qs),rs.subVectors(t.c,qs),ui.subVectors(ss,is),di.subVectors(rs,ss),Ei.subVectors(is,rs);let e=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Ei.z,Ei.y,ui.z,0,-ui.x,di.z,0,-di.x,Ei.z,0,-Ei.x,-ui.y,ui.x,0,-di.y,di.x,0,-Ei.y,Ei.x,0];return!$o(e,is,ss,rs,Tr)||(e=[1,0,0,0,1,0,0,0,1],!$o(e,is,ss,rs,Tr))?!1:(Ar.crossVectors(ui,di),e=[Ar.x,Ar.y,Ar.z],$o(e,is,ss,rs,Tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Xn=[new L,new L,new L,new L,new L,new L,new L,new L],An=new L,Er=new Qi,is=new L,ss=new L,rs=new L,ui=new L,di=new L,Ei=new L,qs=new L,Tr=new L,Ar=new L,Ti=new L;function $o(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ti.fromArray(i,r);const a=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),c=t.dot(Ti),l=e.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const tp=new Qi,$s=new L,Zo=new L;class zs{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):tp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$s.subVectors(t,this.center);const e=$s.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector($s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($s.copy(t.center).add(Zo)),this.expandByPoint($s.copy(t.center).sub(Zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Yn=new L,jo=new L,Cr=new L,fi=new L,Ko=new L,Rr=new L,Jo=new L;class td{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){jo.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),fi.copy(this.origin).sub(jo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Cr),a=fi.dot(this.direction),c=-fi.dot(Cr),l=fi.lengthSq(),h=Math.abs(1-o*o);let u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(jo).addScaledVector(Cr,f),d}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);const n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,r){Ko.subVectors(e,t),Rr.subVectors(n,t),Jo.crossVectors(Ko,Rr);let o=this.direction.dot(Jo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fi.subVectors(this.origin,t);const c=a*this.direction.dot(Rr.crossVectors(fi,Rr));if(c<0)return null;const l=a*this.direction.dot(Ko.cross(fi));if(l<0||c+l>o)return null;const h=-a*fi.dot(Jo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,p){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,p)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,_,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),o=1/os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f+_*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,_=l*u;e[0]=f-_*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,d=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+_,e[1]=c*u,e[5]=_*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=o*c,d=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+_,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ep,t,np)}lookAt(t,e,n){const s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),pi.crossVectors(n,ln),pi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),pi.crossVectors(n,ln)),pi.normalize(),Pr.crossVectors(ln,pi),s[0]=pi.x,s[4]=Pr.x,s[8]=ln.x,s[1]=pi.y,s[5]=Pr.y,s[9]=ln.y,s[2]=pi.z,s[6]=Pr.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],p=n[10],m=n[14],x=n[3],y=n[7],v=n[11],A=n[15],S=s[0],b=s[4],R=s[8],M=s[12],w=s[1],C=s[5],U=s[9],N=s[13],V=s[2],Z=s[6],D=s[10],O=s[14],F=s[3],K=s[7],it=s[11],ut=s[15];return r[0]=o*S+a*w+c*V+l*F,r[4]=o*b+a*C+c*Z+l*K,r[8]=o*R+a*U+c*D+l*it,r[12]=o*M+a*N+c*O+l*ut,r[1]=h*S+u*w+f*V+d*F,r[5]=h*b+u*C+f*Z+d*K,r[9]=h*R+u*U+f*D+d*it,r[13]=h*M+u*N+f*O+d*ut,r[2]=g*S+_*w+p*V+m*F,r[6]=g*b+_*C+p*Z+m*K,r[10]=g*R+_*U+p*D+m*it,r[14]=g*M+_*N+p*O+m*ut,r[3]=x*S+y*w+v*V+A*F,r[7]=x*b+y*C+v*Z+A*K,r[11]=x*R+y*U+v*D+A*it,r[15]=x*M+y*N+v*O+A*ut,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],_=t[7],p=t[11],m=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+_*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+p*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+m*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],_=t[13],p=t[14],m=t[15],x=u*p*l-_*f*l+_*c*d-a*p*d-u*c*m+a*f*m,y=g*f*l-h*p*l-g*c*d+o*p*d+h*c*m-o*f*m,v=h*_*l-g*u*l+g*a*d-o*_*d-h*a*m+o*u*m,A=g*u*c-h*_*c-g*a*f+o*_*f+h*a*p-o*u*p,S=e*x+n*y+s*v+r*A;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/S;return t[0]=x*b,t[1]=(_*f*r-u*p*r-_*s*d+n*p*d+u*s*m-n*f*m)*b,t[2]=(a*p*r-_*c*r+_*s*l-n*p*l-a*s*m+n*c*m)*b,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*b,t[4]=y*b,t[5]=(h*p*r-g*f*r+g*s*d-e*p*d-h*s*m+e*f*m)*b,t[6]=(g*c*r-o*p*r-g*s*l+e*p*l+o*s*m-e*c*m)*b,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*b,t[8]=v*b,t[9]=(g*u*r-h*_*r-g*n*d+e*_*d+h*n*m-e*u*m)*b,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*m+e*a*m)*b,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*b,t[12]=A*b,t[13]=(h*_*s-g*u*s+g*n*f-e*_*f-h*n*p+e*u*p)*b,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*p-e*a*p)*b,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*b,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,_=o*h,p=o*u,m=a*u,x=c*l,y=c*h,v=c*u,A=n.x,S=n.y,b=n.z;return s[0]=(1-(_+m))*A,s[1]=(d+v)*A,s[2]=(g-y)*A,s[3]=0,s[4]=(d-v)*S,s[5]=(1-(f+m))*S,s[6]=(p+x)*S,s[7]=0,s[8]=(g+y)*b,s[9]=(p-x)*b,s[10]=(1-(f+_))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=os.set(s[0],s[1],s[2]).length();const o=os.set(s[4],s[5],s[6]).length(),a=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);const l=1/r,h=1/o,u=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,e.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Qn){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let d,g;if(a===Qn)d=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===So)d=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Qn){const c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,d=(n+s)*h;let g,_;if(a===Qn)g=(o+r)*u,_=-2*u;else if(a===So)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const os=new L,Cn=new ee,ep=new L(0,0,0),np=new L(1,1,1),pi=new L,Pr=new L,ln=new L,Bl=new ee,zl=new Dn;class bn{constructor(t=0,e=0,n=0,s=bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zl.setFromEuler(this),this.setFromQuaternion(zl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bn.DEFAULT_ORDER="XYZ";class ed{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ip=0;const kl=new L,as=new Dn,qn=new ee,Ir=new L,Zs=new L,sp=new L,rp=new Dn,Hl=new L(1,0,0),Gl=new L(0,1,0),Vl=new L(0,0,1),Wl={type:"added"},op={type:"removed"},cs={type:"childadded",child:null},Qo={type:"childremoved",child:null};class Ne extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=_r(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ne.DEFAULT_UP.clone();const t=new L,e=new bn,n=new Dn,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Zt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=Ne.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ed,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(Hl,t)}rotateY(t){return this.rotateOnAxis(Gl,t)}rotateZ(t){return this.rotateOnAxis(Vl,t)}translateOnAxis(t,e){return kl.copy(t).applyQuaternion(this.quaternion),this.position.add(kl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hl,t)}translateY(t){return this.translateOnAxis(Gl,t)}translateZ(t){return this.translateOnAxis(Vl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ir.copy(t):Ir.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(Zs,Ir,this.up):qn.lookAt(Ir,Zs,this.up),this.quaternion.setFromRotationMatrix(qn),s&&(qn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(qn),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wl),cs.child=t,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(op),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qn.multiply(t.parent.matrixWorld)),t.applyMatrix4(qn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wl),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ne.DEFAULT_UP=new L(0,1,0);Ne.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Rn=new L,$n=new L,ta=new L,Zn=new L,ls=new L,hs=new L,Xl=new L,ea=new L,na=new L,ia=new L,sa=new de,ra=new de,oa=new de;class Pn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Rn.subVectors(s,e),$n.subVectors(n,e),ta.subVectors(t,e);const o=Rn.dot(Rn),a=Rn.dot($n),c=Rn.dot(ta),l=$n.dot($n),h=$n.dot(ta),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Zn)===null?!1:Zn.x>=0&&Zn.y>=0&&Zn.x+Zn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Zn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Zn.x),c.addScaledVector(o,Zn.y),c.addScaledVector(a,Zn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return sa.setScalar(0),ra.setScalar(0),oa.setScalar(0),sa.fromBufferAttribute(t,e),ra.fromBufferAttribute(t,n),oa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sa,r.x),o.addScaledVector(ra,r.y),o.addScaledVector(oa,r.z),o}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),$n.subVectors(t,e),Rn.cross($n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Rn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Pn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ls.subVectors(s,n),hs.subVectors(r,n),ea.subVectors(t,n);const c=ls.dot(ea),l=hs.dot(ea);if(c<=0&&l<=0)return e.copy(n);na.subVectors(t,s);const h=ls.dot(na),u=hs.dot(na);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ls,o);ia.subVectors(t,r);const d=ls.dot(ia),g=hs.dot(ia);if(g>=0&&d<=g)return e.copy(r);const _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(hs,a);const p=h*g-d*u;if(p<=0&&u-h>=0&&d-g>=0)return Xl.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Xl,a);const m=1/(p+_+f);return o=_*m,a=f*m,e.copy(n).addScaledVector(ls,o).addScaledVector(hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},Lr={h:0,s:0,l:0};function aa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class k{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=Wf(t,1),e=Ge(e,0,1),n=Ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=aa(o,r,t+1/3),this.g=aa(o,r,t),this.b=aa(o,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=sn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){const n=nd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ii(t.r),this.g=ii(t.g),this.b=ii(t.b),this}copyLinearToSRGB(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return ie.fromWorkingColorSpace(qe.copy(this),t),Math.round(Ge(qe.r*255,0,255))*65536+Math.round(Ge(qe.g*255,0,255))*256+Math.round(Ge(qe.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(qe.copy(this),e);const n=qe.r,s=qe.g,r=qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=sn){ie.fromWorkingColorSpace(qe.copy(this),t);const e=qe.r,n=qe.g,s=qe.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(Lr);const n=Wo(mi.h,Lr.h,e),s=Wo(mi.s,Lr.s,e),r=Wo(mi.l,Lr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new k;k.NAMES=nd;let ap=0;class ks extends Bs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=_r(),this.name="",this.blending=Es,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=za,this.blendDst=ka,this.blendEquation=Fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new k(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==za&&(n.blendSrc=this.blendSrc),this.blendDst!==ka&&(n.blendDst=this.blendDst),this.blendEquation!==Fi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(n.stencilFail=this.stencilFail),this.stencilZFail!==es&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ie extends ks{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new k(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new L,Dr=new Gt;class Te{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rl,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Dr.fromBufferAttribute(this,e),Dr.applyMatrix3(t),this.setXY(e,Dr.x,Dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ys(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=nn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ys(e,this.array)),e}setX(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ys(e,this.array)),e}setY(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ys(e,this.array)),e}setZ(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ys(e,this.array)),e}setW(t,e){return this.normalized&&(e=nn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array),s=nn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=nn(e,this.array),n=nn(n,this.array),s=nn(s,this.array),r=nn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rl&&(t.usage=this.usage),t}}class id extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class sd extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class te extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}}let cp=0;const vn=new ee,ca=new Ne,us=new L,hn=new Qi,js=new Qi,Be=new L;class Ce extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=_r(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ku(t)?sd:id)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return ca.lookAt(t),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];js.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(hn.min,js.min),hn.expandByPoint(Be),Be.addVectors(hn.max,js.max),hn.expandByPoint(Be)):(hn.expandByPoint(js.min),hn.expandByPoint(js.max))}hn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Be.fromBufferAttribute(a,l),c&&(us.fromBufferAttribute(t,l),Be.add(us)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new L,c[R]=new L;const l=new L,h=new L,u=new L,f=new Gt,d=new Gt,g=new Gt,_=new L,p=new L;function m(R,M,w){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,w),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),p.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),a[R].add(_),a[M].add(_),a[w].add(_),c[R].add(p),c[M].add(p),c[w].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,M=x.length;R<M;++R){const w=x[R],C=w.start,U=w.count;for(let N=C,V=C+U;N<V;N+=3)m(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const y=new L,v=new L,A=new L,S=new L;function b(R){A.fromBufferAttribute(s,R),S.copy(A);const M=a[R];y.copy(M),y.sub(A.multiplyScalar(A.dot(M))).normalize(),v.crossVectors(S,M);const C=v.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,C)}for(let R=0,M=x.length;R<M;++R){const w=x[R],C=w.start,U=w.count;for(let N=C,V=C+U;N<V;N+=3)b(t.getX(N+0)),b(t.getX(N+1)),b(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let _=0,p=c.length;_<p;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let m=0;m<h;m++)f[g++]=l[d++]}return new Te(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yl=new ee,Ai=new td,Ur=new zs,ql=new L,Nr=new L,Fr=new L,Or=new L,la=new L,Br=new L,$l=new L,zr=new L;class Dt extends Ne{constructor(t=new Ce,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Br.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(la.fromBufferAttribute(u,t),o?Br.addScaledVector(la,h):Br.addScaledVector(la.sub(e),h))}e.add(Br)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ur.copy(n.boundingSphere),Ur.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(Ur.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Ur,ql)===null||Ai.origin.distanceToSquared(ql)>(t.far-t.near)**2))&&(Yl.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(Yl),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],m=o[p.materialIndex],x=Math.max(p.start,d.start),y=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=x,A=y;v<A;v+=3){const S=a.getX(v),b=a.getX(v+1),R=a.getX(v+2);s=kr(this,m,t,n,l,h,u,S,b,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const x=a.getX(p),y=a.getX(p+1),v=a.getX(p+2);s=kr(this,o,t,n,l,h,u,x,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const p=f[g],m=o[p.materialIndex],x=Math.max(p.start,d.start),y=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let v=x,A=y;v<A;v+=3){const S=v,b=v+1,R=v+2;s=kr(this,m,t,n,l,h,u,S,b,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){const x=p,y=p+1,v=p+2;s=kr(this,o,t,n,l,h,u,x,y,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function lp(i,t,e,n,s,r,o,a){let c;if(t.side===Ze?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===wi,a),c===null)return null;zr.copy(a),zr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(zr);return l<e.near||l>e.far?null:{distance:l,point:zr.clone(),object:i}}function kr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Nr),i.getVertexPosition(c,Fr),i.getVertexPosition(l,Or);const h=lp(i,t,e,n,Nr,Fr,Or,$l);if(h){const u=new L;Pn.getBarycoord($l,Nr,Fr,Or,u),s&&(h.uv=Pn.getInterpolatedAttribute(s,a,c,l,u,new Gt)),r&&(h.uv1=Pn.getInterpolatedAttribute(r,a,c,l,u,new Gt)),o&&(h.normal=Pn.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new L,materialIndex:0};Pn.getNormal(Nr,Fr,Or,f.normal),h.face=f,h.barycoord=u}return h}class Ht extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function g(_,p,m,x,y,v,A,S,b,R,M){const w=v/b,C=A/R,U=v/2,N=A/2,V=S/2,Z=b+1,D=R+1;let O=0,F=0;const K=new L;for(let it=0;it<D;it++){const ut=it*C-N;for(let dt=0;dt<Z;dt++){const ct=dt*w-U;K[_]=ct*x,K[p]=ut*y,K[m]=V,l.push(K.x,K.y,K.z),K[_]=0,K[p]=0,K[m]=S>0?1:-1,h.push(K.x,K.y,K.z),u.push(dt/b),u.push(1-it/R),O+=1}}for(let it=0;it<R;it++)for(let ut=0;ut<b;ut++){const dt=f+ut+Z*it,ct=f+ut+Z*(it+1),B=f+(ut+1)+Z*(it+1),j=f+(ut+1)+Z*it;c.push(dt,ct,j),c.push(ct,B,j),F+=6}a.addGroup(d,F,M),d+=F,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ht(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Us(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Je(i){const t={};for(let e=0;e<i.length;e++){const n=Us(i[e]);for(const s in n)t[s]=n[s]}return t}function hp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const pr={clone:Us,merge:Je};var up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qe extends ks{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=up,this.fragmentShader=dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Us(t.uniforms),this.uniformsGroups=hp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class od extends Ne{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gi=new L,Zl=new Gt,jl=new Gt;class un extends od{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Sc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sc*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,Zl,jl),e.subVectors(jl,Zl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Vo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ds=-90,fs=1;class fp extends Ne{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new un(ds,fs,t,e);s.layers=this.layers,this.add(s);const r=new un(ds,fs,t,e);r.layers=this.layers,this.add(r);const o=new un(ds,fs,t,e);o.layers=this.layers,this.add(o);const a=new un(ds,fs,t,e);a.layers=this.layers,this.add(a);const c=new un(ds,fs,t,e);c.layers=this.layers,this.add(c);const l=new un(ds,fs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===So)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ad extends je{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ps,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class pp extends Ln{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ad(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ht(5,5,5),r=new Qe({name:"CubemapFromEquirect",uniforms:Us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:ei});r.uniforms.tEquirect.value=e;const o=new Dt(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=zn),new fp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const ha=new L,mp=new L,gp=new Zt;class Ui{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ha.subVectors(n,e).cross(mp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ha),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||gp.getNormalMatrix(t),s=this.coplanarPoint(ha).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ci=new zs,Hr=new L;class Qc{constructor(t=new Ui,e=new Ui,n=new Ui,s=new Ui,r=new Ui,o=new Ui){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qn){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],_=s[10],p=s[11],m=s[12],x=s[13],y=s[14],v=s[15];if(n[0].setComponents(c-r,f-l,p-d,v-m).normalize(),n[1].setComponents(c+r,f+l,p+d,v+m).normalize(),n[2].setComponents(c+o,f+h,p+g,v+x).normalize(),n[3].setComponents(c-o,f-h,p-g,v-x).normalize(),n[4].setComponents(c-a,f-u,p-_,v-y).normalize(),e===Qn)n[5].setComponents(c+a,f+u,p+_,v+y).normalize();else if(e===So)n[5].setComponents(a,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Hr.x=s.normal.x>0?t.max.x:t.min.x,Hr.y=s.normal.y>0?t.max.y:t.min.y,Hr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function cd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _p(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class gn extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],_=[],p=[];for(let m=0;m<h;m++){const x=m*f-o;for(let y=0;y<l;y++){const v=y*u-r;g.push(v,-x,0),_.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){const y=x+l*m,v=x+l*(m+1),A=x+1+l*(m+1),S=x+1+l*m;d.push(y,v,S),d.push(v,A,S)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.width,t.height,t.widthSegments,t.heightSegments)}}var vp=`#ifdef USE_ALPHAHASH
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
}`,Jt={alphahash_fragment:vp,alphahash_pars_fragment:xp,alphamap_fragment:Mp,alphamap_pars_fragment:yp,alphatest_fragment:wp,alphatest_pars_fragment:Sp,aomap_fragment:bp,aomap_pars_fragment:Ep,batching_pars_vertex:Tp,batching_vertex:Ap,begin_vertex:Cp,beginnormal_vertex:Rp,bsdfs:Pp,iridescence_fragment:Ip,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Dp,clipping_planes_pars_fragment:Up,clipping_planes_pars_vertex:Np,clipping_planes_vertex:Fp,color_fragment:Op,color_pars_fragment:Bp,color_pars_vertex:zp,color_vertex:kp,common:Hp,cube_uv_reflection_fragment:Gp,defaultnormal_vertex:Vp,displacementmap_pars_vertex:Wp,displacementmap_vertex:Xp,emissivemap_fragment:Yp,emissivemap_pars_fragment:qp,colorspace_fragment:$p,colorspace_pars_fragment:Zp,envmap_fragment:jp,envmap_common_pars_fragment:Kp,envmap_pars_fragment:Jp,envmap_pars_vertex:Qp,envmap_physical_pars_fragment:h0,envmap_vertex:t0,fog_vertex:e0,fog_pars_vertex:n0,fog_fragment:i0,fog_pars_fragment:s0,gradientmap_pars_fragment:r0,lightmap_pars_fragment:o0,lights_lambert_fragment:a0,lights_lambert_pars_fragment:c0,lights_pars_begin:l0,lights_toon_fragment:u0,lights_toon_pars_fragment:d0,lights_phong_fragment:f0,lights_phong_pars_fragment:p0,lights_physical_fragment:m0,lights_physical_pars_fragment:g0,lights_fragment_begin:_0,lights_fragment_maps:v0,lights_fragment_end:x0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:w0,logdepthbuf_vertex:S0,map_fragment:b0,map_pars_fragment:E0,map_particle_fragment:T0,map_particle_pars_fragment:A0,metalnessmap_fragment:C0,metalnessmap_pars_fragment:R0,morphinstance_vertex:P0,morphcolor_vertex:I0,morphnormal_vertex:L0,morphtarget_pars_vertex:D0,morphtarget_vertex:U0,normal_fragment_begin:N0,normal_fragment_maps:F0,normal_pars_fragment:O0,normal_pars_vertex:B0,normal_vertex:z0,normalmap_pars_fragment:k0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:V0,iridescence_pars_fragment:W0,opaque_fragment:X0,packing:Y0,premultiplied_alpha_fragment:q0,project_vertex:$0,dithering_fragment:Z0,dithering_pars_fragment:j0,roughnessmap_fragment:K0,roughnessmap_pars_fragment:J0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:tm,shadowmap_vertex:em,shadowmask_pars_fragment:nm,skinbase_vertex:im,skinning_pars_vertex:sm,skinning_vertex:rm,skinnormal_vertex:om,specularmap_fragment:am,specularmap_pars_fragment:cm,tonemapping_fragment:lm,tonemapping_pars_fragment:hm,transmission_fragment:um,transmission_pars_fragment:dm,uv_pars_fragment:fm,uv_pars_vertex:pm,uv_vertex:mm,worldpos_vertex:gm,background_vert:_m,background_frag:vm,backgroundCube_vert:xm,backgroundCube_frag:Mm,cube_vert:ym,cube_frag:wm,depth_vert:Sm,depth_frag:bm,distanceRGBA_vert:Em,distanceRGBA_frag:Tm,equirect_vert:Am,equirect_frag:Cm,linedashed_vert:Rm,linedashed_frag:Pm,meshbasic_vert:Im,meshbasic_frag:Lm,meshlambert_vert:Dm,meshlambert_frag:Um,meshmatcap_vert:Nm,meshmatcap_frag:Fm,meshnormal_vert:Om,meshnormal_frag:Bm,meshphong_vert:zm,meshphong_frag:km,meshphysical_vert:Hm,meshphysical_frag:Gm,meshtoon_vert:Vm,meshtoon_frag:Wm,points_vert:Xm,points_frag:Ym,shadow_vert:qm,shadow_frag:$m,sprite_vert:Zm,sprite_frag:jm},wt={common:{diffuse:{value:new k(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new k(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new k(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new k(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},On={basic:{uniforms:Je([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:Je([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new k(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:Je([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new k(0)},specular:{value:new k(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:Je([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new k(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:Je([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new k(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:Je([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:Je([wt.points,wt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:Je([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:Je([wt.common,wt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:Je([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:Je([wt.sprite,wt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:Je([wt.common,wt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:Je([wt.lights,wt.fog,{color:{value:new k(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};On.physical={uniforms:Je([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new k(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new k(0)},specularColor:{value:new k(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const Gr={r:0,b:0,g:0},Ri=new bn,Km=new ee;function Jm(i,t,e,n,s,r,o){const a=new k(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function _(x){let y=!1;const v=g(x);v===null?m(a,c):v&&v.isColor&&(m(v,1),y=!0);const A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,y){const v=g(y);v&&(v.isCubeTexture||v.mapping===Uo)?(h===void 0&&(h=new Dt(new Ht(1,1,1),new Qe({name:"BackgroundCubeMaterial",uniforms:Us(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,S,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ri.copy(y.backgroundRotation),Ri.x*=-1,Ri.y*=-1,Ri.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ri.y*=-1,Ri.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Km.makeRotationFromEuler(Ri)),h.material.toneMapped=ie.getTransfer(v.colorSpace)!==ue,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Dt(new gn(2,2),new Qe({name:"BackgroundMaterial",uniforms:Us(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ie.getTransfer(v.colorSpace)!==ue,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,y){x.getRGB(Gr,rd(i)),n.buffers.color.setClear(Gr.r,Gr.g,Gr.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:_,addToRenderList:p}}function Qm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(w,C,U,N,V){let Z=!1;const D=u(N,U,C);r!==D&&(r=D,l(r.object)),Z=d(w,N,U,V),Z&&g(w,N,U,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,v(w,C,U,N),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return i.createVertexArray()}function l(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,C,U){const N=U.wireframe===!0;let V=n[w.id];V===void 0&&(V={},n[w.id]=V);let Z=V[C.id];Z===void 0&&(Z={},V[C.id]=Z);let D=Z[N];return D===void 0&&(D=f(c()),Z[N]=D),D}function f(w){const C=[],U=[],N=[];for(let V=0;V<e;V++)C[V]=0,U[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:N,object:w,attributes:{},index:null}}function d(w,C,U,N){const V=r.attributes,Z=C.attributes;let D=0;const O=U.getAttributes();for(const F in O)if(O[F].location>=0){const it=V[F];let ut=Z[F];if(ut===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(ut=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(ut=w.instanceColor)),it===void 0||it.attribute!==ut||ut&&it.data!==ut.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function g(w,C,U,N){const V={},Z=C.attributes;let D=0;const O=U.getAttributes();for(const F in O)if(O[F].location>=0){let it=Z[F];it===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(it=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(it=w.instanceColor));const ut={};ut.attribute=it,it&&it.data&&(ut.data=it.data),V[F]=ut,D++}r.attributes=V,r.attributesNum=D,r.index=N}function _(){const w=r.newAttributes;for(let C=0,U=w.length;C<U;C++)w[C]=0}function p(w){m(w,0)}function m(w,C){const U=r.newAttributes,N=r.enabledAttributes,V=r.attributeDivisors;U[w]=1,N[w]===0&&(i.enableVertexAttribArray(w),N[w]=1),V[w]!==C&&(i.vertexAttribDivisor(w,C),V[w]=C)}function x(){const w=r.newAttributes,C=r.enabledAttributes;for(let U=0,N=C.length;U<N;U++)C[U]!==w[U]&&(i.disableVertexAttribArray(U),C[U]=0)}function y(w,C,U,N,V,Z,D){D===!0?i.vertexAttribIPointer(w,C,U,V,Z):i.vertexAttribPointer(w,C,U,N,V,Z)}function v(w,C,U,N){_();const V=N.attributes,Z=U.getAttributes(),D=C.defaultAttributeValues;for(const O in Z){const F=Z[O];if(F.location>=0){let K=V[O];if(K===void 0&&(O==="instanceMatrix"&&w.instanceMatrix&&(K=w.instanceMatrix),O==="instanceColor"&&w.instanceColor&&(K=w.instanceColor)),K!==void 0){const it=K.normalized,ut=K.itemSize,dt=t.get(K);if(dt===void 0)continue;const ct=dt.buffer,B=dt.type,j=dt.bytesPerElement,lt=B===i.INT||B===i.UNSIGNED_INT||K.gpuType===Yc;if(K.isInterleavedBufferAttribute){const st=K.data,ht=st.stride,_t=K.offset;if(st.isInstancedInterleavedBuffer){for(let X=0;X<F.locationSize;X++)m(F.location+X,st.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let X=0;X<F.locationSize;X++)p(F.location+X);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let X=0;X<F.locationSize;X++)y(F.location+X,ut/F.locationSize,B,it,ht*j,(_t+ut/F.locationSize*X)*j,lt)}else{if(K.isInstancedBufferAttribute){for(let st=0;st<F.locationSize;st++)m(F.location+st,K.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let st=0;st<F.locationSize;st++)p(F.location+st);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let st=0;st<F.locationSize;st++)y(F.location+st,ut/F.locationSize,B,it,ut*j,ut/F.locationSize*st*j,lt)}}else if(D!==void 0){const it=D[O];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(F.location,it);break;case 3:i.vertexAttrib3fv(F.location,it);break;case 4:i.vertexAttrib4fv(F.location,it);break;default:i.vertexAttrib1fv(F.location,it)}}}}x()}function A(){R();for(const w in n){const C=n[w];for(const U in C){const N=C[U];for(const V in N)h(N[V].object),delete N[V];delete C[U]}delete n[w]}}function S(w){if(n[w.id]===void 0)return;const C=n[w.id];for(const U in C){const N=C[U];for(const V in N)h(N[V].object),delete N[V];delete C[U]}delete n[w.id]}function b(w){for(const C in n){const U=n[C];if(U[w.id]===void 0)continue;const N=U[w.id];for(const V in N)h(N[V].object),delete N[V];delete U[w.id]}}function R(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfProgram:b,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function tg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function eg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(b){return!(b!==In&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const R=b===ni&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==ci&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==kn&&!R)}function c(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:A,maxSamples:S}}function ng(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ui,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):l();else{const x=r?0:n,y=x*4;let v=m.clippingState||null;c.value=v,v=h(g,f,y,d);for(let A=0;A!==y;++A)v[A]=e[A];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const m=d+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,v=d;y!==_;++y,v+=4)o.copy(u[y]).applyMatrix4(x,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function ig(i){let t=new WeakMap;function e(o,a){return a===$a?o.mapping=Ps:a===Za&&(o.mapping=Is),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===$a||a===Za)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new pp(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class tl extends od{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ss=4,Kl=[.125,.215,.35,.446,.526,.582],Oi=20,ua=new tl,Jl=new k;let da=null,fa=0,pa=0,ma=!1;const Ni=(1+Math.sqrt(5))/2,ps=1/Ni,Ql=[new L(-Ni,ps,0),new L(Ni,ps,0),new L(-ps,0,Ni),new L(ps,0,Ni),new L(0,Ni,-ps),new L(0,Ni,ps),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class bc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){da=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(da,fa,pa),this._renderer.xr.enabled=ma,t.scissorTest=!1,Vr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ps||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),da=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:ni,format:In,colorSpace:Os,depthBuffer:!1},s=th(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=th(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sg(r)),this._blurMaterial=rg(r,t,e)}return s}_compileMaterial(t){const e=new Dt(this._lodPlanes[0],t);this._renderer.compile(e,ua)}_sceneToCubeUV(t,e,n,s){const a=new un(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Jl),h.toneMapping=xi,h.autoClear=!1;const d=new Ie({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),g=new Dt(new Ht,d);let _=!1;const p=t.background;p?p.isColor&&(d.color.copy(p),t.background=null,_=!0):(d.color.copy(Jl),_=!0);for(let m=0;m<6;m++){const x=m%3;x===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):x===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const y=this._cubeSize;Vr(s,x*y,m>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ps||t.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=eh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Vr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ua)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ql[(s-r-1)%Ql.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Dt(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Oi-1),_=r/g,p=isFinite(r)?1+Math.floor(h*_):Oi;p>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Oi}`);const m=[];let x=0;for(let b=0;b<Oi;++b){const R=b/_,M=Math.exp(-R*R/2);m.push(M),b===0?x+=M:b<p&&(x+=2*M)}for(let b=0;b<m.length;b++)m[b]=m[b]/x;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const v=this._sizeLods[s],A=3*v*(s>y-Ss?s-y+Ss:0),S=4*(this._cubeSize-v);Vr(e,A,S,3*v,2*v),c.setRenderTarget(e),c.render(u,ua)}}function sg(i){const t=[],e=[],n=[];let s=i;const r=i-Ss+1+Kl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ss?c=Kl[o-i+Ss-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,p=2,m=1,x=new Float32Array(_*g*d),y=new Float32Array(p*g*d),v=new Float32Array(m*g*d);for(let S=0;S<d;S++){const b=S%3*2/3-1,R=S>2?0:-1,M=[b,R,0,b+2/3,R,0,b+2/3,R+1,0,b,R,0,b+2/3,R+1,0,b,R+1,0];x.set(M,_*g*S),y.set(f,p*g*S);const w=[S,S,S,S,S,S];v.set(w,m*g*S)}const A=new Ce;A.setAttribute("position",new Te(x,_)),A.setAttribute("uv",new Te(y,p)),A.setAttribute("faceIndex",new Te(v,m)),t.push(A),s>Ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function th(i,t,e){const n=new Ln(i,t,e);return n.texture.mapping=Uo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function rg(i,t,e){const n=new Float32Array(Oi),s=new L(0,1,0);return new Qe({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:el(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function eh(){return new Qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:el(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function nh(){return new Qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:el(),fragmentShader:`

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
	`}function og(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===$a||c===Za,h=c===Ps||c===Is;if(l||h){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new bc(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new bc(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ag(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cg(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let p=0,m=_.length;p<m;p++)t.remove(_[p])}f.removeEventListener("dispose",o),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const _=d[g];for(let p=0,m=_.length;p<m;p++)t.update(_[p],i.ARRAY_BUFFER)}}function l(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const x=d.array;_=d.version;for(let y=0,v=x.length;y<v;y+=3){const A=x[y+0],S=x[y+1],b=x[y+2];f.push(A,S,S,b,b,A)}}else if(g!==void 0){const x=g.array;_=g.version;for(let y=0,v=x.length/3-1;y<v;y+=3){const A=y+0,S=y+1,b=y+2;f.push(A,S,S,b,b,A)}}else return;const p=new(Ku(f)?sd:id)(f,1);p.version=_;const m=r.get(u);m&&t.remove(m),r.set(u,p)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function lg(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let p=0;for(let m=0;m<g;m++)p+=d[m];e.update(p,n,1)}function u(f,d,g,_){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<f.length;m++)l(f[m]/o,d[m],_[m]);else{p.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,g);let m=0;for(let x=0;x<g;x++)m+=d[x]*_[x];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function hg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ug(i,t,e){const n=new WeakMap,s=new de;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let w=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var d=w;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),p===!0&&(v=3);let A=a.attributes.position.count*v,S=1;A>t.maxTextureSize&&(S=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);const b=new Float32Array(A*S*4*u),R=new Qu(b,A,S,u);R.type=kn,R.needsUpdate=!0;const M=v*4;for(let C=0;C<u;C++){const U=m[C],N=x[C],V=y[C],Z=A*S*4*C;for(let D=0;D<U.count;D++){const O=D*M;g===!0&&(s.fromBufferAttribute(U,D),b[Z+O+0]=s.x,b[Z+O+1]=s.y,b[Z+O+2]=s.z,b[Z+O+3]=0),_===!0&&(s.fromBufferAttribute(N,D),b[Z+O+4]=s.x,b[Z+O+5]=s.y,b[Z+O+6]=s.z,b[Z+O+7]=0),p===!0&&(s.fromBufferAttribute(V,D),b[Z+O+8]=s.x,b[Z+O+9]=s.y,b[Z+O+10]=s.z,b[Z+O+11]=V.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new Gt(A,S)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let p=0;p<l.length;p++)g+=l[p];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function dg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class ld extends je{constructor(t,e,n,s,r,o,a,c,l,h=Ts){if(h!==Ts&&h!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ts&&(n=$i),n===void 0&&h===Ds&&(n=Ls),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mn,this.minFilter=c!==void 0?c:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const hd=new je,ih=new ld(1,1),ud=new Qu,dd=new Qf,fd=new ad,sh=[],rh=[],oh=new Float32Array(16),ah=new Float32Array(9),ch=new Float32Array(4);function Hs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=sh[s];if(r===void 0&&(r=new Float32Array(s),sh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Fo(i,t){let e=rh[t];e===void 0&&(e=new Int32Array(t),rh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function _g(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;ch.set(n),i.uniformMatrix2fv(this.addr,!1,ch),Oe(e,n)}}function vg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;ah.set(n),i.uniformMatrix3fv(this.addr,!1,ah),Oe(e,n)}}function xg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;oh.set(n),i.uniformMatrix4fv(this.addr,!1,oh),Oe(e,n)}}function Mg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function Sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function bg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function Tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function Cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ih.compareFunction=ju,r=ih):r=hd,e.setTexture2D(t||r,s)}function Rg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||dd,s)}function Pg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||fd,s)}function Ig(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ud,s)}function Lg(i){switch(i){case 5126:return fg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return _g;case 35675:return vg;case 35676:return xg;case 5124:case 35670:return Mg;case 35667:case 35671:return yg;case 35668:case 35672:return wg;case 35669:case 35673:return Sg;case 5125:return bg;case 36294:return Eg;case 36295:return Tg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Ig}}function Dg(i,t){i.uniform1fv(this.addr,t)}function Ug(i,t){const e=Hs(t,this.size,2);i.uniform2fv(this.addr,e)}function Ng(i,t){const e=Hs(t,this.size,3);i.uniform3fv(this.addr,e)}function Fg(i,t){const e=Hs(t,this.size,4);i.uniform4fv(this.addr,e)}function Og(i,t){const e=Hs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Bg(i,t){const e=Hs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zg(i,t){const e=Hs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function kg(i,t){i.uniform1iv(this.addr,t)}function Hg(i,t){i.uniform2iv(this.addr,t)}function Gg(i,t){i.uniform3iv(this.addr,t)}function Vg(i,t){i.uniform4iv(this.addr,t)}function Wg(i,t){i.uniform1uiv(this.addr,t)}function Xg(i,t){i.uniform2uiv(this.addr,t)}function Yg(i,t){i.uniform3uiv(this.addr,t)}function qg(i,t){i.uniform4uiv(this.addr,t)}function $g(i,t,e){const n=this.cache,s=t.length,r=Fo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||hd,r[o])}function Zg(i,t,e){const n=this.cache,s=t.length,r=Fo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||dd,r[o])}function jg(i,t,e){const n=this.cache,s=t.length,r=Fo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||fd,r[o])}function Kg(i,t,e){const n=this.cache,s=t.length,r=Fo(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||ud,r[o])}function Jg(i){switch(i){case 5126:return Dg;case 35664:return Ug;case 35665:return Ng;case 35666:return Fg;case 35674:return Og;case 35675:return Bg;case 35676:return zg;case 5124:case 35670:return kg;case 35667:case 35671:return Hg;case 35668:case 35672:return Gg;case 35669:case 35673:return Vg;case 5125:return Wg;case 36294:return Xg;case 36295:return Yg;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return $g;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Kg}}class Qg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lg(e.type)}}class t_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jg(e.type)}}class e_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ga=/(\w+)(\])?(\[|\.)?/g;function lh(i,t){i.seq.push(t),i.map[t.id]=t}function n_(i,t,e){const n=i.name,s=n.length;for(ga.lastIndex=0;;){const r=ga.exec(n),o=ga.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){lh(e,l===void 0?new Qg(a,i,t):new t_(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new e_(a),lh(e,u)),e=u}}}class go{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);n_(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function hh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const i_=37297;let s_=0;function r_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const uh=new Zt;function o_(i){ie._getMatrix(uh,ie.workingColorSpace,i);const t=`mat3( ${uh.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case No:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+r_(i.getShaderSource(t),o)}else return s}function a_(i,t){const e=o_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function c_(i,t){let e;switch(t){case Uu:e="Linear";break;case Nu:e="Reinhard";break;case Fu:e="Cineon";break;case Xc:e="ACESFilmic";break;case Ou:e="AgX";break;case Bu:e="Neutral";break;case Lf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Wr=new L;function l_(){ie.getLuminanceCoefficients(Wr);const i=Wr.x.toFixed(4),t=Wr.y.toFixed(4),e=Wr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function u_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function d_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function sr(i){return i!==""}function fh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ph(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const f_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ec(i){return i.replace(f_,m_)}const p_=new Map;function m_(i,t){let e=Jt[t];if(e===void 0){const n=p_.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ec(e)}const g_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mh(i){return i.replace(g_,__)}function __(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function v_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Iu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function x_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ps:case Is:t="ENVMAP_TYPE_CUBE";break;case Uo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function M_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Is:t="ENVMAP_MODE_REFRACTION";break}return t}function y_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Du:t="ENVMAP_BLENDING_MULTIPLY";break;case Pf:t="ENVMAP_BLENDING_MIX";break;case If:t="ENVMAP_BLENDING_ADD";break}return t}function w_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function S_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=v_(e),l=x_(e),h=M_(e),u=y_(e),f=w_(e),d=h_(e),g=u_(r),_=s.createProgram();let p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sr).join(`
`),m.length>0&&(m+=`
`)):(p=[gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),m=[gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?Jt.tonemapping_pars_fragment:"",e.toneMapping!==xi?c_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,a_("linearToOutputTexel",e.outputColorSpace),l_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sr).join(`
`)),o=Ec(o),o=fh(o,e),o=ph(o,e),a=Ec(a),a=fh(a,e),a=ph(a,e),o=mh(o),a=mh(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Pl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Pl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=x+p+o,v=x+m+a,A=hh(s,s.VERTEX_SHADER,y),S=hh(s,s.FRAGMENT_SHADER,v);s.attachShader(_,A),s.attachShader(_,S),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function b(C){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(_).trim(),N=s.getShaderInfoLog(A).trim(),V=s.getShaderInfoLog(S).trim();let Z=!0,D=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,S);else{const O=dh(s,A,"vertex"),F=dh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+O+`
`+F)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||V==="")&&(D=!1);D&&(C.diagnostics={runnable:Z,programLog:U,vertexShader:{log:N,prefix:p},fragmentShader:{log:V,prefix:m}})}s.deleteShader(A),s.deleteShader(S),R=new go(s,_),M=d_(s,_)}let R;this.getUniforms=function(){return R===void 0&&b(this),R};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(_,i_)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=S,this}let b_=0;class E_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new T_(t),e.set(t,n)),n}}class T_{constructor(t){this.id=b_++,this.code=t,this.usedTimes=0}}function A_(i,t,e,n,s,r,o){const a=new ed,c=new E_,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,w,C,U,N){const V=U.fog,Z=N.geometry,D=M.isMeshStandardMaterial?U.environment:null,O=(M.isMeshStandardMaterial?e:t).get(M.envMap||D),F=O&&O.mapping===Uo?O.image.height:null,K=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const it=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ut=it!==void 0?it.length:0;let dt=0;Z.morphAttributes.position!==void 0&&(dt=1),Z.morphAttributes.normal!==void 0&&(dt=2),Z.morphAttributes.color!==void 0&&(dt=3);let ct,B,j,lt;if(K){const le=On[K];ct=le.vertexShader,B=le.fragmentShader}else ct=M.vertexShader,B=M.fragmentShader,c.update(M),j=c.getVertexShaderID(M),lt=c.getFragmentShaderID(M);const st=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),_t=N.isInstancedMesh===!0,X=N.isBatchedMesh===!0,J=!!M.map,tt=!!M.matcap,vt=!!O,I=!!M.aoMap,Rt=!!M.lightMap,yt=!!M.bumpMap,St=!!M.normalMap,Mt=!!M.displacementMap,zt=!!M.emissiveMap,xt=!!M.metalnessMap,P=!!M.roughnessMap,E=M.anisotropy>0,W=M.clearcoat>0,nt=M.dispersion>0,rt=M.iridescence>0,et=M.sheen>0,Ut=M.transmission>0,Et=E&&!!M.anisotropyMap,Pt=W&&!!M.clearcoatMap,se=W&&!!M.clearcoatNormalMap,pt=W&&!!M.clearcoatRoughnessMap,It=rt&&!!M.iridescenceMap,Vt=rt&&!!M.iridescenceThicknessMap,Xt=et&&!!M.sheenColorMap,Lt=et&&!!M.sheenRoughnessMap,ne=!!M.specularMap,Kt=!!M.specularColorMap,xe=!!M.specularIntensityMap,z=Ut&&!!M.transmissionMap,bt=Ut&&!!M.thicknessMap,Q=!!M.gradientMap,ot=!!M.alphaMap,Ct=M.alphaTest>0,Tt=!!M.alphaHash,qt=!!M.extensions;let Se=xi;M.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Se=i.toneMapping);const Xe={shaderID:K,shaderType:M.type,shaderName:M.name,vertexShader:ct,fragmentShader:B,defines:M.defines,customVertexShaderID:j,customFragmentShaderID:lt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:X,batchingColor:X&&N._colorsTexture!==null,instancing:_t,instancingColor:_t&&N.instanceColor!==null,instancingMorph:_t&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Os,alphaToCoverage:!!M.alphaToCoverage,map:J,matcap:tt,envMap:vt,envMapMode:vt&&O.mapping,envMapCubeUVHeight:F,aoMap:I,lightMap:Rt,bumpMap:yt,normalMap:St,displacementMap:f&&Mt,emissiveMap:zt,normalMapObjectSpace:St&&M.normalMapType===Ff,normalMapTangentSpace:St&&M.normalMapType===Zu,metalnessMap:xt,roughnessMap:P,anisotropy:E,anisotropyMap:Et,clearcoat:W,clearcoatMap:Pt,clearcoatNormalMap:se,clearcoatRoughnessMap:pt,dispersion:nt,iridescence:rt,iridescenceMap:It,iridescenceThicknessMap:Vt,sheen:et,sheenColorMap:Xt,sheenRoughnessMap:Lt,specularMap:ne,specularColorMap:Kt,specularIntensityMap:xe,transmission:Ut,transmissionMap:z,thicknessMap:bt,gradientMap:Q,opaque:M.transparent===!1&&M.blending===Es&&M.alphaToCoverage===!1,alphaMap:ot,alphaTest:Ct,alphaHash:Tt,combine:M.combine,mapUv:J&&_(M.map.channel),aoMapUv:I&&_(M.aoMap.channel),lightMapUv:Rt&&_(M.lightMap.channel),bumpMapUv:yt&&_(M.bumpMap.channel),normalMapUv:St&&_(M.normalMap.channel),displacementMapUv:Mt&&_(M.displacementMap.channel),emissiveMapUv:zt&&_(M.emissiveMap.channel),metalnessMapUv:xt&&_(M.metalnessMap.channel),roughnessMapUv:P&&_(M.roughnessMap.channel),anisotropyMapUv:Et&&_(M.anisotropyMap.channel),clearcoatMapUv:Pt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:se&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&_(M.sheenRoughnessMap.channel),specularMapUv:ne&&_(M.specularMap.channel),specularColorMapUv:Kt&&_(M.specularColorMap.channel),specularIntensityMapUv:xe&&_(M.specularIntensityMap.channel),transmissionMapUv:z&&_(M.transmissionMap.channel),thicknessMapUv:bt&&_(M.thicknessMap.channel),alphaMapUv:ot&&_(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(St||E),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!Z.attributes.uv&&(J||ot),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ht,skinning:N.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:dt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Se,decodeVideoTexture:J&&M.map.isVideoTexture===!0&&ie.getTransfer(M.map.colorSpace)===ue,decodeVideoTextureEmissive:zt&&M.emissiveMap.isVideoTexture===!0&&ie.getTransfer(M.emissiveMap.colorSpace)===ue,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===rn,flipSided:M.side===Ze,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:qt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&M.extensions.multiDraw===!0||X)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function m(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)w.push(C),w.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(x(w,M),y(w,M),w.push(i.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function x(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function y(M,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const w=g[M.type];let C;if(w){const U=On[w];C=pr.clone(U.uniforms)}else C=M.uniforms;return C}function A(M,w){let C;for(let U=0,N=h.length;U<N;U++){const V=h[U];if(V.cacheKey===w){C=V,++C.usedTimes;break}}return C===void 0&&(C=new S_(i,w,M,r),h.push(C)),C}function S(M){if(--M.usedTimes===0){const w=h.indexOf(M);h[w]=h[h.length-1],h.pop(),M.destroy()}}function b(M){c.remove(M)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:A,releaseProgram:S,releaseShaderCache:b,programs:h,dispose:R}}function C_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function R_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function _h(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,_,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=_,m.group=p),t++,m}function a(u,f,d,g,_,p){const m=o(u,f,d,g,_,p);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function c(u,f,d,g,_,p){const m=o(u,f,d,g,_,p);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,f){e.length>1&&e.sort(u||R_),n.length>1&&n.sort(f||_h),s.length>1&&s.sort(f||_h)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function P_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new vh,i.set(n,[o])):s>=r.length?(o=new vh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function I_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new k};break;case"SpotLight":e={position:new L,direction:new L,color:new k,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new k,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new k,groundColor:new k};break;case"RectAreaLight":e={color:new k,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function L_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let D_=0;function U_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function N_(i){const t=new I_,e=L_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,r=new ee,o=new ee;function a(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,_=0,p=0,m=0,x=0,y=0,v=0,A=0,S=0,b=0;l.sort(U_);for(let M=0,w=l.length;M<w;M++){const C=l[M],U=C.color,N=C.intensity,V=C.distance,Z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*N,u+=U.g*N,f+=U.b*N;else if(C.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(C.sh.coefficients[D],N);b++}else if(C.isDirectionalLight){const D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const O=C.shadow,F=e.get(C);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.directionalShadow[d]=F,n.directionalShadowMap[d]=Z,n.directionalShadowMatrix[d]=C.shadow.matrix,x++}n.directional[d]=D,d++}else if(C.isSpotLight){const D=t.get(C);D.position.setFromMatrixPosition(C.matrixWorld),D.color.copy(U).multiplyScalar(N),D.distance=V,D.coneCos=Math.cos(C.angle),D.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),D.decay=C.decay,n.spot[_]=D;const O=C.shadow;if(C.map&&(n.spotLightMap[A]=C.map,A++,O.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[_]=O.matrix,C.castShadow){const F=e.get(C);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,n.spotShadow[_]=F,n.spotShadowMap[_]=Z,v++}_++}else if(C.isRectAreaLight){const D=t.get(C);D.color.copy(U).multiplyScalar(N),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=D,p++}else if(C.isPointLight){const D=t.get(C);if(D.color.copy(C.color).multiplyScalar(C.intensity),D.distance=C.distance,D.decay=C.decay,C.castShadow){const O=C.shadow,F=e.get(C);F.shadowIntensity=O.intensity,F.shadowBias=O.bias,F.shadowNormalBias=O.normalBias,F.shadowRadius=O.radius,F.shadowMapSize=O.mapSize,F.shadowCameraNear=O.camera.near,F.shadowCameraFar=O.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=C.shadow.matrix,y++}n.point[g]=D,g++}else if(C.isHemisphereLight){const D=t.get(C);D.skyColor.copy(C.color).multiplyScalar(N),D.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[m]=D,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==d||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==p||R.hemiLength!==m||R.numDirectionalShadows!==x||R.numPointShadows!==y||R.numSpotShadows!==v||R.numSpotMaps!==A||R.numLightProbes!==b)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+A-S,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=b,R.directionalLength=d,R.pointLength=g,R.spotLength=_,R.rectAreaLength=p,R.hemiLength=m,R.numDirectionalShadows=x,R.numPointShadows=y,R.numSpotShadows=v,R.numSpotMaps=A,R.numLightProbes=b,n.version=D_++)}function c(l,h){let u=0,f=0,d=0,g=0,_=0;const p=h.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){const y=l[m];if(y.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),u++}else if(y.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(p),d++}else if(y.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(p),f++}else if(y.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(p),_++}}}return{setup:a,setupView:c,state:n}}function xh(i){const t=new N_(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function F_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new xh(i),t.set(s,[a])):r>=o.length?(a=new xh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class O_ extends ks{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class B_ extends ks{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const z_=`void main() {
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
}`;function H_(i,t,e){let n=new Qc;const s=new Gt,r=new Gt,o=new de,a=new O_({depthPacking:Nf}),c=new B_,l={},h=e.maxTextureSize,u={[wi]:Ze,[Ze]:wi,[rn]:rn},f=new Qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:z_,fragmentShader:k_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Ce;g.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Dt(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Iu;let m=this.type;this.render=function(S,b,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;const M=i.getRenderTarget(),w=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ei),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const N=m!==Kn&&this.type===Kn,V=m===Kn&&this.type!==Kn;for(let Z=0,D=S.length;Z<D;Z++){const O=S[Z],F=O.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const K=F.getFrameExtents();if(s.multiply(K),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,F.mapSize.y=r.y)),F.map===null||N===!0||V===!0){const ut=this.type!==Kn?{minFilter:mn,magFilter:mn}:{};F.map!==null&&F.map.dispose(),F.map=new Ln(s.x,s.y,ut),F.map.texture.name=O.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const it=F.getViewportCount();for(let ut=0;ut<it;ut++){const dt=F.getViewport(ut);o.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),U.viewport(o),F.updateMatrices(O,ut),n=F.getFrustum(),v(b,R,F.camera,O,this.type)}F.isPointLightShadow!==!0&&this.type===Kn&&x(F,R),F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(M,w,C)};function x(S,b){const R=t.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ln(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(b,null,R,f,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(b,null,R,d,_,null)}function y(S,b,R,M){let w=null;const C=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)w=C;else if(w=R.isPointLight===!0?c:a,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const U=w.uuid,N=b.uuid;let V=l[U];V===void 0&&(V={},l[U]=V);let Z=V[N];Z===void 0&&(Z=w.clone(),V[N]=Z,b.addEventListener("dispose",A)),w=Z}if(w.visible=b.visible,w.wireframe=b.wireframe,M===Kn?w.side=b.shadowSide!==null?b.shadowSide:b.side:w.side=b.shadowSide!==null?b.shadowSide:u[b.side],w.alphaMap=b.alphaMap,w.alphaTest=b.alphaTest,w.map=b.map,w.clipShadows=b.clipShadows,w.clippingPlanes=b.clippingPlanes,w.clipIntersection=b.clipIntersection,w.displacementMap=b.displacementMap,w.displacementScale=b.displacementScale,w.displacementBias=b.displacementBias,w.wireframeLinewidth=b.wireframeLinewidth,w.linewidth=b.linewidth,R.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const U=i.properties.get(w);U.light=R}return w}function v(S,b,R,M,w){if(S.visible===!1)return;if(S.layers.test(b.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&w===Kn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);const N=t.update(S),V=S.material;if(Array.isArray(V)){const Z=N.groups;for(let D=0,O=Z.length;D<O;D++){const F=Z[D],K=V[F.materialIndex];if(K&&K.visible){const it=y(S,K,M,w);S.onBeforeShadow(i,S,b,R,N,it,F),i.renderBufferDirect(R,null,N,it,S,F),S.onAfterShadow(i,S,b,R,N,it,F)}}}else if(V.visible){const Z=y(S,V,M,w);S.onBeforeShadow(i,S,b,R,N,Z,null),i.renderBufferDirect(R,null,N,Z,S,null),S.onAfterShadow(i,S,b,R,N,Z,null)}}const U=S.children;for(let N=0,V=U.length;N<V;N++)v(U[N],b,R,M,w)}function A(S){S.target.removeEventListener("dispose",A);for(const R in l){const M=l[R],w=S.target.uuid;w in M&&(M[w].dispose(),delete M[w])}}}const G_={[Ha]:Ga,[Va]:Ya,[Wa]:qa,[Rs]:Xa,[Ga]:Ha,[Ya]:Va,[qa]:Wa,[Xa]:Rs};function V_(i,t){function e(){let z=!1;const bt=new de;let Q=null;const ot=new de(0,0,0,0);return{setMask:function(Ct){Q!==Ct&&!z&&(i.colorMask(Ct,Ct,Ct,Ct),Q=Ct)},setLocked:function(Ct){z=Ct},setClear:function(Ct,Tt,qt,Se,Xe){Xe===!0&&(Ct*=Se,Tt*=Se,qt*=Se),bt.set(Ct,Tt,qt,Se),ot.equals(bt)===!1&&(i.clearColor(Ct,Tt,qt,Se),ot.copy(bt))},reset:function(){z=!1,Q=null,ot.set(-1,0,0,0)}}}function n(){let z=!1,bt=!1,Q=null,ot=null,Ct=null;return{setReversed:function(Tt){if(bt!==Tt){const qt=t.get("EXT_clip_control");bt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const Se=Ct;Ct=null,this.setClear(Se)}bt=Tt},getReversed:function(){return bt},setTest:function(Tt){Tt?st(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(Tt){Q!==Tt&&!z&&(i.depthMask(Tt),Q=Tt)},setFunc:function(Tt){if(bt&&(Tt=G_[Tt]),ot!==Tt){switch(Tt){case Ha:i.depthFunc(i.NEVER);break;case Ga:i.depthFunc(i.ALWAYS);break;case Va:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case Wa:i.depthFunc(i.EQUAL);break;case Xa:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=Tt}},setLocked:function(Tt){z=Tt},setClear:function(Tt){Ct!==Tt&&(bt&&(Tt=1-Tt),i.clearDepth(Tt),Ct=Tt)},reset:function(){z=!1,Q=null,ot=null,Ct=null,bt=!1}}}function s(){let z=!1,bt=null,Q=null,ot=null,Ct=null,Tt=null,qt=null,Se=null,Xe=null;return{setTest:function(le){z||(le?st(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(le){bt!==le&&!z&&(i.stencilMask(le),bt=le)},setFunc:function(le,En,Vn){(Q!==le||ot!==En||Ct!==Vn)&&(i.stencilFunc(le,En,Vn),Q=le,ot=En,Ct=Vn)},setOp:function(le,En,Vn){(Tt!==le||qt!==En||Se!==Vn)&&(i.stencilOp(le,En,Vn),Tt=le,qt=En,Se=Vn)},setLocked:function(le){z=le},setClear:function(le){Xe!==le&&(i.clearStencil(le),Xe=le)},reset:function(){z=!1,bt=null,Q=null,ot=null,Ct=null,Tt=null,qt=null,Se=null,Xe=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,p=null,m=null,x=null,y=null,v=null,A=null,S=null,b=new k(0,0,0),R=0,M=!1,w=null,C=null,U=null,N=null,V=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,O=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(F)[1]),D=O>=1):F.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),D=O>=2);let K=null,it={};const ut=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),ct=new de().fromArray(ut),B=new de().fromArray(dt);function j(z,bt,Q,ot){const Ct=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(z,Tt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<Q;qt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(bt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Tt}const lt={};lt[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),lt[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),lt[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),lt[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(Rs),yt(!1),St(Tl),st(i.CULL_FACE),I(ei);function st(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function ht(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function _t(z,bt){return u[z]!==bt?(i.bindFramebuffer(z,bt),u[z]=bt,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=bt),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function X(z,bt){let Q=d,ot=!1;if(z){Q=f.get(bt),Q===void 0&&(Q=[],f.set(bt,Q));const Ct=z.textures;if(Q.length!==Ct.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,qt=Ct.length;Tt<qt;Tt++)Q[Tt]=i.COLOR_ATTACHMENT0+Tt;Q.length=Ct.length,ot=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ot=!0);ot&&i.drawBuffers(Q)}function J(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const tt={[Fi]:i.FUNC_ADD,[ff]:i.FUNC_SUBTRACT,[pf]:i.FUNC_REVERSE_SUBTRACT};tt[mf]=i.MIN,tt[gf]=i.MAX;const vt={[_f]:i.ZERO,[vf]:i.ONE,[xf]:i.SRC_COLOR,[za]:i.SRC_ALPHA,[Ef]:i.SRC_ALPHA_SATURATE,[Sf]:i.DST_COLOR,[yf]:i.DST_ALPHA,[Mf]:i.ONE_MINUS_SRC_COLOR,[ka]:i.ONE_MINUS_SRC_ALPHA,[bf]:i.ONE_MINUS_DST_COLOR,[wf]:i.ONE_MINUS_DST_ALPHA,[Tf]:i.CONSTANT_COLOR,[Af]:i.ONE_MINUS_CONSTANT_COLOR,[Cf]:i.CONSTANT_ALPHA,[Rf]:i.ONE_MINUS_CONSTANT_ALPHA};function I(z,bt,Q,ot,Ct,Tt,qt,Se,Xe,le){if(z===ei){_===!0&&(ht(i.BLEND),_=!1);return}if(_===!1&&(st(i.BLEND),_=!0),z!==df){if(z!==p||le!==M){if((m!==Fi||v!==Fi)&&(i.blendEquation(i.FUNC_ADD),m=Fi,v=Fi),le)switch(z){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case on:i.blendFunc(i.ONE,i.ONE);break;case wo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case on:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Al:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}x=null,y=null,A=null,S=null,b.set(0,0,0),R=0,p=z,M=le}return}Ct=Ct||bt,Tt=Tt||Q,qt=qt||ot,(bt!==m||Ct!==v)&&(i.blendEquationSeparate(tt[bt],tt[Ct]),m=bt,v=Ct),(Q!==x||ot!==y||Tt!==A||qt!==S)&&(i.blendFuncSeparate(vt[Q],vt[ot],vt[Tt],vt[qt]),x=Q,y=ot,A=Tt,S=qt),(Se.equals(b)===!1||Xe!==R)&&(i.blendColor(Se.r,Se.g,Se.b,Xe),b.copy(Se),R=Xe),p=z,M=!1}function Rt(z,bt){z.side===rn?ht(i.CULL_FACE):st(i.CULL_FACE);let Q=z.side===Ze;bt&&(Q=!Q),yt(Q),z.blending===Es&&z.transparent===!1?I(ei):I(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const ot=z.stencilWrite;a.setTest(ot),ot&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),zt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(z){w!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),w=z)}function St(z){z!==hf?(st(i.CULL_FACE),z!==C&&(z===Tl?i.cullFace(i.BACK):z===uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),C=z}function Mt(z){z!==U&&(D&&i.lineWidth(z),U=z)}function zt(z,bt,Q){z?(st(i.POLYGON_OFFSET_FILL),(N!==bt||V!==Q)&&(i.polygonOffset(bt,Q),N=bt,V=Q)):ht(i.POLYGON_OFFSET_FILL)}function xt(z){z?st(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function P(z){z===void 0&&(z=i.TEXTURE0+Z-1),K!==z&&(i.activeTexture(z),K=z)}function E(z,bt,Q){Q===void 0&&(K===null?Q=i.TEXTURE0+Z-1:Q=K);let ot=it[Q];ot===void 0&&(ot={type:void 0,texture:void 0},it[Q]=ot),(ot.type!==z||ot.texture!==bt)&&(K!==Q&&(i.activeTexture(Q),K=Q),i.bindTexture(z,bt||lt[z]),ot.type=z,ot.texture=bt)}function W(){const z=it[K];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function nt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function et(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ut(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Et(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pt(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Vt(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Xt(z){ct.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),ct.copy(z))}function Lt(z){B.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),B.copy(z))}function ne(z,bt){let Q=l.get(bt);Q===void 0&&(Q=new WeakMap,l.set(bt,Q));let ot=Q.get(z);ot===void 0&&(ot=i.getUniformBlockIndex(bt,z.name),Q.set(z,ot))}function Kt(z,bt){const ot=l.get(bt).get(z);c.get(bt)!==ot&&(i.uniformBlockBinding(bt,ot,z.__bindingPointIndex),c.set(bt,ot))}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,it={},u={},f=new WeakMap,d=[],g=null,_=!1,p=null,m=null,x=null,y=null,v=null,A=null,S=null,b=new k(0,0,0),R=0,M=!1,w=null,C=null,U=null,N=null,V=null,ct.set(0,0,i.canvas.width,i.canvas.height),B.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:ht,bindFramebuffer:_t,drawBuffers:X,useProgram:J,setBlending:I,setMaterial:Rt,setFlipSided:yt,setCullFace:St,setLineWidth:Mt,setPolygonOffset:zt,setScissorTest:xt,activeTexture:P,bindTexture:E,unbindTexture:W,compressedTexImage2D:nt,compressedTexImage3D:rt,texImage2D:It,texImage3D:Vt,updateUBOMapping:ne,uniformBlockBinding:Kt,texStorage2D:se,texStorage3D:pt,texSubImage2D:et,texSubImage3D:Ut,compressedTexSubImage2D:Et,compressedTexSubImage3D:Pt,scissor:Xt,viewport:Lt,reset:xe}}function Mh(i,t,e,n){const s=W_(n);switch(e){case Vu:return i*t;case Xu:return i*t;case Yu:return i*t*2;case Zc:return i*t/s.components*s.byteLength;case jc:return i*t/s.components*s.byteLength;case qu:return i*t*2/s.components*s.byteLength;case Kc:return i*t*2/s.components*s.byteLength;case Wu:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case Jc:return i*t*4/s.components*s.byteLength;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:case tc:return Math.max(i,16)*Math.max(t,8)/4;case Ka:case Qa:return Math.max(i,8)*Math.max(t,8)/2;case ec:case nc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ic:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case oc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case hc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case uc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case pc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case mc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case gc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case _c:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case mo:case vc:case xc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $u:case Mc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yc:case wc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function W_(i){switch(i){case ci:case ku:return{byteLength:1,components:1};case fr:case Hu:case ni:return{byteLength:2,components:1};case qc:case $c:return{byteLength:2,components:4};case $i:case Yc:case kn:return{byteLength:4,components:1};case Gu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function X_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Gt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return d?new OffscreenCanvas(P,E):bo("canvas")}function _(P,E,W){let nt=1;const rt=xt(P);if((rt.width>W||rt.height>W)&&(nt=W/Math.max(rt.width,rt.height)),nt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const et=Math.floor(nt*rt.width),Ut=Math.floor(nt*rt.height);u===void 0&&(u=g(et,Ut));const Et=E?g(et,Ut):u;return Et.width=et,Et.height=Ut,Et.getContext("2d").drawImage(P,0,0,et,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+et+"x"+Ut+")."),Et}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),P;return P}function p(P){return P.generateMipmaps}function m(P){i.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,E,W,nt,rt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let et=E;if(E===i.RED&&(W===i.FLOAT&&(et=i.R32F),W===i.HALF_FLOAT&&(et=i.R16F),W===i.UNSIGNED_BYTE&&(et=i.R8)),E===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.R8UI),W===i.UNSIGNED_SHORT&&(et=i.R16UI),W===i.UNSIGNED_INT&&(et=i.R32UI),W===i.BYTE&&(et=i.R8I),W===i.SHORT&&(et=i.R16I),W===i.INT&&(et=i.R32I)),E===i.RG&&(W===i.FLOAT&&(et=i.RG32F),W===i.HALF_FLOAT&&(et=i.RG16F),W===i.UNSIGNED_BYTE&&(et=i.RG8)),E===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RG8UI),W===i.UNSIGNED_SHORT&&(et=i.RG16UI),W===i.UNSIGNED_INT&&(et=i.RG32UI),W===i.BYTE&&(et=i.RG8I),W===i.SHORT&&(et=i.RG16I),W===i.INT&&(et=i.RG32I)),E===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RGB8UI),W===i.UNSIGNED_SHORT&&(et=i.RGB16UI),W===i.UNSIGNED_INT&&(et=i.RGB32UI),W===i.BYTE&&(et=i.RGB8I),W===i.SHORT&&(et=i.RGB16I),W===i.INT&&(et=i.RGB32I)),E===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),W===i.UNSIGNED_INT&&(et=i.RGBA32UI),W===i.BYTE&&(et=i.RGBA8I),W===i.SHORT&&(et=i.RGBA16I),W===i.INT&&(et=i.RGBA32I)),E===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),E===i.RGBA){const Ut=rt?No:ie.getTransfer(nt);W===i.FLOAT&&(et=i.RGBA32F),W===i.HALF_FLOAT&&(et=i.RGBA16F),W===i.UNSIGNED_BYTE&&(et=Ut===ue?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(P,E){let W;return P?E===null||E===$i||E===Ls?W=i.DEPTH24_STENCIL8:E===kn?W=i.DEPTH32F_STENCIL8:E===fr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===$i||E===Ls?W=i.DEPTH_COMPONENT24:E===kn?W=i.DEPTH_COMPONENT32F:E===fr&&(W=i.DEPTH_COMPONENT16),W}function A(P,E){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==mn&&P.minFilter!==zn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function S(P){const E=P.target;E.removeEventListener("dispose",S),R(E),E.isVideoTexture&&h.delete(E)}function b(P){const E=P.target;E.removeEventListener("dispose",b),w(E)}function R(P){const E=n.get(P);if(E.__webglInit===void 0)return;const W=P.source,nt=f.get(W);if(nt){const rt=nt[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&M(P),Object.keys(nt).length===0&&f.delete(W)}n.remove(P)}function M(P){const E=n.get(P);i.deleteTexture(E.__webglTexture);const W=P.source,nt=f.get(W);delete nt[E.__cacheKey],o.memory.textures--}function w(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(E.__webglFramebuffer[nt]))for(let rt=0;rt<E.__webglFramebuffer[nt].length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[nt][rt]);else i.deleteFramebuffer(E.__webglFramebuffer[nt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[nt])}else{if(Array.isArray(E.__webglFramebuffer))for(let nt=0;nt<E.__webglFramebuffer.length;nt++)i.deleteFramebuffer(E.__webglFramebuffer[nt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let nt=0;nt<E.__webglColorRenderbuffer.length;nt++)E.__webglColorRenderbuffer[nt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[nt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const W=P.textures;for(let nt=0,rt=W.length;nt<rt;nt++){const et=n.get(W[nt]);et.__webglTexture&&(i.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(W[nt])}n.remove(P)}let C=0;function U(){C=0}function N(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function V(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function Z(P,E){const W=n.get(P);if(P.isVideoTexture&&Mt(P),P.isRenderTargetTexture===!1&&P.version>0&&W.__version!==P.version){const nt=P.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(W,P,E);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+E)}function D(P,E){const W=n.get(P);if(P.version>0&&W.__version!==P.version){B(W,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+E)}function O(P,E){const W=n.get(P);if(P.version>0&&W.__version!==P.version){B(W,P,E);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+E)}function F(P,E){const W=n.get(P);if(P.version>0&&W.__version!==P.version){j(W,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+E)}const K={[dr]:i.REPEAT,[Hi]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},it={[mn]:i.NEAREST,[Df]:i.NEAREST_MIPMAP_NEAREST,[br]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[Go]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},ut={[Of]:i.NEVER,[Vf]:i.ALWAYS,[Bf]:i.LESS,[ju]:i.LEQUAL,[zf]:i.EQUAL,[Gf]:i.GEQUAL,[kf]:i.GREATER,[Hf]:i.NOTEQUAL};function dt(P,E){if(E.type===kn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===zn||E.magFilter===Go||E.magFilter===br||E.magFilter===Gi||E.minFilter===zn||E.minFilter===Go||E.minFilter===br||E.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,K[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,K[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,K[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,it[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,it[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ut[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===mn||E.minFilter!==br&&E.minFilter!==Gi||E.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ct(P,E){let W=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",S));const nt=E.source;let rt=f.get(nt);rt===void 0&&(rt={},f.set(nt,rt));const et=V(E);if(et!==P.__cacheKey){rt[et]===void 0&&(rt[et]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),rt[et].usedTimes++;const Ut=rt[P.__cacheKey];Ut!==void 0&&(rt[P.__cacheKey].usedTimes--,Ut.usedTimes===0&&M(E)),P.__cacheKey=et,P.__webglTexture=rt[et].texture}return W}function B(P,E,W){let nt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(nt=i.TEXTURE_3D);const rt=ct(P,E),et=E.source;e.bindTexture(nt,P.__webglTexture,i.TEXTURE0+W);const Ut=n.get(et);if(et.version!==Ut.__version||rt===!0){e.activeTexture(i.TEXTURE0+W);const Et=ie.getPrimaries(ie.workingColorSpace),Pt=E.colorSpace===Jn?null:ie.getPrimaries(E.colorSpace),se=E.colorSpace===Jn||Et===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let pt=_(E.image,!1,s.maxTextureSize);pt=zt(E,pt);const It=r.convert(E.format,E.colorSpace),Vt=r.convert(E.type);let Xt=y(E.internalFormat,It,Vt,E.colorSpace,E.isVideoTexture);dt(nt,E);let Lt;const ne=E.mipmaps,Kt=E.isVideoTexture!==!0,xe=Ut.__version===void 0||rt===!0,z=et.dataReady,bt=A(E,pt);if(E.isDepthTexture)Xt=v(E.format===Ds,E.type),xe&&(Kt?e.texStorage2D(i.TEXTURE_2D,1,Xt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,Xt,pt.width,pt.height,0,It,Vt,null));else if(E.isDataTexture)if(ne.length>0){Kt&&xe&&e.texStorage2D(i.TEXTURE_2D,bt,Xt,ne[0].width,ne[0].height);for(let Q=0,ot=ne.length;Q<ot;Q++)Lt=ne[Q],Kt?z&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Lt.width,Lt.height,It,Vt,Lt.data):e.texImage2D(i.TEXTURE_2D,Q,Xt,Lt.width,Lt.height,0,It,Vt,Lt.data);E.generateMipmaps=!1}else Kt?(xe&&e.texStorage2D(i.TEXTURE_2D,bt,Xt,pt.width,pt.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt.width,pt.height,It,Vt,pt.data)):e.texImage2D(i.TEXTURE_2D,0,Xt,pt.width,pt.height,0,It,Vt,pt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Kt&&xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Xt,ne[0].width,ne[0].height,pt.depth);for(let Q=0,ot=ne.length;Q<ot;Q++)if(Lt=ne[Q],E.format!==In)if(It!==null)if(Kt){if(z)if(E.layerUpdates.size>0){const Ct=Mh(Lt.width,Lt.height,E.format,E.type);for(const Tt of E.layerUpdates){const qt=Lt.data.subarray(Tt*Ct/Lt.data.BYTES_PER_ELEMENT,(Tt+1)*Ct/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,Tt,Lt.width,Lt.height,1,It,qt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Lt.width,Lt.height,pt.depth,It,Lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Xt,Lt.width,Lt.height,pt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Lt.width,Lt.height,pt.depth,It,Vt,Lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,Xt,Lt.width,Lt.height,pt.depth,0,It,Vt,Lt.data)}else{Kt&&xe&&e.texStorage2D(i.TEXTURE_2D,bt,Xt,ne[0].width,ne[0].height);for(let Q=0,ot=ne.length;Q<ot;Q++)Lt=ne[Q],E.format!==In?It!==null?Kt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Lt.width,Lt.height,It,Lt.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,Xt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?z&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Lt.width,Lt.height,It,Vt,Lt.data):e.texImage2D(i.TEXTURE_2D,Q,Xt,Lt.width,Lt.height,0,It,Vt,Lt.data)}else if(E.isDataArrayTexture)if(Kt){if(xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Xt,pt.width,pt.height,pt.depth),z)if(E.layerUpdates.size>0){const Q=Mh(pt.width,pt.height,E.format,E.type);for(const ot of E.layerUpdates){const Ct=pt.data.subarray(ot*Q/pt.data.BYTES_PER_ELEMENT,(ot+1)*Q/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,pt.width,pt.height,1,It,Vt,Ct)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,It,Vt,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,pt.width,pt.height,pt.depth,0,It,Vt,pt.data);else if(E.isData3DTexture)Kt?(xe&&e.texStorage3D(i.TEXTURE_3D,bt,Xt,pt.width,pt.height,pt.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,It,Vt,pt.data)):e.texImage3D(i.TEXTURE_3D,0,Xt,pt.width,pt.height,pt.depth,0,It,Vt,pt.data);else if(E.isFramebufferTexture){if(xe)if(Kt)e.texStorage2D(i.TEXTURE_2D,bt,Xt,pt.width,pt.height);else{let Q=pt.width,ot=pt.height;for(let Ct=0;Ct<bt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,Xt,Q,ot,0,It,Vt,null),Q>>=1,ot>>=1}}else if(ne.length>0){if(Kt&&xe){const Q=xt(ne[0]);e.texStorage2D(i.TEXTURE_2D,bt,Xt,Q.width,Q.height)}for(let Q=0,ot=ne.length;Q<ot;Q++)Lt=ne[Q],Kt?z&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,It,Vt,Lt):e.texImage2D(i.TEXTURE_2D,Q,Xt,It,Vt,Lt);E.generateMipmaps=!1}else if(Kt){if(xe){const Q=xt(pt);e.texStorage2D(i.TEXTURE_2D,bt,Xt,Q.width,Q.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,Vt,pt)}else e.texImage2D(i.TEXTURE_2D,0,Xt,It,Vt,pt);p(E)&&m(nt),Ut.__version=et.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function j(P,E,W){if(E.image.length!==6)return;const nt=ct(P,E),rt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+W);const et=n.get(rt);if(rt.version!==et.__version||nt===!0){e.activeTexture(i.TEXTURE0+W);const Ut=ie.getPrimaries(ie.workingColorSpace),Et=E.colorSpace===Jn?null:ie.getPrimaries(E.colorSpace),Pt=E.colorSpace===Jn||Ut===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const se=E.isCompressedTexture||E.image[0].isCompressedTexture,pt=E.image[0]&&E.image[0].isDataTexture,It=[];for(let ot=0;ot<6;ot++)!se&&!pt?It[ot]=_(E.image[ot],!0,s.maxCubemapSize):It[ot]=pt?E.image[ot].image:E.image[ot],It[ot]=zt(E,It[ot]);const Vt=It[0],Xt=r.convert(E.format,E.colorSpace),Lt=r.convert(E.type),ne=y(E.internalFormat,Xt,Lt,E.colorSpace),Kt=E.isVideoTexture!==!0,xe=et.__version===void 0||nt===!0,z=rt.dataReady;let bt=A(E,Vt);dt(i.TEXTURE_CUBE_MAP,E);let Q;if(se){Kt&&xe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,ne,Vt.width,Vt.height);for(let ot=0;ot<6;ot++){Q=It[ot].mipmaps;for(let Ct=0;Ct<Q.length;Ct++){const Tt=Q[Ct];E.format!==In?Xt!==null?Kt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct,0,0,Tt.width,Tt.height,Xt,Tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct,ne,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct,0,0,Tt.width,Tt.height,Xt,Lt,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct,ne,Tt.width,Tt.height,0,Xt,Lt,Tt.data)}}}else{if(Q=E.mipmaps,Kt&&xe){Q.length>0&&bt++;const ot=xt(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,ne,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(pt){Kt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,It[ot].width,It[ot].height,Xt,Lt,It[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ne,It[ot].width,It[ot].height,0,Xt,Lt,It[ot].data);for(let Ct=0;Ct<Q.length;Ct++){const qt=Q[Ct].image[ot].image;Kt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct+1,0,0,qt.width,qt.height,Xt,Lt,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct+1,ne,qt.width,qt.height,0,Xt,Lt,qt.data)}}else{Kt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Xt,Lt,It[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ne,Xt,Lt,It[ot]);for(let Ct=0;Ct<Q.length;Ct++){const Tt=Q[Ct];Kt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct+1,0,0,Xt,Lt,Tt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,Ct+1,ne,Xt,Lt,Tt.image[ot])}}}p(E)&&m(i.TEXTURE_CUBE_MAP),et.__version=rt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function lt(P,E,W,nt,rt,et){const Ut=r.convert(W.format,W.colorSpace),Et=r.convert(W.type),Pt=y(W.internalFormat,Ut,Et,W.colorSpace),se=n.get(E),pt=n.get(W);if(pt.__renderTarget=E,!se.__hasExternalTextures){const It=Math.max(1,E.width>>et),Vt=Math.max(1,E.height>>et);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,et,Pt,It,Vt,E.depth,0,Ut,Et,null):e.texImage2D(rt,et,Pt,It,Vt,0,Ut,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),St(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,rt,pt.__webglTexture,0,yt(E)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,rt,pt.__webglTexture,et),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(P,E,W){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){const nt=E.depthTexture,rt=nt&&nt.isDepthTexture?nt.type:null,et=v(E.stencilBuffer,rt),Ut=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=yt(E);St(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,et,E.width,E.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,et,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,et,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ut,i.RENDERBUFFER,P)}else{const nt=E.textures;for(let rt=0;rt<nt.length;rt++){const et=nt[rt],Ut=r.convert(et.format,et.colorSpace),Et=r.convert(et.type),Pt=y(et.internalFormat,Ut,Et,et.colorSpace),se=yt(E);W&&St(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,Pt,E.width,E.height):St(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,Pt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const nt=n.get(E.depthTexture);nt.__renderTarget=E,(!nt.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Z(E.depthTexture,0);const rt=nt.__webglTexture,et=yt(E);if(E.depthTexture.format===Ts)St(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(E.depthTexture.format===Ds)St(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function _t(P){const E=n.get(P),W=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const nt=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),nt){const rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,nt.removeEventListener("dispose",rt)};nt.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=nt}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");ht(E.__webglFramebuffer,P)}else if(W){E.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[nt]),E.__webglDepthbuffer[nt]===void 0)E.__webglDepthbuffer[nt]=i.createRenderbuffer(),st(E.__webglDepthbuffer[nt],P,!1);else{const rt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=E.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,et)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),st(E.__webglDepthbuffer,P,!1);else{const nt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function X(P,E,W){const nt=n.get(P);E!==void 0&&lt(nt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&_t(P)}function J(P){const E=P.texture,W=n.get(P),nt=n.get(E);P.addEventListener("dispose",b);const rt=P.textures,et=P.isWebGLCubeRenderTarget===!0,Ut=rt.length>1;if(Ut||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=E.version,o.memory.textures++),et){W.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[Et]=[];for(let Pt=0;Pt<E.mipmaps.length;Pt++)W.__webglFramebuffer[Et][Pt]=i.createFramebuffer()}else W.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let Et=0;Et<E.mipmaps.length;Et++)W.__webglFramebuffer[Et]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ut)for(let Et=0,Pt=rt.length;Et<Pt;Et++){const se=n.get(rt[Et]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&St(P)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Et=0;Et<rt.length;Et++){const Pt=rt[Et];W.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[Et]);const se=r.convert(Pt.format,Pt.colorSpace),pt=r.convert(Pt.type),It=y(Pt.internalFormat,se,pt,Pt.colorSpace,P.isXRRenderTarget===!0),Vt=yt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,It,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,W.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),st(W.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(et){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),dt(i.TEXTURE_CUBE_MAP,E);for(let Et=0;Et<6;Et++)if(E.mipmaps&&E.mipmaps.length>0)for(let Pt=0;Pt<E.mipmaps.length;Pt++)lt(W.__webglFramebuffer[Et][Pt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,Pt);else lt(W.__webglFramebuffer[Et],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);p(E)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let Et=0,Pt=rt.length;Et<Pt;Et++){const se=rt[Et],pt=n.get(se);e.bindTexture(i.TEXTURE_2D,pt.__webglTexture),dt(i.TEXTURE_2D,se),lt(W.__webglFramebuffer,P,se,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,0),p(se)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Et=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,nt.__webglTexture),dt(Et,E),E.mipmaps&&E.mipmaps.length>0)for(let Pt=0;Pt<E.mipmaps.length;Pt++)lt(W.__webglFramebuffer[Pt],P,E,i.COLOR_ATTACHMENT0,Et,Pt);else lt(W.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,Et,0);p(E)&&m(Et),e.unbindTexture()}P.depthBuffer&&_t(P)}function tt(P){const E=P.textures;for(let W=0,nt=E.length;W<nt;W++){const rt=E[W];if(p(rt)){const et=x(P),Ut=n.get(rt).__webglTexture;e.bindTexture(et,Ut),m(et),e.unbindTexture()}}}const vt=[],I=[];function Rt(P){if(P.samples>0){if(St(P)===!1){const E=P.textures,W=P.width,nt=P.height;let rt=i.COLOR_BUFFER_BIT;const et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ut=n.get(P),Et=E.length>1;if(Et)for(let Pt=0;Pt<E.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Pt=0;Pt<E.length;Pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Pt]);const se=n.get(E[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,W,nt,0,0,W,nt,rt,i.NEAREST),c===!0&&(vt.length=0,I.length=0,vt.push(i.COLOR_ATTACHMENT0+Pt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(vt.push(et),I.push(et),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let Pt=0;Pt<E.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Ut.__webglColorRenderbuffer[Pt]);const se=n.get(E[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ut.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,se,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function yt(P){return Math.min(s.maxSamples,P.samples)}function St(P){const E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Mt(P){const E=o.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function zt(P,E){const W=P.colorSpace,nt=P.format,rt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||W!==Os&&W!==Jn&&(ie.getTransfer(W)===ue?(nt!==In||rt!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}function xt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=Z,this.setTexture2DArray=D,this.setTexture3D=O,this.setTextureCube=F,this.rebindTextures=X,this.setupRenderTarget=J,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=St}function Y_(i,t){function e(n,s=Jn){let r;const o=ie.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$c)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ku)return i.BYTE;if(n===Hu)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===Yc)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===ni)return i.HALF_FLOAT;if(n===Vu)return i.ALPHA;if(n===Wu)return i.RGB;if(n===In)return i.RGBA;if(n===Xu)return i.LUMINANCE;if(n===Yu)return i.LUMINANCE_ALPHA;if(n===Ts)return i.DEPTH_COMPONENT;if(n===Ds)return i.DEPTH_STENCIL;if(n===Zc)return i.RED;if(n===jc)return i.RED_INTEGER;if(n===qu)return i.RG;if(n===Kc)return i.RG_INTEGER;if(n===Jc)return i.RGBA_INTEGER;if(n===ho||n===uo||n===fo||n===po)if(o===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===Ja||n===Qa||n===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===nc)return o===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===rc||n===oc||n===ac||n===cc||n===lc||n===hc||n===uc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ac)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return o===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mo||n===vc||n===xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mo)return o===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$u||n===Mc||n===yc||n===wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===mo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class q_ extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ke extends Ne{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $_={type:"move"};class _a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ke,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ke,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ke,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const p=e.getJointPose(_,n),m=this._getHandJoint(l,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ke;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Z_=`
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

}`;class K_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new je,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Qe({vertexShader:Z_,fragmentShader:j_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Dt(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class J_ extends Bs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const _=new K_,p=e.getContextAttributes();let m=null,x=null;const y=[],v=[],A=new Gt;let S=null;const b=new un;b.viewport=new de;const R=new un;R.viewport=new de;const M=[b,R],w=new q_;let C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let j=y[B];return j===void 0&&(j=new _a,y[B]=j),j.getTargetRaySpace()},this.getControllerGrip=function(B){let j=y[B];return j===void 0&&(j=new _a,y[B]=j),j.getGripSpace()},this.getHand=function(B){let j=y[B];return j===void 0&&(j=new _a,y[B]=j),j.getHandSpace()};function N(B){const j=v.indexOf(B.inputSource);if(j===-1)return;const lt=y[j];lt!==void 0&&(lt.update(B.inputSource,B.frame,l||o),lt.dispatchEvent({type:B.type,data:B.inputSource}))}function V(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Z);for(let B=0;B<y.length;B++){const j=v[B];j!==null&&(v[B]=null,y[B].disconnect(j))}C=null,U=null,_.reset(),t.setRenderTarget(m),d=null,f=null,u=null,s=null,x=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(B){l=B},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Z),p.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0){const j={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Ln(d.framebufferWidth,d.framebufferHeight,{format:In,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let j=null,lt=null,st=null;p.depth&&(st=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=p.stencil?Ds:Ts,lt=p.stencil?Ls:$i);const ht={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Ln(f.textureWidth,f.textureHeight,{format:In,type:ci,depthTexture:new ld(f.textureWidth,f.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(B){for(let j=0;j<B.removed.length;j++){const lt=B.removed[j],st=v.indexOf(lt);st>=0&&(v[st]=null,y[st].disconnect(lt))}for(let j=0;j<B.added.length;j++){const lt=B.added[j];let st=v.indexOf(lt);if(st===-1){for(let _t=0;_t<y.length;_t++)if(_t>=v.length){v.push(lt),st=_t;break}else if(v[_t]===null){v[_t]=lt,st=_t;break}if(st===-1)break}const ht=y[st];ht&&ht.connect(lt)}}const D=new L,O=new L;function F(B,j,lt){D.setFromMatrixPosition(j.matrixWorld),O.setFromMatrixPosition(lt.matrixWorld);const st=D.distanceTo(O),ht=j.projectionMatrix.elements,_t=lt.projectionMatrix.elements,X=ht[14]/(ht[10]-1),J=ht[14]/(ht[10]+1),tt=(ht[9]+1)/ht[5],vt=(ht[9]-1)/ht[5],I=(ht[8]-1)/ht[0],Rt=(_t[8]+1)/_t[0],yt=X*I,St=X*Rt,Mt=st/(-I+Rt),zt=Mt*-I;if(j.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(zt),B.translateZ(Mt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),ht[10]===-1)B.projectionMatrix.copy(j.projectionMatrix),B.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const xt=X+Mt,P=J+Mt,E=yt-zt,W=St+(st-zt),nt=tt*J/P*xt,rt=vt*J/P*xt;B.projectionMatrix.makePerspective(E,W,nt,rt,xt,P),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function K(B,j){j===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(j.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let j=B.near,lt=B.far;_.texture!==null&&(_.depthNear>0&&(j=_.depthNear),_.depthFar>0&&(lt=_.depthFar)),w.near=R.near=b.near=j,w.far=R.far=b.far=lt,(C!==w.near||U!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),C=w.near,U=w.far),b.layers.mask=B.layers.mask|2,R.layers.mask=B.layers.mask|4,w.layers.mask=b.layers.mask|R.layers.mask;const st=B.parent,ht=w.cameras;K(w,st);for(let _t=0;_t<ht.length;_t++)K(ht[_t],st);ht.length===2?F(w,b,R):w.projectionMatrix.copy(b.projectionMatrix),it(B,w,st)};function it(B,j,lt){lt===null?B.matrix.copy(j.matrixWorld):(B.matrix.copy(lt.matrixWorld),B.matrix.invert(),B.matrix.multiply(j.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(j.projectionMatrix),B.projectionMatrixInverse.copy(j.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=Sc*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(B){c=B,f!==null&&(f.fixedFoveation=B),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=B)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(w)};let ut=null;function dt(B,j){if(h=j.getViewerPose(l||o),g=j,h!==null){const lt=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let st=!1;lt.length!==w.cameras.length&&(w.cameras.length=0,st=!0);for(let _t=0;_t<lt.length;_t++){const X=lt[_t];let J=null;if(d!==null)J=d.getViewport(X);else{const vt=u.getViewSubImage(f,X);J=vt.viewport,_t===0&&(t.setRenderTargetTextures(x,vt.colorTexture,f.ignoreDepthValues?void 0:vt.depthStencilTexture),t.setRenderTarget(x))}let tt=M[_t];tt===void 0&&(tt=new un,tt.layers.enable(_t),tt.viewport=new de,M[_t]=tt),tt.matrix.fromArray(X.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(X.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(J.x,J.y,J.width,J.height),_t===0&&(w.matrix.copy(tt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),st===!0&&w.cameras.push(tt)}const ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")){const _t=u.getDepthInformation(lt[0]);_t&&_t.isValid&&_t.texture&&_.init(t,_t,s.renderState)}}for(let lt=0;lt<y.length;lt++){const st=v[lt],ht=y[lt];st!==null&&ht!==void 0&&ht.update(st,j,l||o)}ut&&ut(B,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const ct=new cd;ct.setAnimationLoop(dt),this.setAnimationLoop=function(B){ut=B},this.dispose=function(){}}}const Pi=new bn,Q_=new ee;function tv(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,rd(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,y,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ze&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ze&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=t.get(m),y=x.envMap,v=x.envMapRotation;y&&(p.envMap.value=y,Pi.copy(v),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),p.envMapRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(Pi)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ze&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){const x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ev(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){const v=y.program;n.uniformBlockBinding(x,v)}function l(x,y){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",p));const A=y.program;n.updateUBOMapping(x,A);const S=t.render.frame;r[x.id]!==S&&(f(x),r[x.id]=S)}function h(x){const y=u();x.__bindingPointIndex=y;const v=i.createBuffer(),A=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const y=s[x.id],v=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let S=0,b=v.length;S<b;S++){const R=Array.isArray(v[S])?v[S]:[v[S]];for(let M=0,w=R.length;M<w;M++){const C=R[M];if(d(C,S,M,A)===!0){const U=C.__offset,N=Array.isArray(C.value)?C.value:[C.value];let V=0;for(let Z=0;Z<N.length;Z++){const D=N[Z],O=_(D);typeof D=="number"||typeof D=="boolean"?(C.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,U+V,C.__data)):D.isMatrix3?(C.__data[0]=D.elements[0],C.__data[1]=D.elements[1],C.__data[2]=D.elements[2],C.__data[3]=0,C.__data[4]=D.elements[3],C.__data[5]=D.elements[4],C.__data[6]=D.elements[5],C.__data[7]=0,C.__data[8]=D.elements[6],C.__data[9]=D.elements[7],C.__data[10]=D.elements[8],C.__data[11]=0):(D.toArray(C.__data,V),V+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,y,v,A){const S=x.value,b=y+"_"+v;if(A[b]===void 0)return typeof S=="number"||typeof S=="boolean"?A[b]=S:A[b]=S.clone(),!0;{const R=A[b];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return A[b]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(x){const y=x.uniforms;let v=0;const A=16;for(let b=0,R=y.length;b<R;b++){const M=Array.isArray(y[b])?y[b]:[y[b]];for(let w=0,C=M.length;w<C;w++){const U=M[w],N=Array.isArray(U.value)?U.value:[U.value];for(let V=0,Z=N.length;V<Z;V++){const D=N[V],O=_(D),F=v%A,K=F%O.boundary,it=F+K;v+=K,it!==0&&A-it<O.storage&&(v+=A-it),U.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=O.storage}}}const S=v%A;return S>0&&(v+=A-S),x.__size=v,x.__cache={},this}function _(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function p(x){const y=x.target;y.removeEventListener("dispose",p);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:m}}class nv{constructor(t={}){const{canvas:e=Xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,m=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=sn,this.toneMapping=xi,this.toneMappingExposure=1;const v=this;let A=!1,S=0,b=0,R=null,M=-1,w=null;const C=new de,U=new de;let N=null;const V=new k(0);let Z=0,D=e.width,O=e.height,F=1,K=null,it=null;const ut=new de(0,0,D,O),dt=new de(0,0,D,O);let ct=!1;const B=new Qc;let j=!1,lt=!1;const st=new ee,ht=new ee,_t=new L,X=new de,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function vt(){return R===null?F:1}let I=n;function Rt(T,H){return e.getContext(T,H)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Wc}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),I===null){const H="webgl2";if(I=Rt(H,T),I===null)throw Rt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let yt,St,Mt,zt,xt,P,E,W,nt,rt,et,Ut,Et,Pt,se,pt,It,Vt,Xt,Lt,ne,Kt,xe,z;function bt(){yt=new ag(I),yt.init(),Kt=new Y_(I,yt),St=new eg(I,yt,t,Kt),Mt=new V_(I,yt),St.reverseDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),zt=new hg(I),xt=new C_,P=new X_(I,yt,Mt,xt,St,Kt,zt),E=new ig(v),W=new og(v),nt=new _p(I),xe=new Qm(I,nt),rt=new cg(I,nt,zt,xe),et=new dg(I,rt,nt,zt),Xt=new ug(I,St,P),pt=new ng(xt),Ut=new A_(v,E,W,yt,St,xe,pt),Et=new tv(v,xt),Pt=new P_,se=new F_(yt),Vt=new Jm(v,E,W,Mt,et,d,c),It=new H_(v,et,St),z=new ev(I,zt,St,Mt),Lt=new tg(I,yt,zt),ne=new lg(I,yt,zt),zt.programs=Ut.programs,v.capabilities=St,v.extensions=yt,v.properties=xt,v.renderLists=Pt,v.shadowMap=It,v.state=Mt,v.info=zt}bt();const Q=new J_(v,I);this.xr=Q,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const T=yt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=yt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(T){T!==void 0&&(F=T,this.setSize(D,O,!1))},this.getSize=function(T){return T.set(D,O)},this.setSize=function(T,H,q=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=T,O=H,e.width=Math.floor(T*F),e.height=Math.floor(H*F),q===!0&&(e.style.width=T+"px",e.style.height=H+"px"),this.setViewport(0,0,T,H)},this.getDrawingBufferSize=function(T){return T.set(D*F,O*F).floor()},this.setDrawingBufferSize=function(T,H,q){D=T,O=H,F=q,e.width=Math.floor(T*q),e.height=Math.floor(H*q),this.setViewport(0,0,T,H)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(ut)},this.setViewport=function(T,H,q,$){T.isVector4?ut.set(T.x,T.y,T.z,T.w):ut.set(T,H,q,$),Mt.viewport(C.copy(ut).multiplyScalar(F).round())},this.getScissor=function(T){return T.copy(dt)},this.setScissor=function(T,H,q,$){T.isVector4?dt.set(T.x,T.y,T.z,T.w):dt.set(T,H,q,$),Mt.scissor(U.copy(dt).multiplyScalar(F).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(T){Mt.setScissorTest(ct=T)},this.setOpaqueSort=function(T){K=T},this.setTransparentSort=function(T){it=T},this.getClearColor=function(T){return T.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(T=!0,H=!0,q=!0){let $=0;if(T){let G=!1;if(R!==null){const mt=R.texture.format;G=mt===Jc||mt===Kc||mt===jc}if(G){const mt=R.texture.type,At=mt===ci||mt===$i||mt===fr||mt===Ls||mt===qc||mt===$c,Nt=Vt.getClearColor(),Ft=Vt.getClearAlpha(),Yt=Nt.r,$t=Nt.g,Ot=Nt.b;At?(g[0]=Yt,g[1]=$t,g[2]=Ot,g[3]=Ft,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Yt,_[1]=$t,_[2]=Ot,_[3]=Ft,I.clearBufferiv(I.COLOR,0,_))}else $|=I.COLOR_BUFFER_BIT}H&&($|=I.DEPTH_BUFFER_BIT),q&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Pt.dispose(),se.dispose(),xt.dispose(),E.dispose(),W.dispose(),et.dispose(),xe.dispose(),z.dispose(),Ut.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",ul),Q.removeEventListener("sessionend",dl),bi.stop()};function ot(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const T=zt.autoReset,H=It.enabled,q=It.autoUpdate,$=It.needsUpdate,G=It.type;bt(),zt.autoReset=T,It.enabled=H,It.autoUpdate=q,It.needsUpdate=$,It.type=G}function Tt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qt(T){const H=T.target;H.removeEventListener("dispose",qt),Se(H)}function Se(T){Xe(T),xt.remove(T)}function Xe(T){const H=xt.get(T).programs;H!==void 0&&(H.forEach(function(q){Ut.releaseProgram(q)}),T.isShaderMaterial&&Ut.releaseShaderCache(T))}this.renderBufferDirect=function(T,H,q,$,G,mt){H===null&&(H=J);const At=G.isMesh&&G.matrixWorld.determinant()<0,Nt=Id(T,H,q,$,G);Mt.setMaterial($,At);let Ft=q.index,Yt=1;if($.wireframe===!0){if(Ft=rt.getWireframeAttribute(q),Ft===void 0)return;Yt=2}const $t=q.drawRange,Ot=q.attributes.position;let re=$t.start*Yt,Me=($t.start+$t.count)*Yt;mt!==null&&(re=Math.max(re,mt.start*Yt),Me=Math.min(Me,(mt.start+mt.count)*Yt)),Ft!==null?(re=Math.max(re,0),Me=Math.min(Me,Ft.count)):Ot!=null&&(re=Math.max(re,0),Me=Math.min(Me,Ot.count));const ye=Me-re;if(ye<0||ye===1/0)return;xe.setup(G,$,Nt,q,Ft);let en,ae=Lt;if(Ft!==null&&(en=nt.get(Ft),ae=ne,ae.setIndex(en)),G.isMesh)$.wireframe===!0?(Mt.setLineWidth($.wireframeLinewidth*vt()),ae.setMode(I.LINES)):ae.setMode(I.TRIANGLES);else if(G.isLine){let Bt=$.linewidth;Bt===void 0&&(Bt=1),Mt.setLineWidth(Bt*vt()),G.isLineSegments?ae.setMode(I.LINES):G.isLineLoop?ae.setMode(I.LINE_LOOP):ae.setMode(I.LINE_STRIP)}else G.isPoints?ae.setMode(I.POINTS):G.isSprite&&ae.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ae.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(yt.get("WEBGL_multi_draw"))ae.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Bt=G._multiDrawStarts,Wn=G._multiDrawCounts,ce=G._multiDrawCount,Tn=Ft?nt.get(Ft).bytesPerElement:1,ts=xt.get($).currentProgram.getUniforms();for(let cn=0;cn<ce;cn++)ts.setValue(I,"_gl_DrawID",cn),ae.render(Bt[cn]/Tn,Wn[cn])}else if(G.isInstancedMesh)ae.renderInstances(re,ye,G.count);else if(q.isInstancedBufferGeometry){const Bt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Wn=Math.min(q.instanceCount,Bt);ae.renderInstances(re,ye,Wn)}else ae.render(re,ye)};function le(T,H,q){T.transparent===!0&&T.side===rn&&T.forceSinglePass===!1?(T.side=Ze,T.needsUpdate=!0,yr(T,H,q),T.side=wi,T.needsUpdate=!0,yr(T,H,q),T.side=rn):yr(T,H,q)}this.compile=function(T,H,q=null){q===null&&(q=T),m=se.get(q),m.init(H),y.push(m),q.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),T!==q&&T.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();const $=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const mt=G.material;if(mt)if(Array.isArray(mt))for(let At=0;At<mt.length;At++){const Nt=mt[At];le(Nt,q,G),$.add(Nt)}else le(mt,q,G),$.add(mt)}),y.pop(),m=null,$},this.compileAsync=function(T,H,q=null){const $=this.compile(T,H,q);return new Promise(G=>{function mt(){if($.forEach(function(At){xt.get(At).currentProgram.isReady()&&$.delete(At)}),$.size===0){G(T);return}setTimeout(mt,10)}yt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let En=null;function Vn(T){En&&En(T)}function ul(){bi.stop()}function dl(){bi.start()}const bi=new cd;bi.setAnimationLoop(Vn),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(T){En=T,Q.setAnimationLoop(T),T===null?bi.stop():bi.start()},Q.addEventListener("sessionstart",ul),Q.addEventListener("sessionend",dl),this.render=function(T,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(H),H=Q.getCamera()),T.isScene===!0&&T.onBeforeRender(v,T,H,R),m=se.get(T,y.length),m.init(H),y.push(m),ht.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),B.setFromProjectionMatrix(ht),lt=this.localClippingEnabled,j=pt.init(this.clippingPlanes,lt),p=Pt.get(T,x.length),p.init(),x.push(p),Q.enabled===!0&&Q.isPresenting===!0){const mt=v.xr.getDepthSensingMesh();mt!==null&&zo(mt,H,-1/0,v.sortObjects)}zo(T,H,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(K,it),tt=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,tt&&Vt.addToRenderList(p,T),this.info.render.frame++,j===!0&&pt.beginShadows();const q=m.state.shadowsArray;It.render(q,T,H),j===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=p.opaque,G=p.transmissive;if(m.setupLights(),H.isArrayCamera){const mt=H.cameras;if(G.length>0)for(let At=0,Nt=mt.length;At<Nt;At++){const Ft=mt[At];pl($,G,T,Ft)}tt&&Vt.render(T);for(let At=0,Nt=mt.length;At<Nt;At++){const Ft=mt[At];fl(p,T,Ft,Ft.viewport)}}else G.length>0&&pl($,G,T,H),tt&&Vt.render(T),fl(p,T,H);R!==null&&(P.updateMultisampleRenderTarget(R),P.updateRenderTargetMipmap(R)),T.isScene===!0&&T.onAfterRender(v,T,H),xe.resetDefaultState(),M=-1,w=null,y.pop(),y.length>0?(m=y[y.length-1],j===!0&&pt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function zo(T,H,q,$){if(T.visible===!1)return;if(T.layers.test(H.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(H);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||B.intersectsSprite(T)){$&&X.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ht);const At=et.update(T),Nt=T.material;Nt.visible&&p.push(T,At,Nt,q,X.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||B.intersectsObject(T))){const At=et.update(T),Nt=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),X.copy(T.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),X.copy(At.boundingSphere.center)),X.applyMatrix4(T.matrixWorld).applyMatrix4(ht)),Array.isArray(Nt)){const Ft=At.groups;for(let Yt=0,$t=Ft.length;Yt<$t;Yt++){const Ot=Ft[Yt],re=Nt[Ot.materialIndex];re&&re.visible&&p.push(T,At,re,q,X.z,Ot)}}else Nt.visible&&p.push(T,At,Nt,q,X.z,null)}}const mt=T.children;for(let At=0,Nt=mt.length;At<Nt;At++)zo(mt[At],H,q,$)}function fl(T,H,q,$){const G=T.opaque,mt=T.transmissive,At=T.transparent;m.setupLightsView(q),j===!0&&pt.setGlobalState(v.clippingPlanes,q),$&&Mt.viewport(C.copy($)),G.length>0&&Mr(G,H,q),mt.length>0&&Mr(mt,H,q),At.length>0&&Mr(At,H,q),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function pl(T,H,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[$.id]===void 0&&(m.state.transmissionRenderTarget[$.id]=new Ln(1,1,{generateMipmaps:!0,type:yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float")?ni:ci,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const mt=m.state.transmissionRenderTarget[$.id],At=$.viewport||C;mt.setSize(At.z,At.w);const Nt=v.getRenderTarget();v.setRenderTarget(mt),v.getClearColor(V),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),tt&&Vt.render(q);const Ft=v.toneMapping;v.toneMapping=xi;const Yt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),m.setupLightsView($),j===!0&&pt.setGlobalState(v.clippingPlanes,$),Mr(T,q,$),P.updateMultisampleRenderTarget(mt),P.updateRenderTargetMipmap(mt),yt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Ot=0,re=H.length;Ot<re;Ot++){const Me=H[Ot],ye=Me.object,en=Me.geometry,ae=Me.material,Bt=Me.group;if(ae.side===rn&&ye.layers.test($.layers)){const Wn=ae.side;ae.side=Ze,ae.needsUpdate=!0,ml(ye,q,$,en,ae,Bt),ae.side=Wn,ae.needsUpdate=!0,$t=!0}}$t===!0&&(P.updateMultisampleRenderTarget(mt),P.updateRenderTargetMipmap(mt))}v.setRenderTarget(Nt),v.setClearColor(V,Z),Yt!==void 0&&($.viewport=Yt),v.toneMapping=Ft}function Mr(T,H,q){const $=H.isScene===!0?H.overrideMaterial:null;for(let G=0,mt=T.length;G<mt;G++){const At=T[G],Nt=At.object,Ft=At.geometry,Yt=$===null?At.material:$,$t=At.group;Nt.layers.test(q.layers)&&ml(Nt,H,q,Ft,Yt,$t)}}function ml(T,H,q,$,G,mt){T.onBeforeRender(v,H,q,$,G,mt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(v,H,q,$,T,mt),G.transparent===!0&&G.side===rn&&G.forceSinglePass===!1?(G.side=Ze,G.needsUpdate=!0,v.renderBufferDirect(q,H,$,G,T,mt),G.side=wi,G.needsUpdate=!0,v.renderBufferDirect(q,H,$,G,T,mt),G.side=rn):v.renderBufferDirect(q,H,$,G,T,mt),T.onAfterRender(v,H,q,$,G,mt)}function yr(T,H,q){H.isScene!==!0&&(H=J);const $=xt.get(T),G=m.state.lights,mt=m.state.shadowsArray,At=G.state.version,Nt=Ut.getParameters(T,G.state,mt,H,q),Ft=Ut.getProgramCacheKey(Nt);let Yt=$.programs;$.environment=T.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(T.isMeshStandardMaterial?W:E).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?H.environmentRotation:T.envMapRotation,Yt===void 0&&(T.addEventListener("dispose",qt),Yt=new Map,$.programs=Yt);let $t=Yt.get(Ft);if($t!==void 0){if($.currentProgram===$t&&$.lightsStateVersion===At)return _l(T,Nt),$t}else Nt.uniforms=Ut.getUniforms(T),T.onBeforeCompile(Nt,v),$t=Ut.acquireProgram(Nt,Ft),Yt.set(Ft,$t),$.uniforms=Nt.uniforms;const Ot=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ot.clippingPlanes=pt.uniform),_l(T,Nt),$.needsLights=Dd(T),$.lightsStateVersion=At,$.needsLights&&(Ot.ambientLightColor.value=G.state.ambient,Ot.lightProbe.value=G.state.probe,Ot.directionalLights.value=G.state.directional,Ot.directionalLightShadows.value=G.state.directionalShadow,Ot.spotLights.value=G.state.spot,Ot.spotLightShadows.value=G.state.spotShadow,Ot.rectAreaLights.value=G.state.rectArea,Ot.ltc_1.value=G.state.rectAreaLTC1,Ot.ltc_2.value=G.state.rectAreaLTC2,Ot.pointLights.value=G.state.point,Ot.pointLightShadows.value=G.state.pointShadow,Ot.hemisphereLights.value=G.state.hemi,Ot.directionalShadowMap.value=G.state.directionalShadowMap,Ot.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ot.spotShadowMap.value=G.state.spotShadowMap,Ot.spotLightMatrix.value=G.state.spotLightMatrix,Ot.spotLightMap.value=G.state.spotLightMap,Ot.pointShadowMap.value=G.state.pointShadowMap,Ot.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=$t,$.uniformsList=null,$t}function gl(T){if(T.uniformsList===null){const H=T.currentProgram.getUniforms();T.uniformsList=go.seqWithValue(H.seq,T.uniforms)}return T.uniformsList}function _l(T,H){const q=xt.get(T);q.outputColorSpace=H.outputColorSpace,q.batching=H.batching,q.batchingColor=H.batchingColor,q.instancing=H.instancing,q.instancingColor=H.instancingColor,q.instancingMorph=H.instancingMorph,q.skinning=H.skinning,q.morphTargets=H.morphTargets,q.morphNormals=H.morphNormals,q.morphColors=H.morphColors,q.morphTargetsCount=H.morphTargetsCount,q.numClippingPlanes=H.numClippingPlanes,q.numIntersection=H.numClipIntersection,q.vertexAlphas=H.vertexAlphas,q.vertexTangents=H.vertexTangents,q.toneMapping=H.toneMapping}function Id(T,H,q,$,G){H.isScene!==!0&&(H=J),P.resetTextureUnits();const mt=H.fog,At=$.isMeshStandardMaterial?H.environment:null,Nt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Os,Ft=($.isMeshStandardMaterial?W:E).get($.envMap||At),Yt=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,$t=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ot=!!q.morphAttributes.position,re=!!q.morphAttributes.normal,Me=!!q.morphAttributes.color;let ye=xi;$.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ye=v.toneMapping);const en=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,ae=en!==void 0?en.length:0,Bt=xt.get($),Wn=m.state.lights;if(j===!0&&(lt===!0||T!==w)){const _n=T===w&&$.id===M;pt.setState($,T,_n)}let ce=!1;$.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Wn.state.version||Bt.outputColorSpace!==Nt||G.isBatchedMesh&&Bt.batching===!1||!G.isBatchedMesh&&Bt.batching===!0||G.isBatchedMesh&&Bt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Bt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Bt.instancing===!1||!G.isInstancedMesh&&Bt.instancing===!0||G.isSkinnedMesh&&Bt.skinning===!1||!G.isSkinnedMesh&&Bt.skinning===!0||G.isInstancedMesh&&Bt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Bt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Bt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Bt.instancingMorph===!1&&G.morphTexture!==null||Bt.envMap!==Ft||$.fog===!0&&Bt.fog!==mt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==pt.numPlanes||Bt.numIntersection!==pt.numIntersection)||Bt.vertexAlphas!==Yt||Bt.vertexTangents!==$t||Bt.morphTargets!==Ot||Bt.morphNormals!==re||Bt.morphColors!==Me||Bt.toneMapping!==ye||Bt.morphTargetsCount!==ae)&&(ce=!0):(ce=!0,Bt.__version=$.version);let Tn=Bt.currentProgram;ce===!0&&(Tn=yr($,H,G));let ts=!1,cn=!1,Ws=!1;const we=Tn.getUniforms(),Nn=Bt.uniforms;if(Mt.useProgram(Tn.program)&&(ts=!0,cn=!0,Ws=!0),$.id!==M&&(M=$.id,cn=!0),ts||w!==T){Mt.buffers.depth.getReversed()?(st.copy(T.projectionMatrix),qf(st),$f(st),we.setValue(I,"projectionMatrix",st)):we.setValue(I,"projectionMatrix",T.projectionMatrix),we.setValue(I,"viewMatrix",T.matrixWorldInverse);const li=we.map.cameraPosition;li!==void 0&&li.setValue(I,_t.setFromMatrixPosition(T.matrixWorld)),St.logarithmicDepthBuffer&&we.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&we.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),w!==T&&(w=T,cn=!0,Ws=!0)}if(G.isSkinnedMesh){we.setOptional(I,G,"bindMatrix"),we.setOptional(I,G,"bindMatrixInverse");const _n=G.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),we.setValue(I,"boneTexture",_n.boneTexture,P))}G.isBatchedMesh&&(we.setOptional(I,G,"batchingTexture"),we.setValue(I,"batchingTexture",G._matricesTexture,P),we.setOptional(I,G,"batchingIdTexture"),we.setValue(I,"batchingIdTexture",G._indirectTexture,P),we.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&we.setValue(I,"batchingColorTexture",G._colorsTexture,P));const Xs=q.morphAttributes;if((Xs.position!==void 0||Xs.normal!==void 0||Xs.color!==void 0)&&Xt.update(G,q,Tn),(cn||Bt.receiveShadow!==G.receiveShadow)&&(Bt.receiveShadow=G.receiveShadow,we.setValue(I,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Nn.envMap.value=Ft,Nn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(Nn.envMapIntensity.value=H.environmentIntensity),cn&&(we.setValue(I,"toneMappingExposure",v.toneMappingExposure),Bt.needsLights&&Ld(Nn,Ws),mt&&$.fog===!0&&Et.refreshFogUniforms(Nn,mt),Et.refreshMaterialUniforms(Nn,$,F,O,m.state.transmissionRenderTarget[T.id]),go.upload(I,gl(Bt),Nn,P)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(go.upload(I,gl(Bt),Nn,P),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&we.setValue(I,"center",G.center),we.setValue(I,"modelViewMatrix",G.modelViewMatrix),we.setValue(I,"normalMatrix",G.normalMatrix),we.setValue(I,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const _n=$.uniformsGroups;for(let li=0,hi=_n.length;li<hi;li++){const vl=_n[li];z.update(vl,Tn),z.bind(vl,Tn)}}return Tn}function Ld(T,H){T.ambientLightColor.needsUpdate=H,T.lightProbe.needsUpdate=H,T.directionalLights.needsUpdate=H,T.directionalLightShadows.needsUpdate=H,T.pointLights.needsUpdate=H,T.pointLightShadows.needsUpdate=H,T.spotLights.needsUpdate=H,T.spotLightShadows.needsUpdate=H,T.rectAreaLights.needsUpdate=H,T.hemisphereLights.needsUpdate=H}function Dd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(T,H,q){xt.get(T.texture).__webglTexture=H,xt.get(T.depthTexture).__webglTexture=q;const $=xt.get(T);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=q===void 0,$.__autoAllocateDepthBuffer||yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,H){const q=xt.get(T);q.__webglFramebuffer=H,q.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(T,H=0,q=0){R=T,S=H,b=q;let $=!0,G=null,mt=!1,At=!1;if(T){const Ft=xt.get(T);if(Ft.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(Ft.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(Ft.__hasExternalTextures)P.rebindTextures(T,xt.get(T.texture).__webglTexture,xt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ot=T.depthTexture;if(Ft.__boundDepthTexture!==Ot){if(Ot!==null&&xt.has(Ot)&&(T.width!==Ot.image.width||T.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}const Yt=T.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(At=!0);const $t=xt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray($t[H])?G=$t[H][q]:G=$t[H],mt=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?G=xt.get(T).__webglMultisampledFramebuffer:Array.isArray($t)?G=$t[q]:G=$t,C.copy(T.viewport),U.copy(T.scissor),N=T.scissorTest}else C.copy(ut).multiplyScalar(F).floor(),U.copy(dt).multiplyScalar(F).floor(),N=ct;if(Mt.bindFramebuffer(I.FRAMEBUFFER,G)&&$&&Mt.drawBuffers(T,G),Mt.viewport(C),Mt.scissor(U),Mt.setScissorTest(N),mt){const Ft=xt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ft.__webglTexture,q)}else if(At){const Ft=xt.get(T.texture),Yt=H||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ft.__webglTexture,q||0,Yt)}M=-1},this.readRenderTargetPixels=function(T,H,q,$,G,mt,At){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Nt=Nt[At]),Nt){Mt.bindFramebuffer(I.FRAMEBUFFER,Nt);try{const Ft=T.texture,Yt=Ft.format,$t=Ft.type;if(!St.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=T.width-$&&q>=0&&q<=T.height-G&&I.readPixels(H,q,$,G,Kt.convert(Yt),Kt.convert($t),mt)}finally{const Ft=R!==null?xt.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(T,H,q,$,G,mt,At){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Nt=Nt[At]),Nt){const Ft=T.texture,Yt=Ft.format,$t=Ft.type;if(!St.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=T.width-$&&q>=0&&q<=T.height-G){Mt.bindFramebuffer(I.FRAMEBUFFER,Nt);const Ot=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ot),I.bufferData(I.PIXEL_PACK_BUFFER,mt.byteLength,I.STREAM_READ),I.readPixels(H,q,$,G,Kt.convert(Yt),Kt.convert($t),0);const re=R!==null?xt.get(R).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,re);const Me=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Yf(I,Me,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ot),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,mt),I.deleteBuffer(Ot),I.deleteSync(Me),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,H=null,q=0){T.isTexture!==!0&&(ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1]);const $=Math.pow(2,-q),G=Math.floor(T.image.width*$),mt=Math.floor(T.image.height*$),At=H!==null?H.x:0,Nt=H!==null?H.y:0;P.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,At,Nt,G,mt),Mt.unbindTexture()},this.copyTextureToTexture=function(T,H,q=null,$=null,G=0){T.isTexture!==!0&&(ir("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,T=arguments[1],H=arguments[2],G=arguments[3]||0,q=null);let mt,At,Nt,Ft,Yt,$t,Ot,re,Me;const ye=T.isCompressedTexture?T.mipmaps[G]:T.image;q!==null?(mt=q.max.x-q.min.x,At=q.max.y-q.min.y,Nt=q.isBox3?q.max.z-q.min.z:1,Ft=q.min.x,Yt=q.min.y,$t=q.isBox3?q.min.z:0):(mt=ye.width,At=ye.height,Nt=ye.depth||1,Ft=0,Yt=0,$t=0),$!==null?(Ot=$.x,re=$.y,Me=$.z):(Ot=0,re=0,Me=0);const en=Kt.convert(H.format),ae=Kt.convert(H.type);let Bt;H.isData3DTexture?(P.setTexture3D(H,0),Bt=I.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(P.setTexture2DArray(H,0),Bt=I.TEXTURE_2D_ARRAY):(P.setTexture2D(H,0),Bt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);const Wn=I.getParameter(I.UNPACK_ROW_LENGTH),ce=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Tn=I.getParameter(I.UNPACK_SKIP_PIXELS),ts=I.getParameter(I.UNPACK_SKIP_ROWS),cn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ye.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ye.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ft),I.pixelStorei(I.UNPACK_SKIP_ROWS,Yt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,$t);const Ws=T.isDataArrayTexture||T.isData3DTexture,we=H.isDataArrayTexture||H.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Nn=xt.get(T),Xs=xt.get(H),_n=xt.get(Nn.__renderTarget),li=xt.get(Xs.__renderTarget);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,_n.__webglFramebuffer),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let hi=0;hi<Nt;hi++)Ws&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xt.get(T).__webglTexture,G,$t+hi),T.isDepthTexture?(we&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xt.get(H).__webglTexture,G,Me+hi),I.blitFramebuffer(Ft,Yt,mt,At,Ot,re,mt,At,I.DEPTH_BUFFER_BIT,I.NEAREST)):we?I.copyTexSubImage3D(Bt,G,Ot,re,Me+hi,Ft,Yt,mt,At):I.copyTexSubImage2D(Bt,G,Ot,re,Me+hi,Ft,Yt,mt,At);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else we?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(Bt,G,Ot,re,Me,mt,At,Nt,en,ae,ye.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(Bt,G,Ot,re,Me,mt,At,Nt,en,ye.data):I.texSubImage3D(Bt,G,Ot,re,Me,mt,At,Nt,en,ae,ye):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,G,Ot,re,mt,At,en,ae,ye.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,G,Ot,re,ye.width,ye.height,en,ye.data):I.texSubImage2D(I.TEXTURE_2D,G,Ot,re,mt,At,en,ae,ye);I.pixelStorei(I.UNPACK_ROW_LENGTH,Wn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ce),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Tn),I.pixelStorei(I.UNPACK_SKIP_ROWS,ts),I.pixelStorei(I.UNPACK_SKIP_IMAGES,cn),G===0&&H.generateMipmaps&&I.generateMipmap(Bt),Mt.unbindTexture()},this.copyTextureToTexture3D=function(T,H,q=null,$=null,G=0){return T.isTexture!==!0&&(ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,$=arguments[1]||null,T=arguments[2],H=arguments[3],G=arguments[4]||0),ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,H,q,$,G)},this.initRenderTarget=function(T){xt.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),Mt.unbindTexture()},this.resetState=function(){S=0,b=0,R=null,Mt.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}class nl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new k(t),this.density=e}clone(){return new nl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class pd extends Ne{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class iv extends je{constructor(t=null,e=1,n=1,s,r,o,a,c,l=mn,h=mn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yi extends Te{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ms=new ee,yh=new ee,Xr=[],wh=new Qi,sv=new ee,Ks=new Dt,Js=new zs;class si extends Dt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,sv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),wh.copy(t.boundingBox).applyMatrix4(ms),this.boundingBox.union(wh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ms),Js.copy(t.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(Js)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Ks.geometry=this.geometry,Ks.material=this.material,Ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Js.copy(this.boundingSphere),Js.applyMatrix4(n),t.ray.intersectsSphere(Js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ms),yh.multiplyMatrices(n,ms),Ks.matrixWorld=yh,Ks.raycast(t,Xr);for(let o=0,a=Xr.length;o<a;o++){const c=Xr[o];c.instanceId=r,c.object=this,e.push(c)}Xr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new iv(new Float32Array(s*this.count),s,this.count,Zc,kn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class md extends ks{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new k(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Eo=new L,To=new L,Sh=new ee,Qs=new td,Yr=new zs,va=new L,bh=new L;class rv extends Ne{constructor(t=new Ce,e=new md){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Eo.fromBufferAttribute(e,s-1),To.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Eo.distanceTo(To);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(s),Yr.radius+=r,t.ray.intersectsSphere(Yr)===!1)return;Sh.copy(s).invert(),Qs.copy(t.ray).applyMatrix4(Sh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=d,p=g-1;_<p;_+=l){const m=h.getX(_),x=h.getX(_+1),y=qr(this,t,Qs,c,m,x);y&&e.push(y)}if(this.isLineLoop){const _=h.getX(g-1),p=h.getX(d),m=qr(this,t,Qs,c,_,p);m&&e.push(m)}}else{const d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,p=g-1;_<p;_+=l){const m=qr(this,t,Qs,c,_,_+1);m&&e.push(m)}if(this.isLineLoop){const _=qr(this,t,Qs,c,g-1,d);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function qr(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(Eo.fromBufferAttribute(o,s),To.fromBufferAttribute(o,r),e.distanceSqToSegment(Eo,To,va,bh)>n)return;va.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(va);if(!(c<t.near||c>t.far))return{distance:c,point:bh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Eh=new L,Th=new L;class ov extends rv{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Eh.fromBufferAttribute(e,s),Th.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Eh.distanceTo(Th);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class il extends je{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class av{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Gt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,s=[],r=[],o=[],a=new L,c=new ee;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ge(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ge(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function sl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const $r=new L,xa=new sl,Ma=new sl,ya=new sl;class cv extends av{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:($r.subVectors(s[0],s[1]).add(s[0]),l=$r);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($r.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$r),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),xa.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,p),Ma.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,p),ya.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(xa.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Ma.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),ya.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(xa.calc(c),Ma.calc(c),ya.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Zi extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new L,h=new Gt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new te(o,3)),this.setAttribute("normal",new te(a,3)),this.setAttribute("uv",new te(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ge extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const _=[],p=n/2;let m=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(d,2));function x(){const v=new L,A=new L;let S=0;const b=(e-t)/n;for(let R=0;R<=r;R++){const M=[],w=R/r,C=w*(e-t)+t;for(let U=0;U<=s;U++){const N=U/s,V=N*c+a,Z=Math.sin(V),D=Math.cos(V);A.x=C*Z,A.y=-w*n+p,A.z=C*D,u.push(A.x,A.y,A.z),v.set(Z,b,D).normalize(),f.push(v.x,v.y,v.z),d.push(N,1-w),M.push(g++)}_.push(M)}for(let R=0;R<s;R++)for(let M=0;M<r;M++){const w=_[M][R],C=_[M+1][R],U=_[M+1][R+1],N=_[M][R+1];(t>0||M!==0)&&(h.push(w,C,N),S+=3),(e>0||M!==r-1)&&(h.push(C,U,N),S+=3)}l.addGroup(m,S,0),m+=S}function y(v){const A=g,S=new Gt,b=new L;let R=0;const M=v===!0?t:e,w=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,p*w,0),f.push(0,w,0),d.push(.5,.5),g++;const C=g;for(let U=0;U<=s;U++){const V=U/s*c+a,Z=Math.cos(V),D=Math.sin(V);b.x=M*D,b.y=p*w,b.z=M*Z,u.push(b.x,b.y,b.z),f.push(0,w,0),S.x=Z*.5+.5,S.y=D*.5*w+.5,d.push(S.x,S.y),g++}for(let U=0;U<s;U++){const N=A+U,V=C+U;v===!0?h.push(V,V+1,N):h.push(V+1,V,N),R+=3}l.addGroup(m,R,v===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ge(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ae extends ge{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ae(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class vr extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new L,v=new L,A=new L;for(let S=0;S<e.length;S+=3)d(e[S+0],y),d(e[S+1],v),d(e[S+2],A),c(y,v,A,x)}function c(x,y,v,A){const S=A+1,b=[];for(let R=0;R<=S;R++){b[R]=[];const M=x.clone().lerp(v,R/S),w=y.clone().lerp(v,R/S),C=S-R;for(let U=0;U<=C;U++)U===0&&R===S?b[R][U]=M:b[R][U]=M.clone().lerp(w,U/C)}for(let R=0;R<S;R++)for(let M=0;M<2*(S-R)-1;M++){const w=Math.floor(M/2);M%2===0?(f(b[R][w+1]),f(b[R+1][w]),f(b[R][w])):(f(b[R][w+1]),f(b[R+1][w+1]),f(b[R+1][w]))}}function l(x){const y=new L;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){const x=new L;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const v=p(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;o.push(v,1-A)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){const y=o[x+0],v=o[x+2],A=o[x+4],S=Math.max(y,v,A),b=Math.min(y,v,A);S>.9&&b<.1&&(y<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),A<.2&&(o[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,y){const v=x*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){const x=new L,y=new L,v=new L,A=new L,S=new Gt,b=new Gt,R=new Gt;for(let M=0,w=0;M<r.length;M+=9,w+=6){x.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),S.set(o[w+0],o[w+1]),b.set(o[w+2],o[w+3]),R.set(o[w+4],o[w+5]),A.copy(x).add(y).add(v).divideScalar(3);const C=p(A);_(S,w+0,x,C),_(b,w+2,y,C),_(R,w+4,v,C)}}function _(x,y,v,A){A<0&&x.x===1&&(o[y]=x.x-1),v.x===0&&v.z===0&&(o[y]=A/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vr(t.vertices,t.indices,t.radius,t.details)}}class qi extends vr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new qi(t.radius,t.detail)}}class Ke extends vr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ke(t.radius,t.detail)}}class Ve extends vr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ve(t.radius,t.detail)}}class Gn extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new L,f=new L,d=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){const x=[],y=m/n;let v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){const S=A/e;u.x=-t*Math.cos(s+S*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+S*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),p.push(S+v,1-y),x.push(l++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const y=h[m][x+1],v=h[m][x],A=h[m+1][x],S=h[m+1][x+1];(m!==0||o>0)&&d.push(y,v,S),(m!==n-1||c<Math.PI)&&d.push(v,A,S)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(_,3)),this.setAttribute("uv",new te(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class wn extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const _=g/s*r,p=d/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(_),u.y=(t+e*Math.cos(p))*Math.sin(_),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,p=(s+1)*(d-1)+g-1,m=(s+1)*(d-1)+g,x=(s+1)*d+g;o.push(_,p,x),o.push(p,m,x)}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class lv extends Qe{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class Qt extends ks{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new k(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new k(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zu,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class gd extends Qt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Gt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new k(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new k(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new k(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class rl extends Ne{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new k(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class hv extends rl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.groundColor=new k(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const wa=new ee,Ah=new L,Ch=new L;class _d{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qc,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ah.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ah),Ch.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ch),e.updateMatrixWorld(),wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Rh=new ee,tr=new L,Sa=new L;class uv extends _d{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Gt(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),tr.setFromMatrixPosition(t.matrixWorld),n.position.copy(tr),Sa.copy(n.position),Sa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Sa),n.updateMatrixWorld(),s.makeTranslation(-tr.x,-tr.y,-tr.z),Rh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rh)}}class ji extends rl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new uv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class dv extends _d{constructor(){super(new tl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class fv extends rl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ne.DEFAULT_UP),this.updateMatrix(),this.target=new Ne,this.shadow=new dv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class pv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ph(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Ph();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Ph(){return performance.now()}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wc);const vd={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Gs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const mv=new tl(-1,1,1,-1,0,1);class gv extends Ce{constructor(){super(),this.setAttribute("position",new te([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new te([0,2,0,0,2,0],2))}}const _v=new gv;class ol{constructor(t){this._mesh=new Dt(_v,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,mv)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class vv extends Gs{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Qe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=pr.clone(t.uniforms),this.material=new Qe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new ol(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Ih extends Gs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class xv extends Gs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class Mv{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new Gt);this._width=n.width,this._height=n.height,e=new Ln(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ni}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vv(vd),this.copyPass.material.blending=ei,this.clock=new pv}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ih!==void 0&&(o instanceof Ih?n=!0:o instanceof xv&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new Gt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class yv extends Gs{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new k}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}}const wv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new k(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ns extends Gs{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Gt(t.x,t.y):new Gt(256,256),this.clearColor=new k(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ln(r,o,{type:ni}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){const f=new Ln(r,o,{type:ni});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);const d=new Ln(r,o,{type:ni});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}const a=wv;this.highPassUniforms=pr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qe({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Gt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=vd;this.copyUniforms=pr.clone(h.uniforms),this.blendMaterial=new Qe({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:on,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new k,this.oldClearAlpha=1,this.basic=new Ie,this.fsQuad=new ol(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Gt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=Ns.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Ns.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new Qe({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new Gt(.5,.5)},direction:{value:new Gt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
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

		}`};class bv extends Gs{constructor(){super();const t=Sv;this.uniforms=pr.clone(t.uniforms),this.material=new lv({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new ol(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ie.getTransfer(this._outputColorSpace)===ue&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Uu?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Nu?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Fu?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xc?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ou?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Bu&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function Ev(i){const t=new nv({canvas:i,antialias:!0,powerPreference:"high-performance"});return t.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.shadowMap.enabled=!0,t.shadowMap.type=Lu,t.outputColorSpace=sn,t.toneMapping=Xc,t.toneMappingExposure=1.08,t}function Tv(i,t,e){const n=i.getSize(new Gt),s=Math.max(1,n.x),r=Math.max(1,n.y),o=new Mv(i);o.setPixelRatio(i.getPixelRatio()),o.setSize(s,r);const a=new yv(t,e);o.addPass(a);const c=new Ns(new Gt(Math.max(1,Math.floor(s*.5)),Math.max(1,Math.floor(r*.5))),.23,.28,.84);o.addPass(c);const l=new bv;return o.addPass(l),{render:()=>o.render(),setSize:(h,u)=>{o.setPixelRatio(i.getPixelRatio()),o.setSize(h,u),c.resolution.set(Math.max(1,Math.floor(h*.5)),Math.max(1,Math.floor(u*.5)))},dispose:()=>o.dispose()}}class Av extends pd{constructor(){super();const t=new Ht;t.deleteAttribute("uv");const e=new Qt({side:Ze}),n=new Qt,s=new ji(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Dt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Dt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Dt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new Dt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new Dt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new Dt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new Dt(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const f=new Dt(t,gs(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const d=new Dt(t,gs(50));d.position.set(-16.109,18.021,-8.207),d.scale.set(.1,2.425,2.751),this.add(d);const g=new Dt(t,gs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const _=new Dt(t,gs(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const p=new Dt(t,gs(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const m=new Dt(t,gs(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function gs(i){const t=new Ie;return t.color.setScalar(i),t}function Cv(i,t,e=.35){const n=new bc(i),s=n.fromScene(new Av,.04).texture;return t.environment=s,t.environmentIntensity=e,n.dispose(),{texture:s}}function Rv(){let i=1337;return()=>((i=i*16807%2147483647)-1)/2147483646}function Ao(i=256,t=40,e=4){const n=document.createElement("canvas");n.width=i,n.height=i;const s=n.getContext("2d"),r=Rv(),o=s.createImageData(i,i);for(let c=0;c<o.data.length;c+=4){const l=128+(r()-.5)*t;o.data[c]=l,o.data[c+1]=l,o.data[c+2]=l,o.data[c+3]=255}s.putImageData(o,0,0);const a=new il(n);return a.wrapS=dr,a.wrapT=dr,a.repeat.set(e,e),a.colorSpace=sn,a}function Pv(i){return new gd({color:i,roughness:.15,metalness:.1,clearcoat:1,clearcoatRoughness:.08,iridescence:.85,iridescenceIOR:1.3,envMapIntensity:1.2})}function _e(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Ce;let l=0;for(let h=0;h<i.length;++h){const u=i[h];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const u=[];for(let f=0;f<i.length;++f){const d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(const h in r){const u=Lh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<o[h].length;++_)d.push(o[h][_][f]);const g=Lh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Lh(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Te(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<e;g++){const _=h.getComponent(f,g);a.setComponent(f+u,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Ki=Math.PI*2,ba=i=>Math.min(1,Math.max(0,i));function Vs(i){const t=i.width,e=i.height;return[{x:t+3.8,z:e*.3,r:2.6,kind:"gate"},{x:3.4,z:e+3.9,r:2.6,kind:"camp"},{x:t+4.8,z:-2.8,r:2.4,kind:"stones"}]}function Iv(i,t,e,n=0){for(const s of i)if(Math.hypot(t-s.x,e-s.z)<s.r+n)return!0;return!1}const Lv=new k(8093834),Dv=new k(11186103),Uv=new k(5800012),Nv=new k(4160060),Fv=new k(3107381),Ea=new k(5913378),Dh=new k(7753774),Ov=new k(11569754),Bv=new k(9071170),Zr=new k;function ri(i,t,e,n,s=1){Zr.lerpColors(Lv,Dv,ba(t/n)),Zr.multiplyScalar(.9+an(i*4,t*4,e*4)*.2);const r=(ba(1-t/.55)*.6+(an(i*3,t*4,e*3)>.8?.4:0))*s;return Zr.lerp(Uv,ba(r)*.8),Zr}function cr(i,t,e,n,s,r){const o=new ge(s*.86,s,n,8,3),a=o.attributes.position;if(r)for(let l=0;l<a.count;l++){const h=a.getY(l);if(h>n*.1){const u=an(a.getX(l),h,a.getZ(l));a.setY(l,h-u*.3*n),a.setX(l,a.getX(l)*(.9+u*.2)),a.setZ(l,a.getZ(l)*(.9+u*.2))}}o.translate(t,n/2,e),i.parts.push(gt(o,(l,h,u)=>ri(l,h,u,n),.09));const c=new Ht(s*2.5,.1,s*2.5);if(c.translate(t,.05,e),i.parts.push(gt(c,(l,h,u)=>ri(l,h,u,n),.08)),!r){const l=new Ht(s*2.4,.1,s*2.4);l.translate(t,n+.05,e),i.parts.push(gt(l,(h,u,f)=>ri(h,u,f,n+.2,.4),.08))}}function Hn(i,t,e,n,s,r,o,a,c=2.2,l=1){const h=new Ht(s,r,o);h.rotateY(a),h.translate(t,e,n),i.parts.push(gt(h,(u,f,d)=>ri(u,f,d,c,l),.09))}function Tc(i,t,e,n,s,r,o){for(let a=0;a<s;a++){const c=new Ke(.06+o()*.07,0);c.scale(1.2,1,1),c.translate(t+(o()-.5)*r,e+(o()-.5)*r*1.6,n+(o()-.5)*r),i.parts.push(gt(c,()=>o()<.5?Nv:Fv,.1))}}function al(i,t,e,n){for(let s=0;s<e;s++){const r=t()*Ki,o=Math.sqrt(t())*n,a=.18+t()*.14,c=new ge(a,a,.04,6);c.rotateY(t()*Ki),c.translate(Math.cos(r)*o,.02,Math.sin(r)*o),i.parts.push(gt(c,(l,h,u)=>ri(l,h+.1,u,.6,1.4),.1))}}function cl(i,t,e,n){for(let s=0;s<e;s++){const r=t()*Ki,o=Math.sqrt(t())*n,a=Fs(.3+t()*.45,t);a.translate(Math.cos(r)*o,.02,Math.sin(r)*o),i.parts.push(a)}}function zv(i,t,e,n,s){const r=(s()-.5)*.25,o=new Ht(.4,.5,.1);o.translate(0,.25,0);const a=new ge(.2,.2,.1,10,1,!1,0,Math.PI);a.rotateX(Math.PI/2),a.translate(0,.5,0);for(const h of[o,a])h.rotateZ(r),h.rotateY(n),h.translate(t,0,e),i.parts.push(gt(h,(u,f,d)=>ri(u,f,d,.7),.1));const c=new k(2895928);for(let h=0;h<3;h++){const u=new Ht(.2-h*.04,.02,.012);u.translate(0,.42-h*.07,.055),u.rotateZ(r),u.rotateY(n),u.translate(t,0,e),i.parts.push(gt(u,()=>c))}const l=new Ht(.02,.2,.012);l.translate(0,.32,.055),l.rotateZ(r),l.rotateY(n),l.translate(t,0,e),i.parts.push(gt(l,()=>c))}function kv(i,t,e,n,s){let r=0;for(let o=0;o<3;o++){const a=.45+s()*.4,c=new ge(.2,.2,a,8);c.rotateZ(Math.PI/2),c.translate(r+a/2,.2,(s()-.5)*.12),c.rotateY(n),c.translate(t,0,e),i.parts.push(gt(c,(l,h,u)=>ri(l,h,u,.5,1.3),.09)),r+=a+.05+s()*.15}}function Hv(i){const t={parts:[],extra:[]},e=5,n=3;for(const s of[-1,1]){const r=s<0?e:n;for(let o=0;o<r;o++)Hn(t,s*.95+(i()-.5)*.04,.19+o*.38,(i()-.5)*.04,.52,.38,.52,(i()-.5)*.1,2.4)}for(let s=0;s<6;s++){const r=Math.PI-s*.17*Math.PI,o=new Ht(.34,.3,.52);o.rotateZ(r-Math.PI/2),o.translate(Math.cos(r)*.95,1.9+Math.sin(r)*.95,0),t.parts.push(gt(o,(a,c,l)=>ri(a,c,l,3,.5),.09))}Hn(t,.3,.15,.9,.34,.3,.5,.7,1),Hn(t,-.4,.15,1.1,.34,.3,.5,-.4,1),Hn(t,1.3,.2,.6,.52,.38,.52,.9,1),Tc(t,-.95,1.1,.2,9,.3,i),Tc(t,-.7,2.4,.1,5,.5,i),cr(t,-2.2,-.2,1.7,.22,!1),cr(t,2.1,.1,1.1,.22,!0),cr(t,-1.9,1.7,.6,.22,!0),kv(t,.8,-1.1,.4,i);for(let s=0;s<4;s++)zv(t,-1.6+s*.75+(i()-.5)*.2,2.2+(i()-.5)*.3,(i()-.5)*.4,i);return al(t,i,16,2.1),cl(t,i,7,2.3),t}function Gv(i){const t={parts:[],extra:[]};for(let h=0;h<9;h++){const u=h/9*Ki,f=Fs(.3,i);f.translate(Math.cos(u)*.34,.02,Math.sin(u)*.34),t.parts.push(f)}for(let h=0;h<3;h++){const u=new ge(.045,.05,.5,6);u.rotateZ(Math.PI/2-.25),u.rotateY(h/3*Ki+.4),u.translate(0,.07,0),t.parts.push(gt(u,()=>h%2?Ea:Dh,.1))}const e=new Zi(.3,10);e.rotateX(-Math.PI/2),e.translate(0,.012,0),t.parts.push(gt(e,()=>new k(1907482)));const n=new Ae(.62,.8,4);n.rotateY(Math.PI/4),n.scale(1,1,1.35),n.translate(-1.5,.4,-.5),t.parts.push(gt(n,(h,u)=>u>.7?Bv:Ov,.1));const s=new Ht(.28,.5,.02);s.translate(-1.5,.27,.12),t.parts.push(gt(s,()=>new k(1907224)));for(const h of[-1,1]){const u=new ge(.012,.012,.22,4);u.translate(-1.5+h*.65,.11,.55),t.parts.push(gt(u,()=>Ea))}for(const[h,u,f]of[[.8,.5,.5],[-.3,.9,-.3]]){const d=new ge(.1,.1,.55,7);d.rotateZ(Math.PI/2),d.rotateY(f),d.translate(h,.1,u),t.parts.push(gt(d,()=>Dh,.1))}Hn(t,1.5,.15,-.6,.34,.3,.34,.3,1,0),Hn(t,1.85,.12,-.35,.26,.24,.26,-.2,1,0);const r=new ge(.13,.13,.34,9);r.translate(1.45,.17,-1),t.parts.push(gt(r,(h,u)=>Math.abs(u-.17)>.12?new k(3816e3):Ea,.08));for(let h=0;h<3;h++)Hn(t,.2+h*.5,.18+(h===1?.36:0),-2,.5,.36,.5,(i()-.5)*.15,1.2);cr(t,-2.5,1.4,1.2,.2,!0),cr(t,2.4,1,.6,.2,!0),al(t,i,12,2),cl(t,i,6,2.3);const o=(h,u)=>new Ie({color:h,transparent:!0,opacity:u,blending:on,depthWrite:!1}),a=new Dt(new Ae(.1,.34,6),o(16743199,.85));a.position.y=.22;const c=new Dt(new Ae(.055,.22,5),o(16766814,.95));c.position.y=.17;const l=new ji(16747066,1.4,3.4,1.6);return l.position.set(0,.45,0),t.extra.push(a,c,l),t.camp={x:0,z:0,flames:[a,c],light:l},t}function Vv(i){const t={parts:[],extra:[]};for(let s=0;s<6;s++){const r=s/6*Ki+.3,o=1.05+i()*.65,a=new ge(.13,.22,o,4);a.rotateY(i()*Ki),a.rotateZ((i()-.5)*.12),a.translate(Math.cos(r)*1.35,o/2,Math.sin(r)*1.35),t.parts.push(gt(a,(c,l,h)=>ri(c,l,h,1.7),.1)),Tc(t,Math.cos(r)*1.35,.35,Math.sin(r)*1.35,2,.2,i)}Hn(t,0,.13,0,.8,.26,.8,.2,1,.6),Hn(t,0,.32,0,.55,.12,.55,-.1,1,.3),Hn(t,2,.25,.9,.9,.2,.34,.7,1),al(t,i,10,1.9),cl(t,i,5,2.2);const e=new Dt(new Ve(.1,0),new Qt({color:10217471,emissive:3718648,emissiveIntensity:2.2,roughness:.2}));e.scale.set(.8,1.4,.8),e.position.set(0,.62,0);const n=new ji(6015231,.9,3.2,1.6);return n.position.set(0,.7,0),t.extra.push(e,n),t}function Wv(i,t){const e=new ke,n=[],s=[],r=i.width,o=i.height,a=(()=>{let c=1357;return()=>((c=c*16807%2147483647)-1)/2147483646})();for(const c of Vs(i)){const l=c.kind==="gate"?Hv(a):c.kind==="camp"?Gv(a):Vv(a),h=t(c.x,c.z),u=Math.atan2(r/2-c.x,o/2-c.z),f=new ee().makeRotationY(u).setPosition(c.x,h,c.z);for(const g of l.parts)g.applyMatrix4(f);const d=new Dt(_e(l.parts,!1),new Qt({vertexColors:!0,roughness:.92}));d.castShadow=!0,d.receiveShadow=!0,e.add(d);for(const g of l.extra)g.position.applyMatrix4(f),g.isMesh&&(g.rotation.y+=u,g.material instanceof Qt&&s.push(g)),e.add(g);l.camp&&n.push({x:c.x,y:h,z:c.z,flames:l.camp.flames,light:l.camp.light})}return{group:e,campfires:n,runes:s}}const Le=Math.PI*2;function Xv(i=701){let t=i;return()=>((t=t*16807%2147483647)-1)/2147483646}function an(i,t,e){let n=Math.imul(Math.round(i*128)|0,374761393)^Math.imul(Math.round(t*128)|0,668265263)^Math.imul(Math.round(e*128)|0,1274126177);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967295}const yn=i=>Math.min(1,Math.max(0,i));function gt(i,t,e=0){const n=i.index?i.toNonIndexed():i.clone();n.deleteAttribute("uv"),n.computeVertexNormals();const s=n.attributes.position,r=new Float32Array(s.count*3);for(let o=0;o<s.count;o++){const a=t(s.getX(o),s.getY(o),s.getZ(o));r[o*3+0]=a.r,r[o*3+1]=a.g,r[o*3+2]=a.b}if(e>0)for(let o=0;o+2<s.count;o+=3){const a=(s.getX(o)+s.getX(o+1)+s.getX(o+2))/3,c=(s.getY(o)+s.getY(o+1)+s.getY(o+2))/3,l=(s.getZ(o)+s.getZ(o+1)+s.getZ(o+2))/3,h=1+(an(a,c,l)-.5)*2*e;for(let u=0;u<3;u++)r[(o+u)*3+0]*=h,r[(o+u)*3+1]*=h,r[(o+u)*3+2]*=h}return n.setAttribute("color",new Te(r,3)),n}function Uh(i,t,e){const n=i.attributes.position.array;let s=-1/0;for(let r=0;r+8<n.length;r+=9){const o=n[r],a=n[r+1],c=n[r+2],l=n[r+3],h=n[r+4],u=n[r+5],f=n[r+6],d=n[r+7],g=n[r+8],_=(u-g)*(o-f)+(f-l)*(c-g);if(Math.abs(_)<1e-9)continue;const p=((u-g)*(t-f)+(f-l)*(e-g))/_,m=((g-c)*(t-f)+(o-f)*(e-g))/_,x=1-p-m;p<0||m<0||x<0||(s=Math.max(s,p*a+m*h+x*d))}return s}const Yv=new k(3818584),Ac=new k(6714508),qv=new k(8226972),xd=new k(5075014),$v=new k(5999687),Zv=new k(13623541),jv=new k(16317180);function Ta(i,t,e,n,s=5){const r=new Ae(i,t,e,s),o=r.attributes.position,a=n()*Le,c=n()*Le,l=.1+n()*.08,h=.06+n()*.05,u=n()*50;for(let d=0;d<o.count;d++){const g=o.getX(d),_=o.getY(d),p=o.getZ(d),m=yn((_+t*.5)/t),x=Math.atan2(p,g),y=Math.sin(m*(Math.PI*.5))*t,v=1+Math.sin(m*Math.PI)*.22,A=1+l*Math.sin(x*2+a)+h*Math.sin(x*4+c),S=.95+an(g+u,_,p)*.1,b=v*A*S;o.setX(d,g*b),o.setZ(d,p*b),o.setY(d,y+(m>.05?(an(g,_+u,p)-.5)*t*.05:0))}const f=new k;return gt(r,(d,g,_)=>{const p=yn(g/Math.max(.1,t)),m=an(d*.6,g*.8,_*.6);return f.lerpColors($v,xd,yn(p*1.15)),p>.42&&m>.62&&f.lerp(Ac,yn((m-.62)*2.2)*.55),f},.07)}function _o(i,t,e,n,s=2.05,r=6){const o=new Ae(i,t,e,r),a=o.attributes.position,c=n()*Le,l=n()*Le,h=n()*Le,u=.14+n()*.1,f=.08+n()*.08,d=n()*Le,g=n()*50;for(let p=0;p<a.count;p++){const m=a.getX(p),x=a.getY(p),y=a.getZ(p),v=(x+t*.5)/t;if(v<.96){const A=Math.atan2(y,m),S=1+u*Math.sin(A*3+c)+f*Math.sin(A*5+l)+.05*Math.sin(A*8+h),b=v*5,R=1+(b-Math.floor(b)-.5)*.09,M=.93+an(m+g,x,y)*.14,w=S*R*M;a.setX(p,m*w),a.setZ(p,y*w),v>.04&&a.setY(p,x+(an(m,x+g,y)-.5)*t*.035)}}o.translate(0,t*.5,0);const _=new k;return gt(o,(p,m,x)=>{const y=Math.atan2(x,p),v=s+Math.sin(y*3+d)*.25*(t/4.5),A=Math.min(v,t*.68),S=m/t;if(m<A)_.lerpColors(Yv,Ac,Math.max(0,m/Math.max(.1,A)));else if(m<v)_.lerpColors(Ac,qv,yn((m-A)/Math.max(.2,t-A)));else{const b=Math.min(1,(m-v)/(.65*(t/4.5)));return _.lerpColors(Zv,jv,b),_}return S<.3&&_.lerp(xd,(1-S/.3)*.85),_.multiplyScalar(.95+.05*Math.sin(m*11+d)),_},.09)}function Kv(i,t,e,n){const s=new Ae(i,t,e,1),r=s.attributes.position;for(let o=0;o<r.count;o++){const a=r.getY(o);if(a<0){const c=1+(an(r.getX(o),a,r.getZ(o))-.5)*2*n;r.setX(o,r.getX(o)*c),r.setZ(o,r.getZ(o)*c),r.setY(o,a+(an(r.getZ(o),a,r.getX(o))-.5)*t*.08)}}return s}function Oo(i,t,e,n=1){const s=new Ke(i,t),r=s.attributes.position;for(let o=0;o<r.count;o++){const a=r.getX(o),c=r.getY(o),l=r.getZ(o),h=1+(an(a,c,l)-.5)*2*e;r.setXYZ(o,a*h,c*h*n,l*h)}return s}function Co(i,t){const e=[],n=.88+t()*.25,s=new k(6044968),r=new k(4074012),o=new k,a=new ge(.04*i,.075*i,.36*i,5);a.translate(0,.18*i,0),e.push(gt(a,(f,d)=>o.copy(s).lerp(r,1-yn(d/(.36*i)))));const c=new Ae(.11*i,.09*i,5);c.translate(0,.045*i,0),e.push(gt(c,()=>r));const l=new k(1919537).multiplyScalar(n),h=new k(3963978).multiplyScalar(n),u=[{r:.36,h:.44,y:.4},{r:.29,h:.4,y:.62},{r:.22,h:.36,y:.83},{r:.14,h:.32,y:1.03}];for(const f of u){const d=Kv(f.r*i,f.h*i,7,.16);d.rotateY(t()*Math.PI),d.translate((t()-.5)*.03*i,f.y*i,(t()-.5)*.03*i);const g=(f.y-f.h/2)*i;e.push(gt(d,(_,p)=>o.copy(l).lerp(h,yn((p-g)/(f.h*i))),.07))}return e}function ll(i,t,e=1){const n=[],s=new k(5914410),r=new k(4402718),o=new k,a=.68*i,c=new ge(.05*i,.105*i,a,6);c.translate(0,a*.5,0),n.push(gt(c,(g,_)=>o.copy(r).lerp(s,yn(_/(.25*i)))));const l=new Ae(.135*i,.1*i,6);l.translate(0,.05*i,0),n.push(gt(l,()=>r));const h=new k().setHSL(.27+t()*.06,.45,.28+t()*.06),u=h.clone().multiplyScalar(.62),f=h.clone().multiplyScalar(1.3),d=5+Math.floor(t()*2);for(let g=0;g<d;g++){const _=g===0,p=(g-1)/Math.max(1,d-1)*Le+t()*.45,m=(_?.31:.25+t()*.06)*i,x=Oo(m,e,.14,.84),y=_?.03*i:(.16+t()*.04)*i,v=Math.cos(p)*y,A=Math.sin(p)*y,S=(_?.84:.63+t()*.12)*i;x.translate(v,S,A),n.push(gt(x,(b,R)=>o.copy(u).lerp(f,yn((R-.42*i)/(.65*i))),.06))}return n}function Bo(i,t,e=1){const n=[],s=new k(15328728),r=new k(2828840),o=new k,a=.86*i,c=new ge(.03*i,.058*i,a,6);c.translate(0,a/2,0),n.push(gt(c,(f,d,g)=>{const _=d*11+g*40;return _-Math.floor(_)<.14?r:s}));const l=new k().setHSL(.19+t()*.06,.55,.42+t()*.06),h=l.clone().multiplyScalar(.7),u=l.clone().multiplyScalar(1.25);for(let f=0;f<4;f++){const d=f/4*Le+t()*.6,g=(f===3?.18:.21+t()*.05)*i,_=Oo(g,e,.16,1.08),p=f===0||f===3?.03*i:.1*i;_.translate(Math.cos(d)*p,(.65+f*.15)*i,Math.sin(d)*p),n.push(gt(_,(m,x)=>o.copy(h).lerp(u,yn((x-.5*i)/(.65*i))),.06))}return n}function Md(i,t){const e=[],n=new k().setHSL(.28+t()*.05,.5,.26+t()*.05),s=n.clone().multiplyScalar(.65),r=n.clone().multiplyScalar(1.3),o=new k,a=3;for(let c=0;c<a;c++){const l=c/a*Le+t(),h=Oo((.13+t()*.05)*i,1,.16,.8);h.translate(Math.cos(l)*.1*i,.1*i,Math.sin(l)*.1*i),e.push(gt(h,(u,f)=>o.copy(s).lerp(r,yn(f/(.25*i))),.06))}if(t()<.5){const c=new k(t()<.5?12597547:8141549);for(let l=0;l<5;l++){const h=new Ke(.018*i,0),u=t()*Le;h.translate(Math.cos(u)*.17*i,(.1+t()*.12)*i,Math.sin(u)*.17*i),e.push(gt(h,()=>c))}}return e}function Fs(i,t){const e=Oo(.22*i,1,.22,.72);e.rotateY(t()*Math.PI*2);const n=.85+t()*.3,s=new k(8027784).multiplyScalar(n),r=new k(5666890),o=new k;return gt(e,(a,c)=>o.copy(s).lerp(r,yn((c/(.22*i)-.1)*.9)*.6),.1)}function Jv(i,t){const e=new ke,n=i.width,s=i.height,r=Xv(4242),o=Vs(i),a=i.waypoints[0],c=i.waypoints[1]??a,l=a%n+.5,h=Math.floor(a/n)+.5,u=c%n+.5,f=Math.floor(c/n)+.5,d=u-l,g=f-h,_=i.waypoints[i.waypoints.length-1],p=_%n+.5,m=Math.floor(_/n)+.5;let x=l,y=h,v=0;Math.abs(d)>=Math.abs(g)?(v=d>=0?Math.PI/2:-Math.PI/2,x=l-Math.sign(d||1)*.25):(v=g>=0?0:Math.PI,y=h-Math.sign(g||1)*.25);const A=[],S=[],b=[],R=(X,J)=>{const tt=X<0?-X:X>n?X-n:0,vt=J<0?-J:J>s?J-s:0;return Math.hypot(tt,vt)},M=.35,w=(X,J,tt,vt=1.32)=>R(X,J)>=tt*vt-M,C=(X,J,tt,vt=.85)=>{for(const I of o)if(Math.hypot(X-I.x,J-I.z)<I.r+tt+vt)return!0;return!1},U=(X,J,tt=0)=>{if(Math.hypot(X-l,J-h)<1.7+tt||Math.hypot(X-p,J-m)<1.5+tt)return!0;if(t){for(const vt of t)if(Math.hypot(X-(vt+.5),J-0)<1.5+tt)return!0}return!1},N=(X,J,tt,vt)=>{if(!w(X,J,tt,1.24)||U(X,J)||C(X,J,tt*1.15,.95))return;const I=Ta(tt,vt,9,r,5);I.rotateY(r()*Le),I.translate(X,-.06,J),A.push(I),S.push({x:X,z:J,r:tt});const Rt=r()*Le,yt=X+Math.cos(Rt)*tt*.45,St=J+Math.sin(Rt)*tt*.45,Mt=tt*.72;if(w(yt,St,Mt,1.24)&&!U(yt,St)&&!C(yt,St,Mt*1.15,.95)){const zt=Ta(Mt,vt*.68,7,r,4);zt.rotateY(r()*Le),zt.translate(yt,-.06,St),A.push(zt)}},V=(X,J,tt,vt,I,Rt=!0)=>{if(!w(X,J,tt,1.32)||C(X,J,tt*1.1,.7))return;const yt=-.18,St=I!==null?vt*I:vt+10,Mt=_o(tt,vt,9,r,St,7);Mt.rotateY(r()*Le),Mt.translate(X,yt,J),A.push(Mt),b.push({x:X,z:J,r:tt*1.35,height:vt,snowLineY:yt+St}),Rt&&S.push({x:X,z:J,r:tt});for(let zt=0;zt<2;zt++){const xt=r()*Le,P=tt*(.42+r()*.24),E=X+Math.cos(xt)*P,W=J+Math.sin(xt)*P,nt=tt*(.62+r()*.16);if(!w(E,W,nt,1.32)||C(E,W,nt*1.1,.7))continue;const rt=vt*(.56+r()*.22),et=I!==null?rt*(I+.06):rt+10,Ut=_o(nt,rt,8,r,et,6);Ut.rotateY(r()*Le),Ut.translate(E,yt,W),A.push(Ut),b.push({x:E,z:W,r:nt*1.35,height:rt,snowLineY:yt+et})}};for(let X=-3.8;X<=n-.6;X+=1.5){const J=1.35+r()*.32,tt=1.35+r()*.7,vt=-(J*1.18-.25)-r()*.35;N(X+(r()-.5)*.32,vt,J,tt)}for(let X=-2.2;X<=s+1.2;X+=1.5){const J=1.35+r()*.32,tt=1.35+r()*.7,vt=-(J*1.18-.25)-r()*.35;N(vt,X+(r()-.5)*.32,J,tt)}{const X=n+1.15,J=-1.55,tt=1.05,vt=1;if(w(X,J,tt,1.2)&&!C(X,J,.35,.15)){const I=Ta(tt,vt,8,r,4);I.rotateY(r()*Le),I.translate(X,-.06,J),A.push(I),S.push({x:X,z:J,r:tt})}}for(let X=-7.5;X<=n+1.5;X+=2.2){const J=2.1+r()*.45,tt=3.7+r()*1.5,vt=-3.5-r()*1,I=r()<.28&&tt>4.4;V(X+(r()-.5)*.45,vt,J,tt,I?.78+r()*.08:null)}for(let X=-4.8;X<=s+1.5;X+=2.2){const J=2.1+r()*.45,tt=3.7+r()*1.5,vt=-3.5-r()*1,I=r()<.28&&tt>4.4;V(vt,X+(r()-.5)*.45,J,tt,I?.78+r()*.08:null)}for(let X=-12.5;X<=n+3.5;X+=3.1){const J=3.2+r()*.8,tt=6.8+r()*2.5,vt=-7.4-r()*2.3;V(X+(r()-.5)*.65,vt,J,tt,.52,!1)}for(let X=-9;X<=s+3;X+=3.1){const J=3.2+r()*.8,tt=6.8+r()*2.5,vt=-7.4-r()*2.3;V(vt,X+(r()-.5)*.65,J,tt,.52,!1)}V(-7.8,-7.8,4.4,9.8,.48,!1),V(-11.2,-5.2,3.8,8.6,.5,!1),V(-5.2,-11.2,3.8,8.6,.5,!1);for(let J=0;J<7;J++){const tt=J/6,vt=-3.4-tt*10.5-Math.sin(tt*Math.PI)*2.2,I=s-.8+tt*10.2+Math.sin(tt*Math.PI*.8)*1.5,Rt=1-tt*.62,yt=2.6*Rt+r()*.35,St=5.6*Rt+r()*.8,Mt=tt<.45&&r()<.55?.68+tt*.2:null;V(vt+(r()-.5)*.4,I+(r()-.5)*.4,yt,St,Mt),J%2===0&&N(vt+yt*.72,I-yt*.35,1.25*Rt+.4,1.3*Rt+.4)}for(let J=0;J<8;J++){const tt=J/7,vt=n-.5+tt*14.5,I=-4.8+Math.sin(tt*Math.PI*.85)*1.4+tt*1.5,Rt=1-tt*.58,yt=2.75*Rt+r()*.4,St=6*Rt+r()*.9,Mt=tt<.5&&r()<.6?.64+tt*.22:null;if(V(vt+(r()-.5)*.4,I+(r()-.5)*.4,yt,St,Mt),J<7){const zt=3.1*Rt+r()*.45,xt=7.2*Rt+r()*1.1;V(vt+.8,I-3.2-r()*1.1,zt,xt,.56,!1)}J%2===1&&I+yt*.68<=-2.2&&N(vt,I+yt*.68,1.2*Rt+.45,1.25*Rt+.4)}for(const X of[-1,1]){const J=_o(1.3,2.7,7,r,10,5),tt=new L(X*1.4,-.08,-1.35).applyAxisAngle(new L(0,1,0),v),vt=x+tt.x,I=y+tt.z;w(vt,I,1.3,1.25)&&!C(vt,I,1.3,.7)&&(J.translate(vt,tt.y,I),A.push(J),S.push({x:vt,z:I,r:1.3}))}if(A.length>0){const X=_e(A,!1),J=[],tt=(I,Rt,yt)=>{for(const St of b)if(Math.hypot(I-St.x,Rt-St.z)<St.r*1.15){const zt=St.snowLineY-.28*(St.height/4.5)-.2;if(yt>=zt)return!1}return!0};for(const I of S){let Rt=0;for(let yt=0;yt<26&&Rt<4;yt++){const St=r()*Le,Mt=I.r*(.35+r()*.72),zt=I.x+Math.cos(St)*Mt,xt=I.z+Math.sin(St)*Mt;if(R(zt,xt)<.3||U(zt,xt,.1)||C(zt,xt,.45,.5)||J.some(([nt,rt])=>Math.hypot(zt-nt,xt-rt)<.56))continue;const P=Uh(X,zt,xt);if(!Number.isFinite(P)||P<-.04||P>.72)continue;const E=.52+r()*.36;if(!tt(zt,xt,P+1.05*E))continue;const W=r()<.62?ll(E,r,1):Bo(E*1.05,r,1);for(const nt of W)nt.translate(zt,P-.03,xt),A.push(nt);J.push([zt,xt]),Rt++}}for(const I of b){let Rt=0;const yt=I.height>5?4:3;for(let St=0;St<30&&Rt<yt;St++){const Mt=r()*Le,zt=I.r*(.32+r()*.55),xt=I.x+Math.cos(Mt)*zt,P=I.z+Math.sin(Mt)*zt;if(R(xt,P)<.45||U(xt,P,.25)||C(xt,P,.5,.6)||J.some(([et,Ut])=>Math.hypot(xt-et,P-Ut)<.62))continue;const E=Uh(X,xt,P);if(!Number.isFinite(E)||E<.32||E>3.6||E<1.15&&r()<.35)continue;const W=.5+r()*.42,nt=E+1.18*W;if(!tt(xt,P,nt))continue;const rt=Co(W,r);for(const et of rt)et.translate(xt,E-.04,P),A.push(et);J.push([xt,P]),Rt++}}const vt=new Dt(_e(A,!1),new Qt({vertexColors:!0,roughness:.88,metalness:.04}));vt.castShadow=!0,vt.receiveShadow=!0,e.add(vt)}const Z=new ke;Z.position.set(x,0,y),Z.rotation.y=v;const D=new k(3621201),O=new k(6583435),F=new k(4862495),K=[],it=11,ut=.58;for(let X=0;X<it;X++){const J=X/(it-1)*Math.PI,tt=new qi(.22,0);tt.scale(1.15,.95,1.5),tt.rotateZ(J-Math.PI/2),tt.translate(Math.cos(J)*ut,Math.sin(J)*ut+.06,-.05),K.push(gt(tt,(vt,I)=>I>.45?O:D,.08))}const dt=new qi(.88,1);dt.scale(1.25,.65,.85),dt.translate(0,.98,-.35),K.push(gt(dt,()=>O,.08));const ct=new Ht(1.6,1.2,.5);ct.translate(0,.55,-1.05),K.push(gt(ct,()=>D));for(const X of[-1,1]){const J=new Ht(.11,.62,.14);J.translate(X*.44,.31,-.08),K.push(gt(J,()=>F))}const B=new Ht(1.02,.11,.16);B.translate(0,.63,-.08),K.push(gt(B,()=>F));const j=new Dt(_e(K,!1),new Qt({vertexColors:!0,roughness:.9}));j.castShadow=!0,j.receiveShadow=!0,Z.add(j);const lt=new Dt(new Ht(.84,.62,.82),new Ie({color:197896}));lt.position.set(0,.31,-.44),Z.add(lt);const st=new Ve(.09,0),ht=new Qt({color:16757575,emissive:16739072,emissiveIntensity:2,roughness:.25});for(const X of[-1,1]){const J=new Dt(st,ht);J.position.set(X*.56,.48,.12),Z.add(J)}const _t=new ji(16746547,2.2,4,1.5);return _t.position.set(0,.55,.35),Z.add(_t),e.add(Z),e}const Cc=-.11,Qv=-.4,t1=70;function e1(i=808){let t=i;return()=>((t=t*16807%2147483647)-1)/2147483646}const Rc=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function n1(i){const t=i.width,e=i.height,n=i.waypoints[0],s=i.waypoints[i.waypoints.length-1],r=n%t,o=Math.floor(n/t),a=s%t,c=Math.floor(s/t),l=p=>{if(p<=1||p>=t-2)return!1;for(let m=0;m<e;m++){if(m===o&&p===r||m===c&&p===a)return!1;const x=m*t+p;if(i.tiles[x]===1){const y=m>0&&i.tiles[(m-1)*t+p]===1,v=m<e-1&&i.tiles[(m+1)*t+p]===1;if(y||v)return!1}}return!0};let h=Math.floor(t*.45);if(!l(h))for(let p=1;p<t;p++){if(l(h+p)){h+=p;break}if(l(h-p)){h-=p;break}}const u=[];let f=h;const d=Math.floor(e*.45),g=f+1,_=l(g)&&i.tiles[d*t+f]===0&&i.tiles[d*t+g]===0;for(let p=0;p<e;p++)u.push([f,p]),_&&p===d&&(f=g,u.push([f,p]));return u}function i1(i){const t=[],e=new k(6583435),n=new k(9132587),s=new k(7620384),r=new k(6043158);for(const a of[-.46,.46]){const c=new Ht(.14,.08,.88);c.translate(a,.03,0),t.push(gt(c,()=>e,.06))}const o=7;for(let a=0;a<o;a++){const c=a/(o-1)-.5,l=.052+(.25-c*c)*.05,h=new Ht(.115,.026,.84);h.translate(c*.86,l,0),t.push(gt(h,()=>a%2===0?n:s,.05))}for(const a of[-.39,.39]){for(const l of[-.36,0,.36]){const h=new Ht(.055,.16,.055);h.translate(l,.12,a),t.push(gt(h,()=>r))}const c=new Ht(.86,.035,.045);c.translate(0,.19,a),t.push(gt(c,()=>r))}if(!i)for(const a of t)a.rotateY(Math.PI/2);return t}function s1(i){const t=new gd({vertexColors:!0,roughness:.12,metalness:.05,clearcoat:1,clearcoatRoughness:.08});return t.onBeforeCompile=e=>{e.uniforms.uTime=i,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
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
        `)},t}function r1(i,t,e,n,s){const o=Math.ceil(t1/.5),a=[],c=[],l=[],h=new k;for(let f=0;f<=o;f++){const d=i+f*.5,g=t(d),_=.5+.8*Rc(i,i+8,d),p=Rc(i,i+2.2,d),m=.017+(Cc-.017)*p,x=Math.max(0,1-Math.abs(d-(i+1.5))/1.1);for(const y of[-1,0,1])a.push(g+y*_,m,d),h.copy(y===0?n:e).lerp(s,x*.8),c.push(h.r,h.g,h.b)}for(let f=0;f<o;f++)for(let d=0;d<2;d++){const g=f*3+d,_=g+1,p=(f+1)*3+d,m=p+1;l.push(g,p,_,_,p,m)}const u=new Ce;return u.setAttribute("position",new te(a,3)),u.setAttribute("color",new te(c,3)),u.setIndex(l),u.computeVertexNormals(),u.toNonIndexed()}function o1(i){const t=new ke,e=i.width,n=i.height,s=e1(909),r=n1(i),o=new Set(r.map(([C,U])=>U*e+C)),a=new Set,c=new Set,l=[],h=[],u=[],f=new k(957144),d=new k(5030896),g=new k(14742270),_=new k(7042696),p=new k(5078087),m=new k(8034876),x=new k(9676362),y=new k(5978658),v=new k(4099918),A=new k(16033480),b=r[r.length-1][0]+.5,R=C=>{const U=Rc(n+1,n+12,C);return b+Math.sin((C-n)*.17+.6)*1.6*U};for(const[C,U]of r){const N=U*e+C;U===0&&c.add(C);const V=i.tiles[N]===1;V?a.add(N):i.tiles[N]=2;const Z=new gn(1.02,1.02,2,2);if(Z.rotateX(-Math.PI/2),Z.translate(C+.5,.017,U+.5),l.push(gt(Z,O=>Math.abs(O-(C+.5))>.36?d:f)),U===0){for(const F of[-.45,.45]){const K=new qi(.24,0);K.scale(.9,1.3,1.2),K.translate(C+.5+F,.2,.05),h.push(gt(K,()=>_,.08))}const O=new qi(.32,0);O.scale(1.8,.65,1),O.translate(C+.5,.44,.02),h.push(gt(O,()=>_,.08))}if(!V&&s()<.3){const O=C+.5+(s()-.5)*.4,F=U+.5+(s()-.5)*.4,K=new Zi(.06+s()*.04,8);if(K.rotateX(-Math.PI/2),K.translate(O,.024,F),l.push(gt(K,()=>v)),s()<.5){const it=new Ae(.025,.04,5);it.translate(O,.045,F),l.push(gt(it,()=>A))}}const D=[[C-1,U,C+.03,U+.5],[C+1,U,C+.97,U+.5],[C,U-1,C+.5,U+.03],[C,U+1,C+.5,U+.97]];for(const[O,F,K,it]of D){if(O<0||F<0||O>=e||F>=n||o.has(F*e+O)||V&&i.tiles[F*e+O]===1)continue;const ut=O===C;for(let dt=-1;dt<=1;dt++){const ct=new qi(.085+s()*.04,0);ct.scale(1.2,.65,1.2);const B=K+(ut?dt*.3+(s()-.5)*.08:(s()-.5)*.04),j=it+(ut?(s()-.5)*.04:dt*.3+(s()-.5)*.08);ct.rotateY(s()*Math.PI),ct.translate(B,.028,j),h.push(gt(ct,()=>s()>.35?_:p,.1))}if(!V&&s()<.45){const dt=K+(ut?(s()-.5)*.5:(s()-.5)*.05),ct=it+(ut?(s()-.5)*.05:(s()-.5)*.5);for(let B=0;B<4;B++){const j=.28+s()*.22,lt=new Ae(.012,j,4);if(lt.rotateZ((s()-.5)*.3),lt.rotateX((s()-.5)*.3),lt.translate(dt+(s()-.5)*.08,j/2,ct+(s()-.5)*.08),h.push(gt(lt,()=>s()<.5?m:x)),B===0){const st=new ge(.014,.014,.07,5);st.translate(dt,j*.85,ct),h.push(gt(st,()=>y))}}}}if(V){const O=C>0&&i.tiles[U*e+(C-1)]===1||C<e-1&&i.tiles[U*e+(C+1)]===1,F=i1(O);for(const K of F)K.translate(C+.5,0,U+.5),u.push(K)}}l.push(r1(n,R,d,f,g));const M={uTime:{value:0}},w=s1(M.uTime);if(l.length>0){const C=new Dt(_e(l,!1),w);C.receiveShadow=!0,t.add(C)}if(h.length>0){const C=new Dt(_e(h,!1),new Qt({vertexColors:!0,roughness:.9,side:rn}));C.castShadow=!0,C.receiveShadow=!0,t.add(C)}if(u.length>0){const C=new Dt(_e(u,!1),new Qt({vertexColors:!0,roughness:.82}));C.castShadow=!0,C.receiveShadow=!0,t.add(C)}return{group:t,bridgeTiles:a,riverColsAtNorth:c,riverCells:o,exitX:b,extX:R,update:C=>{M.uTime.value=C}}}const Cs=Math.PI*2,Wt=(i,t)=>i+Math.random()*(t-i);class a1{constructor(){Y(this,"dirX",.8);Y(this,"dirZ",.6);Y(this,"time",0)}update(t){this.time=t;const e=.55+.4*Math.sin(t*.05)+.15*Math.sin(t*.13);this.dirX=Math.cos(e),this.dirZ=Math.sin(e)}strengthAt(t,e){const n=this.time,s=t*this.dirX+e*this.dirZ,r=Math.max(0,Math.sin(s*.22-n*1.25));return .5+.25*Math.sin(n*.37+s*.05)+.65*r*r}}const ze=new a1;class bs{constructor(t,e,n,s,r=1){Y(this,"mesh");Y(this,"d");Y(this,"n",0);Y(this,"frame",0);this.cap=n,this.amp=s,this.slices=r,this.mesh=new si(t,e,Math.max(1,n)),this.mesh.instanceMatrix.setUsage(Bn),this.mesh.instanceColor=new Yi(new Float32Array(Math.max(1,n)*3),3),this.mesh.count=0,this.mesh.frustumCulled=!1,this.d=new Float32Array(Math.max(1,n)*6)}get count(){return this.n}add(t,e,n,s,r,o){if(this.n>=this.cap)return;const a=this.n*6;this.d[a]=t,this.d[a+1]=e,this.d[a+2]=n,this.d[a+3]=s,this.d[a+4]=r,this.d[a+5]=Math.random()*Cs;const c=this.mesh.instanceColor.array;c[this.n*3]=o.r,c[this.n*3+1]=o.g,c[this.n*3+2]=o.b,this.n++}finalize(){this.mesh.count=this.n;for(let t=0;t<this.n;t++)this.write(t);this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}update(){if(this.n===0)return;const t=this.slices,e=this.frame++%t;for(let n=e;n<this.n;n+=t)this.write(n);this.mesh.instanceMatrix.needsUpdate=!0}write(t){const e=t*6,n=this.d,s=n[e],r=n[e+1],o=n[e+2],a=n[e+3],c=n[e+4],l=n[e+5],h=ze.strengthAt(s,o)*this.amp*(.85+.3*Math.sin(ze.time*2.3+l)),u=ze.dirX*h*c,f=ze.dirZ*h*c,d=Math.cos(a)*c,g=Math.sin(a)*c,_=this.mesh.instanceMatrix.array,p=t*16;_[p]=d,_[p+1]=0,_[p+2]=-g,_[p+3]=0,_[p+4]=u,_[p+5]=c,_[p+6]=f,_[p+7]=0,_[p+8]=g,_[p+9]=0,_[p+10]=d,_[p+11]=0,_[p+12]=s,_[p+13]=r,_[p+14]=o,_[p+15]=1}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}function c1(){const i=new Ae(.04,.24,5);i.rotateX(Math.PI/2);const t=new k(16053751),e=new k(10133933),n=gt(i,(r,o)=>o>.01?e:t),s=new Ce;return s.setAttribute("position",new te([0,0,-.1,-.05,0,-.23,.05,0,-.23],3)),s.setAttribute("normal",new te([0,1,0,0,1,0,0,1,0],3)),s.setAttribute("color",new te([.9,.9,.92,.35,.37,.42,.35,.37,.42],3)),_e([n,s],!1)}function Nh(i){const t=[0,0,.07],e=[i*.17,0,.05],n=[i*.31,0,-.13],s=[0,0,-.09],r=[...t,...e,...n,...t,...n,...s],o=[.95,.96,.97,.7,.72,.76,.2,.22,.27,.95,.96,.97,.2,.22,.27,.92,.93,.95],a=new Ce;return a.setAttribute("position",new te(r,3)),a.setAttribute("normal",new te(new Array(18).fill(0).map((c,l)=>l%3===1?1:0),3)),a.setAttribute("color",new te(o,3)),a}class l1{constructor(t){Y(this,"meshes");Y(this,"bodies");Y(this,"wings");Y(this,"wingsL");Y(this,"flocks",[]);Y(this,"center");Y(this,"body",new ee);Y(this,"tmp",new ee);Y(this,"wingM",new ee);Y(this,"q",new Dn);Y(this,"e",new bn);Y(this,"p",new L);Y(this,"sc",new L);Y(this,"zero",new ee().makeScale(0,0,0));this.center=t.clone();const e=[{far:!1,n:5},{far:!1,n:6},{far:!0,n:9}];let n=0;for(const o of e)this.flocks.push({active:!1,delay:Wt(1,6),far:o.far,slot:n,n:o.n,size:1,alt:6,speed:5,dirX:1,dirZ:0,x:0,z:0,travelled:0,total:1,seed:Math.random()*100,offs:new Float32Array(o.n*3),phase:new Float32Array(o.n),hz:new Float32Array(o.n)}),n+=o.n;const s=n,r=new Qt({vertexColors:!0,side:rn,roughness:.85});this.bodies=new si(c1(),r,s),this.wings=new si(Nh(1),r,s),this.wingsL=new si(Nh(-1),r,s);for(const o of[this.bodies,this.wings,this.wingsL]){o.instanceMatrix.setUsage(Bn),o.count=s,o.frustumCulled=!1,o.castShadow=!1,o.receiveShadow=!1;for(let a=0;a<s;a++){o.setMatrixAt(a,this.zero);const c=.78+Math.random()*.22;o.setColorAt(a,new k(c,c,c))}}this.meshes=[this.bodies,this.wings,this.wingsL]}spawn(t){const e=t.far?120:62,n=Wt(0,Cs);t.dirX=Math.cos(n),t.dirZ=Math.sin(n);const s=Wt(-(t.far?25:9),t.far?25:9);t.x=this.center.x-t.dirX*e-t.dirZ*s,t.z=this.center.z-t.dirZ*e+t.dirX*s,t.travelled=0,t.total=e*2,t.speed=t.far?Wt(7,10):Wt(4.5,6.5),t.alt=t.far?Wt(14,22):Wt(5,8.5),t.size=t.far?2.3:1,t.active=!0;for(let r=0;r<t.n;r++){const o=Math.ceil(r/2),a=r===0?0:r%2?1:-1;t.offs[r*3]=o*.9*t.size+Wt(-.2,.2),t.offs[r*3+1]=a*o*.7*t.size+Wt(-.15,.15),t.offs[r*3+2]=Wt(-.25,.25)*t.size,t.phase[r]=Wt(0,Cs),t.hz[r]=t.far?Wt(5,7):Wt(7,10)}}update(t,e){for(const n of this.flocks){if(!n.active)if(n.delay-=e,n.delay<=0)this.spawn(n);else continue;if(n.x+=n.dirX*n.speed*e,n.z+=n.dirZ*n.speed*e,n.travelled+=n.speed*e,n.travelled>n.total){n.active=!1,n.delay=n.far?Wt(8,22):Wt(5,16);for(let c=0;c<n.n;c++)this.hide(n.slot+c);continue}const s=-n.dirZ,r=n.dirX,o=Math.atan2(n.dirX,n.dirZ),a=Math.sin(t*.35+n.seed)>.72?.12:1;for(let c=0;c<n.n;c++){const l=n.offs[c*3],h=n.offs[c*3+1],u=n.offs[c*3+2];n.phase[c]+=e*Cs*n.hz[c]*(.4+.6*a);const f=Math.sin(t*1.1+n.seed+c)*.18*n.size;this.p.set(n.x-n.dirX*l+s*h,n.alt+u+f+Math.sin(n.phase[c])*.03*n.size,n.z-n.dirZ*l+r*h);const d=Math.sin(t*.7+n.seed+c*1.3)*.14,g=Math.cos(t*.9+n.seed+c)*.05-Math.sin(n.phase[c])*.03;this.e.set(g,o+Math.sin(t*.4+c)*.04,d,"YXZ"),this.q.setFromEuler(this.e),this.sc.setScalar(n.size),this.body.compose(this.p,this.q,this.sc);const _=n.slot+c;this.bodies.setMatrixAt(_,this.body);const p=Math.sin(n.phase[c])*.75*(.35+.65*a);this.wingM.multiplyMatrices(this.body,this.tmp.makeRotationZ(p)),this.wings.setMatrixAt(_,this.wingM),this.wingM.multiplyMatrices(this.body,this.tmp.makeRotationZ(-p)),this.wingsL.setMatrixAt(_,this.wingM)}}for(const n of this.meshes)n.instanceMatrix.needsUpdate=!0}hide(t){for(const e of this.meshes)e.setMatrixAt(t,this.zero)}dispose(){for(const t of this.meshes)t.geometry.dispose(),t.dispose();this.bodies.material.dispose()}}const Fh=[1,.7,.2],Oh=[.6,.08,0];class h1{constructor(t){Y(this,"group",new ke);Y(this,"birds");Y(this,"fx",null);Y(this,"camps",[]);Y(this,"tower",null);Y(this,"ratio",1);Y(this,"lastTime",-1);this.birds=new l1(t);for(const e of this.birds.meshes)this.group.add(e)}attachFx(t){this.fx=t}addCampfire(t){this.camps.push({...t,acc:0,eacc:0})}setTower(t,e,n){this.tower={x:t,y:e,z:n,acc:0,eacc:0}}setShrineRatio(t){this.ratio=t}update(t){var s;const e=this.lastTime<0?0:Math.min(.1,Math.max(0,t-this.lastTime));this.lastTime=t,ze.update(t),this.birds.update(t,e);for(const r of this.camps){const o=.85+.15*Math.sin(t*11+r.x)+.08*Math.sin(t*23+r.z);if((s=r.flames[0])==null||s.scale.set(1,o,1),r.flames[1]&&r.flames[1].scale.set(1,2-o,1),r.light.intensity=1.3+.5*o,!this.fx||e<=0)continue;const a=ze.strengthAt(r.x,r.z);for(r.acc+=e*6;r.acc>=1;)r.acc-=1,this.fx.emitSmoke({x:r.x+Wt(-.04,.04),y:r.y+.35,z:r.z+Wt(-.04,.04),vx:ze.dirX*a*Wt(.5,.9),vy:Wt(.55,.85),vz:ze.dirZ*a*Wt(.5,.9),life:Wt(2.2,3.4),size:.22,size1:Wt(.8,1.2),c0:[.5,.5,.52],c1:[.3,.3,.33],drag:.35,gain:.55,fadeIn:.25,fadePow:1.1,rot:Wt(0,Cs),spin:Wt(-.4,.4)});for(r.eacc+=e*3;r.eacc>=1;)r.eacc-=1,this.fx.emitGlow({x:r.x+Wt(-.06,.06),y:r.y+.3,z:r.z+Wt(-.06,.06),vx:ze.dirX*a*.8+Wt(-.2,.2),vy:Wt(.9,1.5),vz:ze.dirZ*a*.8+Wt(-.2,.2),life:Wt(.8,1.5),size:.05,size1:.01,c0:Fh,c1:Oh,drag:.3,gravity:.2,fadePow:1})}const n=this.tower;if(n&&this.fx&&e>0){const r=this.ratio,o=ze.strengthAt(n.x,n.z),a=r>0;if(a)for(n.eacc+=e*(3+5*r);n.eacc>=1;)n.eacc-=1,this.fx.emitGlow({x:n.x+Wt(-.08,.08),y:n.y,z:n.z+Wt(-.08,.08),vx:ze.dirX*o*Wt(.6,1.1),vy:Wt(.7,1.4),vz:ze.dirZ*o*Wt(.6,1.1),life:Wt(1.5,2.6),size:.055,size1:.01,c0:Fh,c1:Oh,drag:.25,gravity:.15,fadePow:1});const c=a?2+(1-r)*9:9;for(n.acc+=e*c;n.acc>=1;){n.acc-=1;const l=a?.25+(1-r)*.6:.9,h=.55-l*.25;this.fx.emitSmoke({x:n.x+Wt(-.07,.07),y:n.y+.05,z:n.z+Wt(-.07,.07),vx:ze.dirX*o*Wt(.7,1.2),vy:Wt(.6,1),vz:ze.dirZ*o*Wt(.7,1.2),life:a?Wt(2.2,3.2):Wt(3,4.5),size:a?.14:.2,size1:a?Wt(.5,.8):Wt(1.1,1.7),c0:[h,h,h+.02],c1:[h*.55,h*.55,h*.6],drag:.3,gain:.3+l*.55,fadeIn:.3,fadePow:1.1,rot:Wt(0,Cs),spin:Wt(-.4,.4)})}}}dispose(){this.birds.dispose()}}const Aa=Math.PI*2,u1=Math.cos(Math.PI/8),_s=i=>Math.min(1,Math.max(0,i)),Bh=(i,t,e)=>i+(t-i)*e,vs=2.03,zh=2.5,d1=2.27,f1=2.64;function p1(i){return i<=1?Bh(.52,.44,(i-.2)/.8):Bh(.44,.34,(i-1)/.85)}const jr=i=>p1(i)*u1,m1=new k(8224906),kh=new k(11975362),g1=new k(5666890),Ii=new k(12896205),Hh=new k(8007463),_1=new k(10897722),v1=new k(5913378),Kr=new k(2829619),x1=new k(460811);function M1(){const i=new ke,t=new k,e=(()=>{let ct=4242;return()=>((ct=ct*16807%2147483647)-1)/2147483646})(),n=(ct,B,j,lt)=>{t.lerpColors(m1,kh,_s(B/lt)),t.multiplyScalar(.92+an(ct*4,B*4,j*4)*.16);const st=_s(1-B/.6)*.75+(an(ct*2,B*3,j*2)>.88?.3:0);return t.lerp(g1,_s(st)*.75),t},s=[],r=(ct,B,j,lt,st=1,ht)=>{const _t=new ge(ct,B,j,8,st);_t.rotateY(Math.PI/8),_t.translate(0,lt,0),s.push(gt(_t,ht?()=>ht:(X,J,tt)=>n(X,J,tt,2.1),.07))};r(.7,.72,.1,.05),r(.62,.64,.1,.15),r(.44,.52,.8,.6,8),r(.5,.5,.06,1,1,Ii),r(.34,.44,.85,1.425,8),r(.52,.36,.13,1.915,2,Ii),r(.55,.55,.05,2.005,1,Ii);for(let ct=0;ct<16;ct++){const B=ct/16*Aa,j=new Ht(.15,.17,.09);j.rotateY(B),j.translate(Math.sin(B)*.5,vs+.085,Math.cos(B)*.5),s.push(gt(j,(lt,st,ht)=>n(lt,st,ht,2.6),.08))}r(.24,.26,.1,vs+.05);const o=new ge(.21,.12,.1,10);o.translate(0,vs+.15,0),s.push(gt(o,()=>Kr));const a=new wn(.21,.02,5,10);a.rotateX(Math.PI/2),a.translate(0,vs+.2,0),s.push(gt(a,()=>Kr));for(let ct=0;ct<8;ct++){const B=ct/8*Aa+Math.PI/8,j=Math.sin(B)*.37,lt=Math.cos(B)*.37,st=new ge(.03,.036,.8,6);st.translate(j,2.43,lt),s.push(gt(st,(_t,X,J)=>n(_t,X,J,3),.06));const ht=new Ht(.09,.05,.09);ht.rotateY(B),ht.translate(j,vs+.025,lt),s.push(gt(ht,()=>Ii))}r(.42,.42,.06,2.84,1,Ii);const c=new Ae(.6,.5,8,2);c.rotateY(Math.PI/8),c.translate(0,3.12,0),s.push(gt(c,(ct,B)=>t.lerpColors(Hh,_1,_s((B-2.87)/.5)),.13)),r(.6,.62,.05,2.89,1,Hh);const l=new Ke(.05,0);l.translate(0,3.4,0),s.push(gt(l,()=>Kr));const h=new ge(.012,.014,.4,5);h.translate(0,3.58,0),s.push(gt(h,()=>Kr));{const ct=jr(.4),B=new Ht(.22,.36,.05);B.translate(0,.38,ct),s.push(gt(B,()=>x1));const j=new Ht(.19,.33,.02);j.translate(0,.37,ct-.012),s.push(gt(j,()=>v1,.1));for(const _t of[-1,1]){const X=new Ht(.05,.4,.075);X.translate(_t*.15,.4,ct+.01),s.push(gt(X,()=>Ii,.06))}const lt=new Ht(.36,.07,.08);lt.translate(0,.6,ct+.01),s.push(gt(lt,()=>Ii,.06));const st=new Ht(.07,.09,.09);st.translate(0,.65,ct+.012),s.push(gt(st,()=>kh));const ht=new Ht(.42,.05,.17);ht.translate(0,.225,.6),s.push(gt(ht,(_t,X,J)=>n(_t,X,J,2),.08))}const u=new k(4160060),f=new k(3107381);for(let ct=0;ct<7;ct++){const B=.28+e()*.75,j=-Math.PI/2+(e()-.5)*1.1,lt=jr(B)+.02,st=new Ke(.05+e()*.05,0);st.scale(1.2,1,.7),st.translate(Math.sin(j)*lt,B,Math.cos(j)*lt),s.push(gt(st,()=>e()<.5?u:f,.1))}for(let ct=0;ct<4;ct++){const B=e()*Aa,j=Fs(.35+e()*.3,e);j.translate(Math.sin(B)*(.82+e()*.12),.02,Math.cos(B)*(.82+e()*.12)),s.push(j)}const d=new Dt(_e(s,!1),new Qt({vertexColors:!0,roughness:.9,metalness:.02}));d.castShadow=!0,d.receiveShadow=!0,i.add(d);const g=new k(1,.6,.2),_=new Ie({color:g.clone()});{const ct=[],B=[[90,.85],[-90,.85],[45,1.3],[-45,1.3],[135,1.3],[-135,1.3],[180,.95]];for(const[j,lt]of B){const st=j*Math.PI/180,ht=new Ht(.06,.15,.03);ht.rotateY(st);const _t=jr(lt)+.012;ht.translate(Math.sin(st)*_t,lt,Math.cos(st)*_t),ct.push(ht);const X=new Ht(.075,.025,.035);X.rotateY(st),X.translate(Math.sin(st)*(_t+.001),lt+.085,Math.cos(st)*(_t+.001)),ct.push(X)}i.add(new Dt(_e(ct,!1),_))}const p=(ct,B)=>new Ie({color:ct,transparent:!0,opacity:B,blending:on,depthWrite:!1}),m=vs+.2,x=new Dt(new Ae(.1,.38,7),p(16743199,.85));x.position.y=m+.19;const y=new Dt(new Ae(.055,.25,6),p(16766814,.95));y.position.y=m+.125;const v=new Dt(new Zi(.16,12),p(16742943,.9));v.rotation.x=-Math.PI/2,v.position.y=m+.012,i.add(x,y,v);const A=new Dt(new Ve(.13,0),new Qt({color:16638023,emissive:16096779,emissiveIntensity:1.4,roughness:.25,metalness:.1}));A.scale.set(.85,1.4,.85),A.position.y=zh,A.castShadow=!1,i.add(A);const S=new ji(16754240,1.8,5.5,1.5);S.position.set(0,2.45,0),i.add(S);const b=new ke;b.position.set(0,3.7,0);const R=.4,M=new gn(R,.16,8,1);M.translate(R/2,0,0);const w=new Dt(M,new Qt({color:12131356,side:rn,roughness:.8}));b.add(w),i.add(b);const C=M.attributes.position,U=Float32Array.from({length:C.count},(ct,B)=>C.getX(B)),N=14,V=[[45,.35,0,.22,.012],[-45,.45,-.05,.26,.012],[0,.75,.12,.3,.013],[90,.55,0,.3,.013],[-90,.9,.06,.34,.013],[135,.5,-.05,.34,.013],[-135,.7,.05,.38,.014],[45,.95,.08,.4,.014],[0,1.15,-.1,.42,.014],[-45,1.2,0,.5,.017],[90,1.1,-.08,.55,.017],[45,1.4,.05,.6,.018],[-90,.3,0,.9,.021],[0,1,.1,.8,.022]],Z=new Ie({vertexColors:!0}),D=new Ie({vertexColors:!0}),O=9,F=(ct,B,j)=>{const lt=new k(.035,.04,.055),st=j?new k(1.7,.55,.12):new k(.09,.1,.13),ht=[],_t=(Rt,yt,St,Mt,zt,xt)=>{const P=Math.hypot(St-Rt,Mt-yt),E=Math.atan2(Mt-yt,St-Rt),W=new Ht(zt,P*1.06,xt?.016:.012);W.rotateZ(E-Math.PI/2),W.translate((Rt+St)/2,(yt+Mt)/2,xt?.003:0),ht.push(gt(W,()=>xt?st:lt))},X=[[0,0]];let J=0,tt=0,vt=Math.PI/2+(e()-.5)*.5;const I=6;for(let Rt=0;Rt<I;Rt++)vt=Math.min(Math.PI/2+.9,Math.max(Math.PI/2-.9,vt+(e()-.5)*1.1)),J+=Math.cos(vt)*(ct/I),tt+=Math.sin(vt)*(ct/I),X.push([J,tt]);for(let Rt=0;Rt<I;Rt++)_t(X[Rt][0],X[Rt][1],X[Rt+1][0],X[Rt+1][1],B,!1),_t(X[Rt][0],X[Rt][1],X[Rt+1][0],X[Rt+1][1],B*.42,!0);for(const Rt of[2,4]){const[yt,St]=X[Rt],Mt=e()<.5?-1:1,zt=Math.PI/2+Mt*(.7+e()*.5),xt=ct*.28;_t(yt,St,yt+Math.cos(zt)*xt,St+Math.sin(zt)*xt,B*.7,!1),_t(yt,St,yt+Math.cos(zt)*xt,St+Math.sin(zt)*xt,B*.3,!0)}for(let Rt=0;Rt<2;Rt++){const[yt,St]=X[1+Math.floor(e()*I)],Mt=new Ht(B*1.6,B*1.3,.014);Mt.rotateZ(e()*3),Mt.translate(yt+(e()-.5)*B*3,St,.001),ht.push(gt(Mt,()=>lt))}return _e(ht,!1)},K=[],it=new ee,ut=.11;return V.forEach(([ct,B,j,lt,st],ht)=>{const _t=ct*Math.PI/180,X=ht>=O,J=new Dt(F(lt,st,X),X?D:Z),tt=new L(Math.sin(_t),0,Math.cos(_t)),vt=new L(Math.cos(_t),0,-Math.sin(_t)),I=new L(0,1,0),Rt=tt.clone().multiplyScalar(Math.cos(ut)).addScaledVector(I,Math.sin(ut)),yt=I.clone().multiplyScalar(Math.cos(ut)).addScaledVector(tt,-Math.sin(ut));it.makeBasis(vt,yt,Rt),J.quaternion.setFromRotationMatrix(it),J.position.copy(tt).multiplyScalar(jr(B)+.008).addScaledVector(I,B).addScaledVector(vt,j),J.visible=!1,i.add(J),K.push(J)}),{group:i,crystal:A,light:S,flames:[x,y,v],cracks:K,crystalHomeY:zh,crystalBrokenY:d1,topY:f1,setState:(ct,B)=>{const j=1-_s(ct);for(let X=0;X<N;X++){const J=_s((j*N-X)/1.4);K[X].visible=j*N>X,K[X].scale.setScalar(Math.max(.06,J))}const lt=ct>0,st=.9+.1*Math.sin(B*9)+.05*Math.sin(B*21);_.color.copy(g).multiplyScalar(lt?(.35+.9*ct)*st:.02),D.color.setScalar(lt?(.35+.9*j)*st:.05),b.rotation.y=Math.atan2(-ze.dirZ,ze.dirX);const ht=ze.strengthAt(i.position.x,i.position.z),_t=.02+.04*ht;for(let X=0;X<C.count;X++){const J=U[X];C.setZ(X,Math.sin(J*12-B*(7+3*ht))*_t*(J/R))}C.needsUpdate=!0}}}const yd=12178406,y1=6002128,vo=new L(8,18,8),Vi=Math.PI*2;function Jr(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e,1442695041);return n=Math.imul(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967295}function w1(i,t,e=0){const n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),c=o*o*(3-2*o),l=Jr(n,s,e),h=Jr(n+1,s,e),u=Jr(n,s+1,e),f=Jr(n+1,s+1,e);return l+(h-l)*a+(u-l)*c+(l-h-u+f)*a*c}function ti(i,t,e=0,n=4){let s=.5,r=1,o=0,a=0;for(let c=0;c<n;c++)o+=w1(i*r,t*r,e+c*17)*s,a+=s,s*=.5,r*=2.03;return o/a}const be=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},S1=new k(4027456),b1=new k(5937736),E1=new k(8830812),T1=new k(10729570),A1=new k(4951893);function hl(i,t,e){const n=ti(i*.35,t*.35,1,3),s=ti(i*1.3+9,t*1.3,2,2),r=ti(i*.12,t*.12,3,2),o=ti(i*.7-5,t*.7+3,4,2);return e.copy(b1),e.lerp(S1,be(.38,.7,n)*.85),e.lerp(E1,be(.52,.8,s)*.55),e.lerp(T1,be(.6,.8,r)*.5),e.lerp(A1,be(.62,.82,o)*.4),e}function Gh(i,t){return ti(i*.04,t*.04,11,3)}function C1(i,t){const e=i.width,n=i.height,s=e/2,r=n/2;return(o,a)=>{const c=o<0?-o:o>e?o-e:0,l=a<0?-a:a>n?a-n:0,h=Math.hypot(c,l);let u=-.02+Math.min(h,.6)/.6*.02;const f=be(3,42,h),d=(ti(o*.045,a*.045,5,4)-.35)*2,g=Math.abs(ti(o*.03+50,a*.03,6,3)*2-1),_=1-be(68,92,Math.hypot(o-s,a-r));if(u+=f*f*(Math.max(0,d)*8+g*5)*_,u+=(ti(o*.5,a*.5,7,2)-.5)*.08*be(.5,3,h),a>n-.3){const p=Math.abs(o-t.extX(a)),m=be(n-.3,n+1.2,a),x=1-be(1.4,3+Math.max(u,0)*1.2,p);u+=(Qv-u)*x*m}return u}}function R1(i){const t=new ke;t.position.copy(i);const e=300,n=new Gn(e,32,20),s=n.attributes.position,r=new Float32Array(s.count*3),o=new k(yd),a=new k(y1),c=vo.clone().normalize(),l=new k,h=new L;for(let _=0;_<s.count;_++){h.set(s.getX(_),s.getY(_),s.getZ(_)).normalize();const p=Math.pow(Math.max(0,h.y),.55);l.copy(o).lerp(a,p);const m=Math.max(0,h.dot(c)),x=Math.pow(m,28)*.9+Math.pow(m,6)*.22;l.r+=x*1,l.g+=x*.88,l.b+=x*.62,r[_*3]=l.r,r[_*3+1]=l.g,r[_*3+2]=l.b}n.setAttribute("color",new Te(r,3));const u=new Dt(n,new Ie({vertexColors:!0,side:Ze,fog:!1,depthWrite:!1}));u.renderOrder=-10,u.frustumCulled=!1,t.add(u);const f=c.clone().multiplyScalar(e*.88),d=new Dt(new Zi(11,28),new Ie({color:16774870,fog:!1,depthWrite:!1}));d.position.copy(f),d.lookAt(0,0,0),d.renderOrder=-9,t.add(d);const g=new Dt(new Zi(34,28),new Ie({color:16770728,transparent:!0,opacity:.16,blending:on,fog:!1,depthWrite:!1}));return g.position.copy(f).multiplyScalar(.999),g.lookAt(0,0,0),g.renderOrder=-9,t.add(g),t}function P1(i){const t=(()=>{let c=31337;return()=>((c=c*16807%2147483647)-1)/2147483646})(),e=[],n=new k,s=new k(16777215),r=new k(11846876);for(let c=0;c<10;c++){const l=t()*Vi,h=(58+t()*50)*.67*.67,u=Math.cos(l)*h,f=Math.sin(l)*h,d=12+t()*11,g=5+Math.floor(t()*4),_=3+t()*3;for(let p=0;p<g;p++){const m=2.2+t()*2.6,x=new Ke(m,1);x.scale(1.5,.6,1),x.translate(u+(p-g/2)*_*.5+(t()-.5)*2,d+t()*1.2,f+(t()-.5)*_),e.push(gt(x,(y,v)=>n.copy(r).lerp(s,Math.min(1,Math.max(0,(v-(d-1))/3))),.04))}}const o=new Dt(_e(e,!1),new Qt({vertexColors:!0,roughness:1,flatShading:!0,emissive:8623277,emissiveIntensity:.45}));o.castShadow=!1,o.receiveShadow=!1;const a=new ke;return a.position.copy(i),a.add(o),a}const I1=new k(3104310),Vh=new k(7041664),L1=new k(15857145),D1=new k(8022602),U1=new k(11049072),N1=new k(9144954);function F1(i,t){const e=new ke,n=i.width,s=i.height,r=new L(n/2,0,s/2),o=C1(i,t),a=Vs(i),c=(g,_)=>{const p=g<0?-g:g>n?g-n:0,m=_<0?-_:_>s?_-s:0;return Math.hypot(p,m)},l=(()=>{let g=20260;return()=>((g=g*16807%2147483647)-1)/2147483646})();{const m=new Float32Array(43923),x=M=>Math.sign(M)*Math.pow(Math.abs(M),1.8)*(190/2);for(let M=0;M<=120;M++)for(let w=0;w<=120;w++){const C=r.x+x(w/120*2-1),U=r.z+x(M/120*2-1),N=(M*121+w)*3;m[N]=C,m[N+1]=o(C,U),m[N+2]=U}const y=[];for(let M=0;M<120;M++)for(let w=0;w<120;w++){const C=M*121+w,U=C+1,N=C+121,V=N+1;y.push(C,N,U,U,N,V)}const v=new Ce;v.setAttribute("position",new Te(m,3)),v.setIndex(y),v.computeVertexNormals();const A=v.attributes.normal,S=new Float32Array(121*121*3),b=new k;for(let M=0;M<121*121;M++){const w=m[M*3],C=m[M*3+1],U=m[M*3+2],N=c(w,U),V=be(6,40,N);hl(w,U,b),b.lerp(I1,be(.45,.62,Gh(w,U))*V*.8);const Z=1-A.getY(M);b.lerp(Vh,be(.16,.36,Z)*Math.max(V,.35)),b.lerp(Vh,be(7,12,C)),b.lerp(L1,be(15,20,C));for(const D of a){const O=Math.hypot(w-D.x,U-D.z);O<D.r&&b.lerp(N1,(1-be(D.r*.45,D.r,O))*.55)}C<-.04?b.lerp(D1,be(-.04,-.2,C)):U>s-.5&&C<.05&&b.lerp(U1,.35),S[M*3]=b.r,S[M*3+1]=b.g,S[M*3+2]=b.b}v.setAttribute("color",new Te(S,3));const R=new Dt(v,new Qt({vertexColors:!0,roughness:.95,metalness:0}));R.receiveShadow=!0,e.add(R)}const h=[];{const g=[];for(let m=0;m<38;m++){const x=m/38*Vi+(l()-.5)*.12,y=56+l()*34,v=r.x+Math.cos(x)*y,A=r.z+Math.sin(x)*y,S=Math.min(1,Math.max(0,.5-(Math.cos(x)+Math.sin(x))*.35)),b=8+l()*8,R=(14+l()*18)*(.5+.5*S),M=_o(b,R,9,l,R*.6,7);M.rotateY(l()*Vi),M.translate(v,o(v,A)-1.5,A),g.push(M),h.push({x:v,z:A,r:b})}const p=new Dt(_e(g,!1),new Qt({vertexColors:!0,roughness:.9}));e.add(p)}const u=[];{const g=b=>_e(b,!1),_=[g(Co(1,l)),g(Co(1.25,l)),g(ll(1,l,0)),g(Bo(1,l,0))],p=new Qt({vertexColors:!0,roughness:.88}),m=_.map(b=>new bs(b,p,400,.03,1)),x=new Set,y=1.5,v=500,A=new k;let S=0;for(let b=0;b<6e3&&S<v;b++){const R=-70+l()*(n+140),M=-70+l()*(s+140),w=c(R,M),C=R<0||M<0;if(w<(C?15:3.4)||Iv(a,R,M,1)||M>s-1&&Math.abs(R-t.extX(M))<4.2||h.some(dt=>Math.hypot(R-dt.x,M-dt.z)<dt.r*1.15))continue;const U=Gh(R,M),N=1-be(2.4,30,w)*.55;if(l()>be(.4,.62,U)*N)continue;const V=o(R,M);if(V<-.02||V>4.2||Math.max(Math.abs(o(R+1,M)-V),Math.abs(o(R-1,M)-V),Math.abs(o(R,M+1)-V),Math.abs(o(R,M-1)-V))>.45)continue;const D=Math.floor(R/y)*100003+Math.floor(M/y);if(x.has(D))continue;x.add(D);const O=be(1.5,4.2,V),F=l(),K=O>.55?F<.8?1:0:F<.38?0:F<.5?1:F<.82?2:3,it=.85+l()*.7+be(10,60,w)*.4,ut=.88+l()*.22;A.setRGB(ut,ut*(.97+l()*.06),ut),m[K].add(R,V-.04,M,l()*Vi,it,A),S++}for(const b of m)b.finalize(),b.mesh.castShadow=!1,b.mesh.receiveShadow=!1,e.add(b.mesh),u.push(b)}{const g=[],_=new k(7371402),p=new k(5666890),m=new k(8034876);for(let x=s+1.2;x<s+26;x+=.9+l()*.6)for(const y of[-1,1]){const v=.5+.8*be(s,s+8,x),A=t.extX(x)+y*(v+.15+l()*.7),S=o(A,x);if(l()<.6){const b=new Ke(.1+l()*.14,0);b.scale(1.2,.7,1.1),b.rotateY(l()*Vi),b.translate(A,Math.max(S,Cc-.03)+.03,x),g.push(gt(b,()=>l()>.4?_:p,.1))}else for(let b=0;b<4;b++){const R=.3+l()*.25,M=new Ae(.014,R,4);M.translate(A+(l()-.5)*.1,Math.max(S,Cc)+R/2-.02,x+(l()-.5)*.1),g.push(gt(M,()=>m))}}if(g.length){const x=new Dt(_e(g,!1),new Qt({vertexColors:!0,roughness:.9,side:rn}));x.castShadow=!1,e.add(x)}}const f=R1(r),d=P1(r);return e.add(f,d),{group:e,heightAt:o,update:(g,_)=>{d.rotation.y=g*.006;for(const p of u)p.update()}}}function O1(){const i=[],t=[],e=[],s=(o,a,c,l)=>{i.push(o,a,c),t.push(0,1,0),e.push(l,l,l)};for(let o=0;o<5;o++){const a=o/5*Vi+o*.7,c=Math.cos(a),l=Math.sin(a),h=.015+o%2*.012,u=Math.cos(a*2.1)*h,f=Math.sin(a*2.1)*h,d=.1+o%3*.04,g=.02,_=.035,p=(S,b,R)=>{const M=b*b*_*6;s(u+S*c+M*l,b,f-S*l+M*c,R)},m=[-g,0,.5],x=[g,0,.5],y=[-g*.6,d*.55,.8],v=[g*.6,d*.55,.8],A=[0,d,1];for(const S of[[m,x,y],[x,v,y],[y,v,A]])for(const b of S)p(b[0],b[1],b[2])}const r=new Ce;return r.setAttribute("position",new te(i,3)),r.setAttribute("normal",new te(t,3)),r.setAttribute("color",new te(e,3)),r}function B1(i,t,e){const n=new ke,s=Vs(i),r=i.width,o=i.height,a=(()=>{let v=7777;return()=>((v=v*16807%2147483647)-1)/2147483646})(),c=(v,A)=>A>o-1.2&&Math.abs(v-e.extX(A))<2.2,l=[];for(let v=0;v<o;v++)for(let A=0;A<r;A++){const S=i.tiles[v*r+A];if(S===0){const b=6+Math.floor(a()*4);for(let R=0;R<b;R++)l.push([A+.08+a()*.84,v+.08+a()*.84])}else if(S===1){const b=[[-1,0,.02,.5],[1,0,.98,.5],[0,-1,.5,.02],[0,1,.5,.98]];for(const[R,M,w,C]of b){const U=A+R,N=v+M;if(!(U<0||N<0||U>=r||N>=o)&&i.tiles[N*r+U]===0)for(let V=0;V<2;V++)l.push([A+w+(R===0?(a()-.5)*.8:0),v+C+(M===0?(a()-.5)*.8:0)])}}}for(let v=0;v<2600;v++){const A=-9+a()*(r+18),S=-9+a()*(o+18);if(A>=0&&A<=r&&S>=0&&S<=o)continue;const b=A<0?-A:A>r?A-r:0,R=S<0?-S:S>o?S-o:0,M=Math.hypot(b,R);(A<0||S<0)&&M<6.5||c(A,S)||s.some(w=>Math.hypot(A-w.x,S-w.z)<w.r*.6)||a()>1-M/12&&l.push([A,S])}const u=Math.min(4200,l.length),f=new bs(O1(),new Qt({vertexColors:!0,roughness:1,side:rn}),Math.max(1,u),.3,3),d=new k;for(let v=0;v<u;v++){const[A,S]=l[v];hl(A,S,d).multiplyScalar(1.1+a()*.35),f.add(A,t(A,S)-.005,S,a()*Vi,.8+a()*.7,d)}f.finalize(),f.mesh.castShadow=!1,f.mesh.receiveShadow=!0,n.add(f.mesh);const g=[16315626,16767050,15757466,10976230,16751164].map(v=>new k(v)),_=new k(5212732),p=[],m=(v,A)=>{const S=g[Math.floor(a()*g.length)],b=3+Math.floor(a()*4);for(let R=0;R<b;R++){const M=v+(a()-.5)*.5,w=A+(a()-.5)*.5,C=t(M,w),U=.06+a()*.05,N=new Ht(.008,U,.008);N.translate(M,C+U/2,w),p.push(gt(N,()=>_));const V=new Ke(.026+a()*.01,0);V.scale(1,.55,1),V.translate(M,C+U+.008,w),p.push(gt(V,()=>S,.08))}};let x=0;for(let v=0;v<400&&x<42;v++){const A=Math.floor(a()*r),S=Math.floor(a()*o);i.tiles[S*r+A]===0&&(m(A+.15+a()*.7,S+.15+a()*.7),x++)}let y=0;for(let v=0;v<400&&y<30;v++){const A=a()<.5,S=A?r+.8+a()*8:a()*r,b=A?a()*(o+8):o+.8+a()*8;c(S,b)||(m(S,b),y++)}if(p.length){const v=new Dt(_e(p,!1),new Qt({vertexColors:!0,roughness:.8}));v.castShadow=!1,n.add(v)}return{group:n,update:()=>f.update()}}function Wh(i,t,e=42){const n=Math.sin(i*12.9898+t*78.233+e)*43758.5453;return n-Math.floor(n)}const Xh=(i,t,e)=>{const n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)},z1=new k(10126424),k1=new k(4155963);function H1(i,t,e){const n=i.width,s=i.height,r=4,o=new gn(n,s,n*r,s*r),a=o.attributes.position,c=new Float32Array(a.count*3),l=new k,h=(_,p)=>{if(_<0||p<0||_>=n||p>=s)return!1;const m=p*n+_;return i.tiles[m]===1&&!e.has(m)},u=(_,p)=>_>=0&&p>=0&&_<n&&p<s&&t.riverCells.has(p*n+_),f=(_,p,m,x)=>{const y=Math.max(m-_,0,_-(m+1)),v=Math.max(x-p,0,p-(x+1));return Math.hypot(y,v)};for(let _=0;_<a.count;_++){const p=a.getX(_)+n/2,m=s/2-a.getY(_),x=Math.min(n-1,Math.max(0,Math.floor(p))),y=Math.min(s-1,Math.max(0,Math.floor(m)));hl(p,m,l),l.multiplyScalar(x+y&1?.97:1.03);let v=9,A=9;for(let b=-1;b<=1;b++)for(let R=-1;R<=1;R++){const M=x+R,w=y+b;h(M,w)&&(v=Math.min(v,f(p,m,M,w))),u(M,w)&&(A=Math.min(A,f(p,m,M,w)))}const S=ti(p*3,m*3,21,2);l.lerp(z1,(1-Xh(0,.5,v-(S-.5)*.3))*.5),l.lerp(k1,(1-Xh(0,.55,A))*.45),c[_*3]=l.r,c[_*3+1]=l.g,c[_*3+2]=l.b}o.setAttribute("color",new Te(c,3));const d=new Qt({color:16777215,vertexColors:!0,roughness:.88,metalness:.02,roughnessMap:Ao(256,35,6),bumpMap:Ao(256,35,6),bumpScale:.015}),g=new Dt(o,d);return g.rotation.x=-Math.PI/2,g.position.set(n/2,.005,s/2),g.receiveShadow=!0,g}function G1(i,t,e){const n=i.width,s=i.height,r=(()=>{let u=4711;return()=>((u=u*16807%2147483647)-1)/2147483646})(),o=[9078137,10196100,7828588,11050890,7303288].map(u=>new k(u)),a=new k(5929546),c=[],l=(u,f,d,g,_)=>{const p=new Ke(g,0);p.scale(1.25,.6,1.1),p.rotateY(r()*Math.PI*2),p.translate(u,f,d);const m=_?a:o[Math.floor(r()*o.length)];c.push(gt(p,()=>m,.1))};for(let u=0;u<s;u++)for(let f=0;f<n;f++){const d=u*n+f;if(i.tiles[d]!==1||t.has(d))continue;for(let _=0;_<5;_++)l(f+.1+r()*.8,.048,u+.1+r()*.8,.025+r()*.03,!1);const g=[[-1,0],[1,0],[0,-1],[0,1]];for(const[_,p]of g){const m=f+_,x=u+p;if(m<0||x<0||m>=n||x>=s)continue;const y=x*n+m;if(!(i.tiles[y]===1||e.has(y)))for(let v=0;v<3;v++){const A=-.38+r()*.76,S=.5+(r()-.5)*.05,b=f+.5+(_!==0?_*S:A),R=u+.5+(p!==0?p*S:A);l(b,.04,R,.05+r()*.05,r()<.2)}}}if(!c.length)return null;const h=new Dt(_e(c,!1),new Qt({vertexColors:!0,roughness:.92}));return h.castShadow=!0,h.receiveShadow=!0,h}function V1(i,t){const e=i.width,n=i.height,s=[],r=new k(8017462),o=new k(6965806),a=new Set,c=(()=>{let g=91;return()=>((g=g*16807%2147483647)-1)/2147483646})(),l=(g,_)=>{const p=_*e+g;return i.tiles[p]===1||t.riverCells.has(p)},h=(g,_)=>{const p=`${g.toFixed(2)},${_.toFixed(2)}`;if(a.has(p))return;a.add(p);const m=new Ht(.06,.3+c()*.04,.06);m.rotateY(c()*.6),m.translate(g,.15,_),s.push(gt(m,()=>c()<.5?r:o,.08))},u=(g,_,p,m)=>{const x=Math.hypot(p-g,m-_),y=Math.abs(p-g)>Math.abs(m-_);for(const v of[.12,.24]){const A=y?new Ht(x,.028,.03):new Ht(.03,.028,x);A.translate((g+p)/2,v,(_+m)/2),s.push(gt(A,()=>o,.08))}},f=.07;for(let g=0;g<e*2;g++){const _=g*.5,p=_+.5;l(Math.min(e-1,Math.floor(_+.25)),n-1)||(h(_,n+f),h(p,n+f),u(_,n+f,p,n+f))}for(let g=0;g<n*2;g++){const _=g*.5,p=_+.5;l(e-1,Math.min(n-1,Math.floor(_+.25)))||(h(e+f,_),h(e+f,p),u(e+f,_,e+f,p))}if(!s.length)return null;const d=new Dt(_e(s,!1),new Qt({vertexColors:!0,roughness:.9}));return d.castShadow=!0,d.receiveShadow=!0,d}function W1(i,t,e=Math.PI*.72){const s=Vs(t).filter(f=>f.x>t.width);if(s.length===0)return;const r=s.reduce((f,d)=>d.z>f.z?d:f),o=Math.cos(e),a=Math.sin(e),c=r.r+2.2,l=(f,d)=>{const g=f-r.x,_=d-r.z;return[r.x+g*o+_*a,r.z-g*a+_*o]},h=new Set(i.runes);for(const f of i.campfires){for(const d of f.flames)h.add(d);h.add(f.light)}i.group.updateMatrixWorld(!0);const u=new L;i.group.traverse(f=>{if(h.has(f)||!(f instanceof Dt)||!f.geometry)return;if(f.getWorldPosition(u),u.lengthSq()>.5){if(Math.hypot(u.x-r.x,u.z-r.z)<=c){const[m,x]=l(f.position.x,f.position.z);f.position.set(m,f.position.y,x),f.rotation.y+=e}return}const d=f.geometry.clone(),g=d.attributes.position,_=d.attributes.normal;if(!g)return;let p=!1;for(let m=0;m+2<g.count;m+=3){const x=(g.getX(m)+g.getX(m+1)+g.getX(m+2))/3,y=(g.getZ(m)+g.getZ(m+1)+g.getZ(m+2))/3;if(!(Math.hypot(x-r.x,y-r.z)>c)){p=!0;for(let v=0;v<3;v++){const A=m+v,[S,b]=l(g.getX(A),g.getZ(A));if(g.setX(A,S),g.setZ(A,b),_){const R=_.getX(A),M=_.getZ(A);_.setX(A,R*o+M*a),_.setZ(A,-R*a+M*o)}}}}p&&(g.needsUpdate=!0,_&&(_.needsUpdate=!0),d.computeBoundingSphere(),f.geometry=d)})}function X1(i,t,e){const n=new ke,s=i.width,r=i.height,o=(()=>{let D=5150;return()=>((D=D*16807%2147483647)-1)/2147483646})(),c=Vs(i).filter(D=>D.x>s).reduce((D,O)=>!D||O.z>D.z?O:D,null),l=e.extX(r+2.2),h=new L(l+1.5,0,r+2.1),u=new L((l+s)*.52,0,r+3.35),f=new L(s+1.55,0,r+1.55),d=c?new L(c.x-1.35,0,c.z+1.35):new L(s+2.2,0,r*.62),g=new cv([h,u,f,d]),_=[],p=[9143931,10196359,7763310,10722443].map(D=>new k(D)),m=new k(5667400),x=new k(6045222),y=new k(5791339),v=26;for(let D=0;D<=v;D++){const O=D/v,F=g.getPoint(O),K=g.getTangent(O),it=-K.z,ut=K.x,dt=(o()-.5)*.42,ct=F.x+it*dt,B=F.z+ut*dt,j=t(ct,B),lt=new Ke(.24+o()*.09,0);lt.scale(1.35,.24,1.05),lt.rotateY(Math.atan2(K.x,K.z)+(o()-.5)*.45),lt.translate(ct,j+.025,B);const st=p[Math.floor(o()*p.length)];if(_.push(gt(lt,(ht,_t)=>_t<j+.028&&o()<.35?m:st,.09)),o()<.65){const ht=o()<.5?-1:1,_t=F.x+it*ht*(.42+o()*.25),X=F.z+ut*ht*(.42+o()*.25),J=t(_t,X),tt=new Ke(.06+o()*.05,0);tt.scale(1.2,.6,1.1),tt.translate(_t,J+.03,X),_.push(gt(tt,()=>o()<.3?m:p[2],.1))}}{const D=h.x-.35,O=h.z-.45,F=t(D,O),K=new Ht(.08,.72,.08);K.translate(D,F+.36,O),_.push(gt(K,()=>x,.08));const it=new Ht(.28,.06,.06);it.translate(D+.11,F+.68,O),_.push(gt(it,()=>x,.08));const ut=new Ae(.11,.1,4);ut.translate(D+.21,F+.61,O),_.push(gt(ut,()=>y,.08));const dt=new Dt(new Ve(.065,0),new Qt({color:16765565,emissive:16747556,emissiveIntensity:1.9,roughness:.2}));dt.position.set(D+.21,F+.51,O),n.add(dt);const ct=new ji(16750899,1.3,4.5,1.6);ct.position.set(D+.21,F+.55,O),n.add(ct)}const A=u.x+.35,S=u.z-.45,b=t(A,S),R=new ge(.72,.84,.11,8);R.translate(A,b+.055,S),_.push(gt(R,(D,O)=>O<b+.07?m:p[0],.12));const M=new ge(.42,.52,.14,8);M.translate(A,b+.17,S),_.push(gt(M,()=>p[1],.1));const w=new Qt({color:8246268,emissive:959977,emissiveIntensity:2.1,roughness:.2});for(let D=0;D<4;D++){const O=D/4*Math.PI*2+.45,F=1.05+D%2*.12,K=A+Math.cos(O)*F,it=S+Math.sin(O)*F,ut=t(K,it),dt=.52+D%2*.18,ct=new ge(.08,.13,dt,5);ct.rotateZ((o()-.5)*.18),ct.rotateX((o()-.5)*.18),ct.rotateY(O),ct.translate(K,ut+dt*.48,it),_.push(gt(ct,(j,lt)=>lt<ut+.14?m:y,.12));const B=new Dt(new Ve(.055,0),w);B.scale.set(.8,1.6,.8),B.position.set(K-Math.cos(O)*.09,ut+dt*.58,it-Math.sin(O)*.09),n.add(B)}const C=new Dt(new Ve(.17,0),new Qt({color:12248829,emissive:3718648,emissiveIntensity:2.2,roughness:.15,metalness:.1}));C.scale.set(.85,1.55,.85),C.position.set(A,b+.62,S),n.add(C);const U=new ji(3718648,1.6,5.2,1.5);U.position.set(A,b+.68,S),n.add(U);const N=new Qt({vertexColors:!0,roughness:.88}),V=[[-1.45,.55,"rock"],[1.35,-.65,"bush"],[-.95,-1.25,"bush"],[1.65,.85,"birch"]];for(const[D,O,F]of V){const K=A+D,it=S+O,ut=t(K,it);if(F==="rock"){const dt=Fs(.75,o);dt.translate(K,ut+.06,it),_.push(dt)}else if(F==="bush")for(const dt of Md(1.05,o))dt.translate(K,ut,it),_.push(dt);else for(const dt of Bo(.95,o,1))dt.translate(K,ut,it),_.push(dt)}const Z=new Dt(_e(_,!1),N);return Z.castShadow=!0,Z.receiveShadow=!0,n.add(Z),{group:n,crystal:C}}function Y1(i,t=new k(4947271),e=new k(14073492)){const n=new ke,s=i.width,r=i.height,o=o1(i),a=F1(i,o);n.add(a.group);const c=H1(i,o,o.bridgeTiles);n.add(c);const l=[];for(let D=0;D<=s;D++)l.push(D,.012,0,D,.012,r);for(let D=0;D<=r;D++)l.push(0,.012,D,s,.012,D);const h=new Ce;h.setAttribute("position",new te(l,3)),n.add(new ov(h,new md({color:14482663,transparent:!0,opacity:.1}))),n.add(o.group);const u=[];for(let D=0;D<r;D++)for(let O=0;O<s;O++){const F=D*s+O;i.tiles[F]===1&&!o.bridgeTiles.has(F)&&u.push([O+.5,D+.5])}const f=new Ht(.97,.05,.97),d=new Qt({color:16777215,roughness:.92,bumpMap:Ao(128,28,3),bumpScale:.02}),g=new si(f,d,Math.max(1,u.length));g.receiveShadow=!0;const _=new Ne,p=new k;u.forEach(([D,O],F)=>{_.position.set(D,.022,O),_.rotation.set(0,(Wh(D,O,5)-.5)*.04,0),_.updateMatrix(),g.setMatrixAt(F,_.matrix);const K=.88+Wh(D,O,11)*.22;p.copy(e).multiplyScalar(K),g.setColorAt(F,p)}),g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0),n.add(g);const m=G1(i,o.bridgeTiles,o.riverCells);m&&n.add(m);const x=i.waypoints[0],y=i.waypoints[1]??x;n.add(Jv(i,o.riverColsAtNorth));const v=i.waypoints[i.waypoints.length-1],A=v%s+.5,S=Math.floor(v/s)+.5,b=M1();b.group.position.set(A,0,S);{const D=v%s,O=Math.floor(v/s);let F=Math.PI/2;for(const[K,it]of[[1,0],[0,1],[0,-1],[-1,0]]){const ut=D+K,dt=O+it;if(!(ut<0||dt<0||ut>=s||dt>=r)&&i.tiles[dt*s+ut]===1){F=Math.atan2(K,it);break}}b.group.rotation.y=F}n.add(b.group);const R=[];{const D=[],O=(()=>{let ht=99;return()=>((ht=ht*16807%2147483647)-1)/2147483646})(),F=ht=>_e(ht,!1),K=new Qt({vertexColors:!0,roughness:.85}),it=new bs(F(Co(1,O)),K,24,.03,1),ut=new bs(F(ll(1,O,1)),K,24,.03,1),dt=new bs(F(Bo(1,O,1)),K,24,.035,1),ct=new bs(F(Md(1,O)),K,24,.06,1),B=new k(1,1,1);let j=0,lt=0,st=0;for(let ht=1;ht<r-1;ht++)for(let _t=1;_t<s-1;_t++){const X=ht*s+_t;if(i.tiles[X]!==0||X===x||X===y||X===v)continue;const J=O(),tt=_t+.5+(O()-.5)*.2,vt=ht+.5+(O()-.5)*.2;if(J<.09&&j<10){i.tiles[X]=2;const I=.65+O()*.65,Rt=Fs(I,O);Rt.translate(tt,.1*I,vt),D.push(Rt);for(let yt=0;yt<2;yt++){const St=Fs(.25+O()*.2,O);St.translate(tt+(O()-.5)*.5,.02,vt+(O()-.5)*.5),D.push(St)}j++}else if(J>=.09&&J<.22&&lt<16){i.tiles[X]=2;const I=O(),Rt=.8+O()*.4;(I<.5?it:I<.8?ut:dt).add(tt,0,vt,O()*Math.PI*2,Rt,B),lt++}else J>=.22&&J<.31&&st<10&&(i.tiles[X]=2,ct.add(tt,0,vt,O()*Math.PI*2,.9+O()*.5,B),st++)}if(D.length>0){const ht=new Dt(_e(D,!1),new Qt({vertexColors:!0,roughness:.92}));ht.castShadow=!0,ht.receiveShadow=!0,n.add(ht)}for(const ht of[it,ut,dt,ct])ht.finalize(),ht.mesh.castShadow=!0,ht.mesh.receiveShadow=!0,n.add(ht.mesh),R.push(ht)}const M=Wv(i,a.heightAt);W1(M,i,Math.PI*.72),n.add(M.group);const w=X1(i,a.heightAt,o);n.add(w.group);const C=w.crystal.position.y,U=V1(i,o);U&&n.add(U);const N=B1(i,a.heightAt,o);n.add(N.group);const V=new h1(new L(s/2,0,r/2));n.add(V.group);for(const D of M.campfires)V.addCampfire(D);V.setTower(A,b.topY,S);let Z=1;return{root:n,floor:c,path:g,base:b.crystal,shrine:{group:b.group,crystal:b.crystal,light:b.light,flames:b.flames,cracks:b.cracks,crystalHomeY:b.crystalHomeY,crystalBrokenY:b.crystalBrokenY,topY:b.topY},setShrineState:D=>{Z=D,V.setShrineRatio(D)},attachFx:D=>V.attachFx(D),update:(D,O=24)=>{V.update(D),o.update(D),a.update(D),N.update();for(const F of R)F.update();for(const F of M.runes)F.rotation.y=D*1.2;w.crystal.rotation.y=D*1.35,w.crystal.position.y=C+Math.sin(D*2.4)*.05,b.setState(Z,D)}}}function q1(i=8,t=6){const e=new ke;e.add(new hv(13625087,6126154,.85));const n=new fv(16773590,1.8);n.position.set(i+vo.x,vo.y,t+vo.z),n.target.position.set(i,0,t),n.castShadow=!0,n.shadow.mapSize.set(2048,2048);const s=15;return n.shadow.camera.left=-s,n.shadow.camera.right=s,n.shadow.camera.top=s,n.shadow.camera.bottom=-s,n.shadow.camera.near=1,n.shadow.camera.far=60,n.shadow.bias=-4e-4,n.shadow.normalBias=.02,e.add(n),e.add(n.target),e}function $1(i){return new nl(i,.016)}class Z1{constructor(t){Y(this,"camera",new un(40,1,.1,600));Y(this,"target",new L(8,0,6));Y(this,"distance",24);Y(this,"pitch",.7);Y(this,"yaw",Math.PI/4);Y(this,"last",{x:0,y:0});Y(this,"pointers",new Map);Y(this,"lastPinch",0);Y(this,"onTap");Y(this,"onHover");Y(this,"onPointerDown",t=>{this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),this.last={x:t.clientX,y:t.clientY}});Y(this,"onPointerMove",t=>{var s;if((s=this.onHover)==null||s.call(this,t),!this.pointers.has(t.pointerId)||this.pointers.size!==1)return;const e=t.clientX-this.last.x,n=t.clientY-this.last.y;this.pan(e,n),this.last={x:t.clientX,y:t.clientY}});Y(this,"onPointerUp",t=>{var n;const e=this.pointers.get(t.pointerId);if(this.pointers.delete(t.pointerId),e&&Math.hypot(t.clientX-e.x,t.clientY-e.y)<8&&this.pointers.size===0&&((n=this.onTap)==null||n.call(this,t)),this.pointers.size===1){const s=this.pointers.values().next().value;this.last={x:s.x,y:s.y}}});Y(this,"onWheel",t=>{t.preventDefault(),this.distance=Math.max(8,Math.min(55,this.distance*(1+t.deltaY*.001))),this.update()});Y(this,"onTouchStart",t=>{if(t.preventDefault(),t.touches.length===2){const[e,n]=[t.touches[0],t.touches[1]];this.lastPinch=Math.hypot(e.clientX-n.clientX,e.clientY-n.clientY),this.last={x:(e.clientX+n.clientX)/2,y:(e.clientY+n.clientY)/2}}});Y(this,"onTouchMove",t=>{if(t.preventDefault(),t.touches.length===2){const[e,n]=[t.touches[0],t.touches[1]],s=Math.hypot(e.clientX-n.clientX,e.clientY-n.clientY),r={x:(e.clientX+n.clientX)/2,y:(e.clientY+n.clientY)/2};this.lastPinch>0&&s>0&&(this.distance=Math.max(8,Math.min(55,this.distance*(this.lastPinch/s))),this.update()),this.lastPinch=s,this.pan(r.x-this.last.x,r.y-this.last.y),this.last=r}});Y(this,"onTouchEnd",t=>{t.touches.length<2&&(this.lastPinch=0)});this.domElement=t,this.update(),this.bind()}focus(t,e){this.target.set(t,0,e),this.update()}bind(){this.domElement.addEventListener("pointerdown",this.onPointerDown),this.domElement.addEventListener("pointermove",this.onPointerMove),window.addEventListener("pointerup",this.onPointerUp),window.addEventListener("pointercancel",this.onPointerUp),this.domElement.addEventListener("wheel",this.onWheel,{passive:!1}),this.domElement.addEventListener("touchstart",this.onTouchStart,{passive:!1}),this.domElement.addEventListener("touchmove",this.onTouchMove,{passive:!1}),this.domElement.addEventListener("touchend",this.onTouchEnd)}pan(t,e){const n=this.distance*.0016,s=new L(Math.cos(this.yaw),0,Math.sin(this.yaw)).normalize(),r=new L(-s.z,0,s.x);this.target.addScaledVector(r,-t*n),this.target.addScaledVector(s,e*n),this.update()}resize(t,e){t<=0||e<=0||(this.camera.aspect=t/e,this.camera.updateProjectionMatrix())}update(){const t=Math.cos(this.pitch);this.camera.position.set(this.target.x+Math.cos(this.yaw)*t*this.distance,Math.sin(this.pitch)*this.distance,this.target.z+Math.sin(this.yaw)*t*this.distance),this.camera.lookAt(this.target)}pickGrid(t,e){const n=this.domElement.getBoundingClientRect();if(n.width<=0||n.height<=0)return null;const s=(t-n.left)/n.width*2-1,r=-((e-n.top)/n.height)*2+1,o=new L(s,r,.5).unproject(this.camera).sub(this.camera.position).normalize();if(Math.abs(o.y)<1e-4)return null;const a=-this.camera.position.y/o.y;return a<0?null:{x:this.camera.position.x+o.x*a,y:this.camera.position.z+o.z*a}}}const he=Math.PI*2,ft=(i,t)=>i+Math.random()*(t-i),Qr=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],j1=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],Yh=[1,1,1],to=[1,.95,.75],K1=[1,.78,.32],J1=[.75,.14,.02],qh=[1,.7,.2],$h=[.6,.08,0],Ca=[1,.9,.55],Zh=[.9,.3,.05],er=[.8,.97,1],xs=[.15,.45,.95],Q1=[.35,.65,.85],jh=[.8,.68,.5],tx=[.55,.55,.6],ex=[.3,.3,.34],nx=[.75,.75,.78];function wd(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Ro=i=>{const t=Math.round(Math.min(1,Math.max(0,i))*255);return`rgb(${t},${t},${t})`};function xr(i,t,e){const n=document.createElement("canvas");n.width=n.height=i;const s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,i,i),e(s,i);const r=new il(n);return r.colorSpace=Jn,r.anisotropy=t,r.needsUpdate=!0,r}function Mi(i,t,e,n,s){const r=i.createRadialGradient(t,e,0,t,e,n);for(const[o,a]of s)r.addColorStop(o,Ro(a));i.fillStyle=r,i.fillRect(t-n,e-n,n*2,n*2)}const tn={};function Sd(){return tn.glow??(tn.glow=xr(128,1,(i,t)=>Mi(i,t/2,t/2,t/2,[[0,1],[.12,.8],[.3,.38],[.55,.12],[.8,.03],[1,0]])))}function ix(){return tn.ring??(tn.ring=xr(256,4,(i,t)=>Mi(i,t/2,t/2,t/2,[[0,.12],[.45,.04],[.68,.3],[.84,.92],[.89,1],[.94,.4],[1,0]])))}function sx(){return tn.frost??(tn.frost=xr(256,4,(i,t)=>{Mi(i,t/2,t/2,t/2,[[0,.5],[.4,.15],[1,0]]),i.save(),i.translate(t/2,t/2),i.globalCompositeOperation="lighter",i.lineCap="round",i.shadowColor="#fff",i.shadowBlur=t*.03;const e=t*.44;for(let n=0;n<6;n++){i.save(),i.rotate(n*Math.PI/3),i.strokeStyle=Ro(.95),i.lineWidth=t*.014,i.beginPath(),i.moveTo(0,0),i.lineTo(0,-e),i.stroke();for(const[s,r]of[[.38,.26],[.62,.18],[.8,.1]]){const o=-e*s;i.lineWidth=t*.009,i.beginPath(),i.moveTo(0,o),i.lineTo(r*e*.75,o-r*e*.55),i.moveTo(0,o),i.lineTo(-r*e*.75,o-r*e*.55),i.stroke()}i.restore()}i.strokeStyle=Ro(.4),i.lineWidth=t*.008,i.beginPath(),i.arc(0,0,e*.96,0,he),i.stroke(),i.restore()}))}function rx(){return tn.puff??(tn.puff=xr(128,1,(i,t)=>{const e=wd(7);i.globalCompositeOperation="lighter";for(let n=0;n<16;n++){const s=e()*he,r=e()*.2*t,o=(.14+e()*.12)*t;Mi(i,t/2+Math.cos(s)*r,t/2+Math.sin(s)*r,o,[[0,.28],[.5,.14],[1,0]])}i.globalCompositeOperation="multiply",Mi(i,t/2,t/2,t/2,[[0,1],[.7,.85],[1,0]])}))}function ox(){return tn.decal??(tn.decal=xr(256,4,(i,t)=>{const e=wd(11);i.globalCompositeOperation="lighter";for(let n=0;n<12;n++){const s=e()*he,r=e()*.22*t,o=(.08+e()*.1)*t;Mi(i,t/2+Math.cos(s)*r,t/2+Math.sin(s)*r,o,[[0,.5],[.6,.25],[1,0]])}Mi(i,t/2,t/2,t*.3,[[0,.9],[.5,.4],[1,0]]),i.strokeStyle=Ro(.7),i.lineCap="round";for(let n=0;n<10;n++){let s=n/10*he+(e()-.5)*.4,r=t/2,o=t/2;i.lineWidth=1.2+e()*1.2,i.beginPath(),i.moveTo(r,o);const a=4,c=(.28+e()*.18)*t;for(let l=0;l<a;l++)s+=(e()-.5)*.7,r+=Math.cos(s)*c/a,o+=Math.sin(s)*c/a,i.lineTo(r,o);i.stroke()}i.globalCompositeOperation="multiply",Mi(i,t/2,t/2,t/2,[[0,1],[.8,1],[1,0]])}))}function bd(i,t,e,n,s){let r=1;return i>s&&n!==0&&(r=Math.pow(Math.max(0,(1-i)/(1-s)),n)),e>0&&t<e&&(r*=t/e),r}function Ed(i,t,e,n,s,r){const o=new Ie({map:t,transparent:!0,depthWrite:!1,blending:e,fog:!1});r&&(o.polygonOffset=!0,o.polygonOffsetFactor=-2,o.polygonOffsetUnits=-2);const a=new si(i,o,n);return a.instanceMatrix.setUsage(Bn),a.instanceColor=new Yi(new Float32Array(n*3),3),a.instanceColor.setUsage(Bn),a.count=0,a.frustumCulled=!1,a.castShadow=!1,a.receiveShadow=!1,a.renderOrder=s,a}const Ms=25;class Kh{constructor(t,e,n,s){Y(this,"mesh");Y(this,"d");Y(this,"n",0);this.cap=t,this.mesh=Ed(new gn(1,1),e,n,t,s,!1),this.d=new Float32Array(t*Ms)}emit(t){if(this.n>=this.cap)return;const e=this.d,n=this.n++*Ms,s=t.c1??t.c0;e[n+0]=t.x,e[n+1]=t.y,e[n+2]=t.z,e[n+3]=t.vx??0,e[n+4]=t.vy??0,e[n+5]=t.vz??0,e[n+6]=0,e[n+7]=Math.max(.001,t.life),e[n+8]=t.size,e[n+9]=t.size1??t.size,e[n+10]=t.c0[0],e[n+11]=t.c0[1],e[n+12]=t.c0[2],e[n+13]=s[0],e[n+14]=s[1],e[n+15]=s[2],e[n+16]=t.drag??0,e[n+17]=t.gravity??0,e[n+18]=t.stretch??0,e[n+19]=t.rot??0,e[n+20]=t.spin??0,e[n+21]=t.gain??1,e[n+22]=t.fadeIn??0,e[n+23]=t.fadePow??2,e[n+24]=Math.min(.99,t.hold??0)}update(t,e){const n=e[0],s=e[1],r=e[2],o=e[4],a=e[5],c=e[6],l=e[8],h=e[9],u=e[10],f=this.d,d=this.mesh.instanceMatrix.array,g=this.mesh.instanceColor.array;let _=0;for(;_<this.n;){const p=_*Ms,m=f[p+6]+t,x=f[p+7];if(m>=x){const dt=--this.n;_!==dt&&f.copyWithin(p,dt*Ms,dt*Ms+Ms);continue}f[p+6]=m;let y=f[p+3],v=f[p+4],A=f[p+5];const S=f[p+16];if(S>0){const dt=Math.exp(-S*t);y*=dt,v*=dt,A*=dt}const b=f[p+17];v+=b*t;let R=f[p+0]+y*t,M=f[p+1]+v*t,w=f[p+2]+A*t;b<0&&M<.03&&(M=.03,v=-v*.3,y*=.6,A*=.6),f[p+0]=R,f[p+1]=M,f[p+2]=w,f[p+3]=y,f[p+4]=v,f[p+5]=A;const C=m/x,U=1-(1-C)*(1-C),N=f[p+8]+(f[p+9]-f[p+8])*U;let V,Z,D=N,O=N;const F=f[p+18];let K=!1;if(F>0){const dt=y*n+v*s+A*r,ct=y*o+v*a+A*c,B=Math.hypot(dt,ct);B>.05&&(V=dt/B,Z=ct/B,D=N*(1+F*B),O=N*.5,K=!0)}if(!K){const dt=f[p+19]+f[p+20]*m;V=Math.cos(dt),Z=Math.sin(dt)}const it=_*16;d[it]=(n*V+o*Z)*D,d[it+1]=(s*V+a*Z)*D,d[it+2]=(r*V+c*Z)*D,d[it+3]=0,d[it+4]=(-n*Z+o*V)*O,d[it+5]=(-s*Z+a*V)*O,d[it+6]=(-r*Z+c*V)*O,d[it+7]=0,d[it+8]=l,d[it+9]=h,d[it+10]=u,d[it+11]=0,d[it+12]=R,d[it+13]=M,d[it+14]=w,d[it+15]=1;const ut=bd(C,m,f[p+22],f[p+23],f[p+24])*f[p+21];g[_*3]=(f[p+10]+(f[p+13]-f[p+10])*C)*ut,g[_*3+1]=(f[p+11]+(f[p+14]-f[p+11])*C)*ut,g[_*3+2]=(f[p+12]+(f[p+15]-f[p+12])*C)*ut,_++}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.n=0,this.mesh.count=0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const ys=20;class Ra{constructor(t,e,n,s){Y(this,"mesh");Y(this,"d");Y(this,"n",0);this.cap=t;const r=new gn(2,2);r.rotateX(-Math.PI/2),this.mesh=Ed(r,e,n,t,s,!0),this.d=new Float32Array(t*ys)}emit(t){if(this.n>=this.cap)return;const e=this.d,n=this.n++*ys,s=t.c1??t.c0;e[n+0]=t.x,e[n+1]=t.y??.08,e[n+2]=t.z,e[n+3]=0,e[n+4]=Math.max(.001,t.life),e[n+5]=t.size,e[n+6]=t.size1??t.size,e[n+7]=t.c0[0],e[n+8]=t.c0[1],e[n+9]=t.c0[2],e[n+10]=s[0],e[n+11]=s[1],e[n+12]=s[2],e[n+13]=t.rot??0,e[n+14]=t.spin??0,e[n+15]=t.gain??1,e[n+16]=t.fadeIn??0,e[n+17]=t.fadePow??1.5,e[n+18]=Math.min(.99,t.hold??0)}update(t){const e=this.d,n=this.mesh.instanceMatrix.array,s=this.mesh.instanceColor.array;let r=0;for(;r<this.n;){const o=r*ys,a=e[o+3]+t,c=e[o+4];if(a>=c){const m=--this.n;r!==m&&e.copyWithin(o,m*ys,m*ys+ys);continue}e[o+3]=a;const l=a/c,h=1-(1-l)*(1-l),u=e[o+5]+(e[o+6]-e[o+5])*h,f=e[o+13]+e[o+14]*a,d=Math.cos(f)*u,g=Math.sin(f)*u,_=r*16;n[_]=d,n[_+1]=0,n[_+2]=-g,n[_+3]=0,n[_+4]=0,n[_+5]=1,n[_+6]=0,n[_+7]=0,n[_+8]=g,n[_+9]=0,n[_+10]=d,n[_+11]=0,n[_+12]=e[o+0],n[_+13]=e[o+1],n[_+14]=e[o+2],n[_+15]=1;const p=bd(l,a,e[o+16],e[o+17],e[o+18])*e[o+15];s[r*3]=(e[o+7]+(e[o+10]-e[o+7])*l)*p,s[r*3+1]=(e[o+8]+(e[o+11]-e[o+8])*l)*p,s[r*3+2]=(e[o+9]+(e[o+12]-e[o+9])*l)*p,r++}this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.instanceColor.needsUpdate=!0}clear(){this.n=0,this.mesh.count=0}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}const ax={bomb:.5,bullet:.45,frost:.55},cx={bomb:.1,bullet:.08,frost:.1};class lx{constructor(){Y(this,"meshes");Y(this,"glow");Y(this,"smoke");Y(this,"rings");Y(this,"frost");Y(this,"decals");Y(this,"trails",new Map);Y(this,"lastDt",1/60);this.decals=new Ra(48,ox(),wo,1),this.smoke=new Kh(512,rx(),wo,2),this.rings=new Ra(64,ix(),on,3),this.frost=new Ra(32,sx(),on,3),this.glow=new Kh(2048,Sd(),on,4),this.meshes=[this.decals.mesh,this.smoke.mesh,this.rings.mesh,this.frost.mesh,this.glow.mesh]}emitGlow(t){this.glow.emit(t)}emitSmoke(t){this.smoke.emit(t)}update(t,e){this.lastDt=Math.max(.001,t),e.updateMatrixWorld();const n=e.matrixWorld.elements;this.glow.update(t,n),this.smoke.update(t,n),this.rings.update(t),this.frost.update(t),this.decals.update(t)}burst(t,e,n,s,r,o,a,c,l=10,h=1){for(let u=0;u<l;u++){const f=ft(0,he),d=ft(.4,1),g=s*ft(.5,1);this.glow.emit({x:t,y:e,z:n,vx:Math.cos(f)*g,vy:d*g,vz:Math.sin(f)*g,life:r*ft(.6,1),size:.16*h*ft(.75,1.25),size1:.03*h,c0:[o,a,c],c1:[o*.3,a*.3,c*.3],drag:1.2,gravity:-6,stretch:.5,fadePow:1.5})}}spawn(t,e,n,s,r,o,a,c,l,h,u=1){this.glow.emit({x:t,y:e,z:n,vx:s,vy:r,vz:o,life:a,size:.16*u,size1:.03*u,c0:[c,l,h],c1:[c*.6,l*.5,h*.4],fadePow:1})}ring(t,e,n,s,r,o,a,c){this.rings.emit({x:t,y:e,z:n,life:r,size:s*.15,size1:s,c0:[o,a,c],fadePow:1.5,fadeIn:.02})}projectile(t,e,n,s){const r=ax[t]??.45,o=this.glow,a=this.lastDt*1.6;switch(t){case"bomb":o.emit({x:n,y:r+.1,z:s,life:a,size:.34,c0:[1,.55,.15],gain:.8,fadePow:0});break;case"frost":o.emit({x:n,y:r,z:s,life:a,size:.5,c0:[.5,.85,1],gain:.7,fadePow:0});break;case"bullet":o.emit({x:n,y:r,z:s,life:a,size:.42,c0:[1,.35,.12],gain:1,fadePow:0}),o.emit({x:n,y:r,z:s,life:a,size:.22,c0:to,gain:1.1,fadePow:0});break}let c=this.trails.get(e);if(!c){c={x:n,y:r,z:s,acc:0},this.trails.set(e,c);return}const l=n-c.x,h=s-c.z,u=Math.hypot(l,h),f=cx[t]??.16;if(u>1e-4){let d=f-c.acc,g=0;for(;d<=u&&g<8;){const _=d/u;this.trailPuff(t,c.x+l*_,r,c.z+h*_),d+=f,g++}c.acc=(c.acc+u)%f}c.x=n,c.z=s}trailPuff(t,e,n,s){switch(t){case"bomb":this.glow.emit({x:e,y:n+ft(-.02,.06),z:s,vx:ft(-.3,.3),vy:ft(.2,.7),vz:ft(-.3,.3),life:ft(.25,.45),size:.12,size1:.02,c0:qh,c1:$h,gravity:-2,drag:1}),Math.random()<.5&&this.smoke.emit({x:e,y:n,z:s,vy:.4,life:.5,size:.12,size1:.36,c0:[.3,.3,.33],gain:.6,fadePow:1,rot:ft(0,he),spin:ft(-1,1)});break;case"frost":this.glow.emit({x:e,y:n,z:s,vx:ft(-.25,.25),vy:ft(0,.3),vz:ft(-.25,.25),life:ft(.35,.55),size:.08,size1:.01,c0:[.9,1,1],c1:xs,drag:1});break;case"bullet":this.glow.emit({x:e,y:n,z:s,life:.16,size:.24,size1:.04,c0:[1,.28,.08],c1:[.85,.08,.02],gain:.95,fadePow:1.2}),this.glow.emit({x:e,y:n,z:s,life:.12,size:.11,size1:.02,c0:to,c1:Ca,gain:1,fadePow:1.3});break;default:this.smoke.emit({x:e,y:n,z:s,life:.35,size:.1,size1:.28,c0:[.3,.3,.32],gain:.5,fadePow:1,rot:ft(0,he)})}}syncProjectiles(t){for(const e of this.trails.keys())t.has(e)||this.trails.delete(e)}impact(t,e,n,s=0){switch(t){case"bomb":return this.explosion(e,n,Math.max(1,s));case"frost":return this.frostNova(e,n);case"bullet":return this.bulletHit(e,n);default:return this.cannonHit(e,n,s>0?s:.8)}}explosion(t,e,n){const s=this.glow;s.emit({x:t,y:.45,z:e,life:.16,size:n*1.4,size1:n*2.3,c0:to,c1:[1,.55,.15],fadePow:1.6}),s.emit({x:t,y:.4,z:e,life:.1,size:n*.8,size1:n*1.2,c0:Yh,fadePow:1});for(let r=0;r<9;r++){const o=ft(0,he),a=ft(0,n*.3),c=ft(.4,1.6);s.emit({x:t+Math.cos(o)*a,y:ft(.2,.45),z:e+Math.sin(o)*a,vx:Math.cos(o)*c,vy:ft(.8,2.2),vz:Math.sin(o)*c,life:ft(.45,.8),size:ft(.35,.5),size1:ft(.8,1.2)*n*.6,c0:K1,c1:J1,drag:2.6,gravity:1.4,rot:ft(0,he),spin:ft(-2,2),gain:.85,fadePow:1.5})}for(let r=0;r<16;r++){const o=ft(0,he),a=ft(3,6.5);s.emit({x:t,y:.4,z:e,vx:Math.cos(o)*a,vy:ft(1.5,4.5),vz:Math.sin(o)*a,life:ft(.5,.95),size:.12,size1:.04,c0:qh,c1:$h,drag:1,gravity:-7,stretch:.7,fadePow:1.3})}for(let r=0;r<6;r++){const o=ft(0,he),a=ft(0,n*.4),c=ft(.2,.7);this.smoke.emit({x:t+Math.cos(o)*a,y:.3,z:e+Math.sin(o)*a,vx:Math.cos(o)*c,vy:ft(.5,1.1),vz:Math.sin(o)*c,life:ft(1,1.6),size:.5,size1:ft(1.1,1.7)*n*.8,c0:tx,c1:ex,drag:1.4,gain:.75,fadeIn:.15,fadePow:1.2,rot:ft(0,he),spin:ft(-.8,.8)})}this.ring(t,.09,e,n*.95,.42,1,.62,.25),this.ring(t,.1,e,n*.55,.26,1,.9,.6),this.decals.emit({x:t,y:.04,z:e,life:4.5,size:n*.85,size1:n*.95,c0:nx,rot:ft(0,he),fadeIn:.04,fadePow:1,hold:.45})}frostNova(t,e,n=1.2){const s=this.glow;s.emit({x:t,y:.45,z:e,life:.16,size:n*1.1,size1:n*1.5,c0:er,c1:[.3,.7,1],fadePow:1.6});for(let r=0;r<14;r++){const o=ft(0,he),a=ft(2.5,4.5);s.emit({x:t,y:.4,z:e,vx:Math.cos(o)*a,vy:ft(.6,2.5),vz:Math.sin(o)*a,life:ft(.45,.8),size:.12,size1:.04,c0:er,c1:xs,drag:1.3,gravity:-4,stretch:.7,fadePow:1.3})}for(let r=0;r<10;r++){const o=ft(0,he),a=ft(0,n*.9);s.emit({x:t+Math.cos(o)*a,y:ft(.1,.4),z:e+Math.sin(o)*a,vx:ft(-.1,.1),vy:ft(.2,.6),vz:ft(-.1,.1),life:ft(.7,1.2),size:.1,size1:.02,c0:[.9,1,1],c1:xs,drag:.5,fadeIn:.05,fadePow:1})}for(let r=0;r<5;r++){const o=ft(0,he),a=ft(0,n*.5);s.emit({x:t+Math.cos(o)*a,y:.25,z:e+Math.sin(o)*a,vy:.3,life:.8,size:.5,size1:1.1,c0:Q1,gain:.35,drag:1.5,rot:ft(0,he),spin:ft(-.5,.5),fadeIn:.05})}this.frost.emit({x:t,y:.07,z:e,life:1.3,size:.35,size1:n*1.7,c0:er,c1:xs,rot:ft(0,he),spin:.5,fadeIn:.03,fadePow:1.4,hold:.15}),this.ring(t,.09,e,n,.38,.5,.9,1),this.ring(t,.1,e,n*.45,.2,.8,.97,1)}frostAura(t,e,n){if(Math.random()<n*7){const s=ft(0,he),r=ft(.08,.36);this.glow.emit({x:t+Math.cos(s)*r,y:ft(.12,.55),z:e+Math.sin(s)*r,vx:ft(-.08,.08),vy:ft(.25,.55),vz:ft(-.08,.08),life:ft(.45,.75),size:.11,size1:.02,c0:er,c1:xs,gain:.85,fadeIn:.06,fadePow:1.2})}Math.random()<n*2.2&&this.frost.emit({x:t,y:.06,z:e,life:.55,size:.42,size1:.56,c0:er,c1:xs,rot:ft(0,he),spin:.4,gain:.55,fadeIn:.05,fadePow:1.3})}bulletHit(t,e){const n=this.glow;n.emit({x:t,y:.45,z:e,life:.09,size:.5,size1:.85,c0:[1,.97,.8],c1:[1,.7,.3],fadePow:1.5});for(let s=0;s<7;s++){const r=ft(0,he),o=ft(3,6.5);n.emit({x:t,y:.45,z:e,vx:Math.cos(r)*o,vy:ft(.5,3),vz:Math.sin(r)*o,life:ft(.14,.28),size:.1,size1:.03,c0:Ca,c1:Zh,drag:1,gravity:-7,stretch:.8,fadePow:1})}this.ring(t,.09,e,.38,.16,1,.85,.5),this.smoke.emit({x:t,y:.4,z:e,vy:.5,life:.45,size:.15,size1:.38,c0:[.35,.35,.38],gain:.6,fadePow:1,rot:ft(0,he)})}cannonHit(t,e,n){const s=this.glow;s.emit({x:t,y:.35,z:e,life:.12,size:n*1.1,size1:n*1.5,c0:[1,.85,.55],c1:[1,.55,.2],fadePow:1.5});for(let r=0;r<6;r++){const o=ft(0,he),a=ft(.8,1.8);s.emit({x:t,y:.2,z:e,vx:Math.cos(o)*a,vy:ft(.2,.6),vz:Math.sin(o)*a,life:ft(.45,.7),size:.3,size1:.7,c0:jh,c1:Qr(jh,.5),drag:2.5,gain:.35,fadePow:1.2,rot:ft(0,he),spin:ft(-1,1)})}for(let r=0;r<8;r++){const o=ft(0,he),a=ft(2.5,5);s.emit({x:t,y:.3,z:e,vx:Math.cos(o)*a,vy:ft(1,3.5),vz:Math.sin(o)*a,life:ft(.22,.4),size:.1,size1:.03,c0:Ca,c1:Zh,drag:1,gravity:-9,stretch:.7,fadePow:1})}this.ring(t,.08,e,n*1.05,.28,.95,.8,.55),this.decals.emit({x:t,y:.04,z:e,life:3,size:n*.7,size1:n*.75,c0:[.6,.6,.62],rot:ft(0,he),fadeIn:.03,fadePow:1,hold:.4})}enemyDeath(t,e,n,s,r,o=1){const a=[Math.min(1,n*1.4+.15),Math.min(1,s*1.4+.15),Math.min(1,r*1.4+.15)],c=this.glow;c.emit({x:t,y:.35*o,z:e,life:.12,size:.8*o,size1:1.3*o,c0:j1(Yh,a,.4),c1:a,fadePow:1.5});const l=Math.round(10+6*(o-1));for(let h=0;h<l;h++){const u=ft(0,he),f=ft(1.6,3.4)*Math.sqrt(o);c.emit({x:t,y:.3*o,z:e,vx:Math.cos(u)*f,vy:ft(.8,3)*Math.sqrt(o),vz:Math.sin(u)*f,life:ft(.35,.6),size:ft(.14,.2)*o,size1:.02,c0:a,c1:Qr(a,.25),drag:1.4,gravity:-7,stretch:.5,fadePow:1.3})}for(let h=0;h<6;h++){const u=ft(0,he),f=ft(3,5.5);c.emit({x:t,y:.35*o,z:e,vx:Math.cos(u)*f,vy:ft(1,3),vz:Math.sin(u)*f,life:ft(.2,.35),size:.1,size1:.03,c0:to,c1:a,drag:1,gravity:-7,stretch:.8})}c.emit({x:t,y:.4*o,z:e,vy:1,life:.5,size:.4*o,size1:.9*o,c0:Qr(a,.8),c1:Qr(a,.2),gain:.5,drag:2,fadePow:1.5}),this.ring(t,.08,e,.55*o,.3,a[0]*.9,a[1]*.9,a[2]*.9);for(let h=0;h<2;h++)this.smoke.emit({x:t,y:.3,z:e,vy:ft(.4,.8),life:.7,size:.3*o,size1:.7*o,c0:[.35,.35,.4],gain:.5,drag:1,fadeIn:.05,fadePow:1,rot:ft(0,he)})}clear(){this.glow.clear(),this.smoke.clear(),this.rings.clear(),this.frost.clear(),this.decals.clear(),this.trails.clear()}dispose(){this.glow.dispose(),this.smoke.dispose(),this.rings.dispose(),this.frost.dispose(),this.decals.dispose()}}class hx{constructor(t,e){Y(this,"tileMesh");Y(this,"rangeRing");Y(this,"hoverCol",-1);Y(this,"hoverRow",-1);Y(this,"hoverValid",!0);Y(this,"previewDefId",null);this.scene=t,this.camera=e,this.tileMesh=new Dt(new Ht(.95,.06,.95),new Qt({color:16777215,transparent:!0,opacity:.6,emissive:16777215,emissiveIntensity:.35})),this.tileMesh.position.y=.03,this.scene.add(this.tileMesh),this.rangeRing=new Dt(new gn(2,2),new Ie({map:this.makeRangeRingTexture(),color:8246268,transparent:!0,opacity:.85,blending:on,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2})),this.rangeRing.rotation.x=-Math.PI/2,this.scene.add(this.rangeRing)}makeRangeRingTexture(){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d"),s=n.createRadialGradient(256/2,256/2,0,256/2,256/2,256/2);s.addColorStop(0,"rgba(255,255,255,0.03)"),s.addColorStop(.78,"rgba(255,255,255,0.08)"),s.addColorStop(.92,"rgba(255,255,255,0.35)"),s.addColorStop(.965,"rgba(255,255,255,0.95)"),s.addColorStop(.99,"rgba(255,255,255,0.4)"),s.addColorStop(1,"rgba(255,255,255,0.0)"),n.fillStyle=s,n.fillRect(0,0,256,256);const r=new il(e);return r.needsUpdate=!0,r}updateHover(t,e){const n=this.camera.pickGrid(t,e);if(!n){this.hoverCol=this.hoverRow=-1,this.hoverValid=!0;return}const s=Math.floor(n.x),r=Math.floor(n.y);this.hoverCol=s,this.hoverRow=r,this.hoverValid=Gc(pn(),s,r)}clearHover(){this.hoverCol=this.hoverRow=-1}setBuildMode(t){this.previewDefId=t}clearBuildMode(){this.previewDefId=null}update(t){if(this.hoverCol>=0){this.tileMesh.visible=!0,this.tileMesh.position.set(this.hoverCol+.5,.03,this.hoverRow+.5);const o=this.hoverValid?new k(4513126):new k(14500915),a=this.tileMesh.material;a.color.copy(o),a.emissive.copy(o)}else this.tileMesh.visible=!1;let e=!1,n=0,s=0,r=0;if(t?(e=!0,n=t.col+.5,s=t.row+.5,r=t.range):this.previewDefId&&this.hoverCol>=0&&(e=!0,n=this.hoverCol+.5,s=this.hoverRow+.5,r=He[this.previewDefId].range),this.rangeRing.visible=e,e){this.rangeRing.position.set(n,.05,s);const o=Math.max(.5,r);this.rangeRing.scale.set(o,o,o)}}}class ux{constructor(t,e,n){Y(this,"selected",null);Y(this,"tierBadges",new Map);Y(this,"tmpVec",new L);this.camera=t,this.canvas=e,this.fx=n}setSelected(t,e,n){this.selected={col:t,row:e,range:n}}clearSelected(){this.selected=null}getSelected(){return this.selected}updateFloatPanel(){const t=document.getElementById("floatpanel");if(!t||!this.selected)return;const{col:e,row:n}=this.selected;this.tmpVec.set(e+.5,1.15,n+.5).project(this.camera.camera);const s=this.canvas.clientWidth||window.innerWidth,r=this.canvas.clientHeight||window.innerHeight,o=(this.tmpVec.x*.5+.5)*s,a=(-this.tmpVec.y*.5+.5)*r,c=(t.offsetWidth||230)*.5+10,l=Math.max(c,Math.min(s-c,o)),h=a<(t.offsetHeight||190)+56;t.classList.toggle("flipped",h);const u=h?"18px":"-100%";t.style.transform=`translate(${l.toFixed(1)}px, ${a.toFixed(1)}px) translate(-50%, ${u})`}updateTierBadges(){const t=document.getElementById("hud");if(!t)return;const e=this.canvas.clientWidth||window.innerWidth,n=this.canvas.clientHeight||window.innerHeight,s=new Set;for(const r of jt.query(Ee,oe)){const o=r.get(Ee);if(o.tier<=0)continue;s.add(r.id);let a=this.tierBadges.get(r.id);a||(a=document.createElement("div"),a.className="tower-lvl-badge",t.appendChild(a),this.tierBadges.set(r.id,a));const c=`Lv ${o.tier+1}`;a.textContent!==c&&(a.textContent=c);const l=r.get(oe);this.tmpVec.set(l.x,1.48,l.z??l.y).project(this.camera.camera);const h=(this.tmpVec.x*.5+.5)*e,u=(-this.tmpVec.y*.5+.5)*n;a.style.transform=`translate3d(${h.toFixed(1)}px, ${u.toFixed(1)}px, 0) translate(-50%, -100%)`}for(const[r,o]of this.tierBadges)s.has(r)||(o.remove(),this.tierBadges.delete(r))}spawnLevelPop(t,e){this.fx.burst(t+.5,.7,e+.5,2.8,.7,1,.85,.35);const n=document.getElementById("hud");if(!n)return;const s=document.createElement("div");s.className="tierpop",s.textContent="+1",this.tmpVec.set(t+.5,1.1,e+.5).project(this.camera.camera);const r=this.canvas.clientWidth||window.innerWidth,o=this.canvas.clientHeight||window.innerHeight;s.style.setProperty("--tx",`${((this.tmpVec.x*.5+.5)*r).toFixed(1)}px`),s.style.setProperty("--ty",`${((-this.tmpVec.y*.5+.5)*o).toFixed(1)}px`),n.appendChild(s),setTimeout(()=>s.remove(),1050)}}class jn{constructor(t,e,n){Y(this,"mesh");Y(this,"indexById",new Map);Y(this,"freeList",[]);this.geometry=t,this.maxInstances=n,this.mesh=new si(t,e,n),this.mesh.instanceMatrix.setUsage(Bn),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!0}get instanceCount(){return this.mesh.count}upsert(t,e,n,s=1){let r=this.indexById.get(t);if(r===void 0){if(r=this.freeList.length?this.freeList.pop():this.mesh.count,r>=this.maxInstances)throw new Error("InstancedManager overflow");this.indexById.set(t,r),this.mesh.count=Math.max(this.mesh.count,r+1)}const o=this.mesh.instanceMatrix.array,a=r*16;return o[a+0]=s,o[a+1]=0,o[a+2]=0,o[a+3]=0,o[a+4]=0,o[a+5]=s,o[a+6]=0,o[a+7]=0,o[a+8]=0,o[a+9]=0,o[a+10]=s,o[a+11]=0,o[a+12]=e.x,o[a+13]=e.y,o[a+14]=e.z??0,o[a+15]=1,this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.setColorAt(r,n),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),r}place(t,e,n,s){let r=this.indexById.get(t);if(r===void 0){if(r=this.freeList.length?this.freeList.pop():this.mesh.count,r>=this.maxInstances)throw new Error("InstancedManager overflow");this.indexById.set(t,r),this.mesh.count=Math.max(this.mesh.count,r+1)}const o=this.mesh.instanceMatrix.array,a=r*16,c=n.elements;for(let l=0;l<16;l++)o[a+l]=c[l];return this.mesh.instanceMatrix.needsUpdate=!0,this.mesh.setColorAt(r,s),this.mesh.instanceColor&&(this.mesh.instanceColor.needsUpdate=!0),r}remove(t){const e=this.indexById.get(t);if(e===void 0)return;this.indexById.delete(t),this.freeList.push(e);const n=this.mesh.instanceMatrix.array,s=e*16;n[s+0]=0,n[s+1]=0,n[s+2]=0,n[s+4]=0,n[s+5]=0,n[s+6]=0,n[s+8]=0,n[s+9]=0,n[s+10]=0,this.mesh.instanceMatrix.needsUpdate=!0}syncActive(t){for(const e of this.indexById.keys())t.has(e)||this.remove(e)}clear(){this.indexById.clear(),this.freeList=[],this.mesh.count=0,this.mesh.instanceMatrix.needsUpdate=!0}dispose(){this.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose()}}function dx(i=.35){return new Ke(i,0)}function fx(i=.5){return new ge(.012,.03,i,5)}function eo(i,t){const e=i.toNonIndexed(),n=e.attributes.position.count,s=new Float32Array(n*3),r=new k(t);for(let o=0;o<n;o++)s[o*3+0]=r.r,s[o*3+1]=r.g,s[o*3+2]=r.b;return e.setAttribute("color",new Te(s,3)),e}function px(){const i=new Gn(.13,10,8),t=new wn(.128,.018,5,12);t.rotateX(Math.PI/2);const e=new ge(.018,.026,.09,5);e.translate(0,.16,0);const n=new Gn(.032,6,4);return n.translate(0,.215,0),_e([eo(i,2829877),eo(t,4867128),eo(e,9080728),eo(n,16754240)],!1)}function mx(i=.6,t=5){let e=777;const n=()=>((e=e*16807%2147483647)-1)/2147483646,s=[];for(let f=0;f<=t;f++){const d=f/t,g=f===0||f===t?0:(n()-.5)*.14,_=f===0||f===t?0:(n()-.5)*.14;s.push(new L(g,-i/2+d*i,_))}const r=new L(0,1,0),o=[],a=new L,c=new L,l=new Dn,h=new L(1,1,1),u=new ee;for(let f=0;f<t;f++){c.subVectors(s[f+1],s[f]);const d=c.length();c.normalize();const g=f===t-1?.012:.02,_=new ge(g,g*1.2,d,4);l.setFromUnitVectors(r,c),a.addVectors(s[f],s[f+1]).multiplyScalar(.5),u.compose(a,l,h),_.applyMatrix4(u),o.push(_)}return _e(o,!1)}const $e=Math.PI;function gx(i){let t=i;return()=>((t=t*16807%2147483647)-1)/2147483646}function kt(i,t,e=0,n=1234){const s=i.toNonIndexed(),r=s.attributes.position.count,o=new Float32Array(r*3),a=new k(t),c=gx(n);for(let l=0;l<r;l+=3){const h=e>0?1+(c()-.5)*e:1;for(let u=0;u<3;u++)o[(l+u)*3+0]=a.r*h,o[(l+u)*3+1]=a.g*h,o[(l+u)*3+2]=a.b*h}return s.setAttribute("color",new Te(o,3)),s}function Fn(i,t,e,n=8){return new ge(i,t,e,n)}function Mn(i,t,e,n=0,s=8){const r=Fn(t,i,e,s);return r.rotateX($e/2-n),r}function Jh(i=.03){return new Gn(i,6,4)}function vi(i){return _e(i,!1)}function no(i,t,e,n,s){const r=Fn(i+.08,e,.09,n);r.translate(0,.045,0);const o=Fn(i,i+.06,.11,n);return o.translate(0,.145,0),[kt(r,9278366,.16,s),kt(o,12830928,.12,s+7)]}function _x(i){switch(i){case"cannon":{const t=no(.4,.48,.54,8,11),e=Fn(.335,.335,.05,8);e.translate(0,.245,0),t.push(kt(e,3949134,.1,21));const n=Fn(.26,.32,.26,8);n.translate(0,.39,0),t.push(kt(n,16777215));const s=Fn(.19,.27,.09,8);s.translate(0,.555,0),t.push(kt(s,15001838,.08,31));const r=Mn(.135,.09,.62,.06);r.translate(0,.42,.42),t.push(kt(r,15922424,.06,41));const o=Mn(.115,.115,.09);o.translate(0,.439,.7),t.push(kt(o,3949134,.08,51));const a=new Gn(.13,8,6);a.translate(0,.42,.1),t.push(kt(a,14146788,.08,61));for(let c=0;c<6;c++){const l=c/6*$e*2+.26,h=Jh(.028);h.translate(Math.cos(l)*.3,.36,Math.sin(l)*.3),t.push(kt(h,15659510,0,71))}return vi(t)}case"sniper":{const t=no(.26,.32,.4,6,13),e=Fn(.12,.2,.4,6);e.translate(0,.4,0),t.push(kt(e,16777215));const n=Fn(.165,.165,.045,6);n.translate(0,.615,0),t.push(kt(n,3949134,.1,23));const s=new Ht(.2,.15,.32);s.translate(0,.71,.02),t.push(kt(s,15659510,.06,33));const r=Mn(.045,.032,.85);r.translate(0,.71,.55),t.push(kt(r,14672873,.05,43));const o=Mn(.062,.062,.09);o.translate(0,.71,.93),t.push(kt(o,3949134,.08,53));const a=new Ht(.05,.055,.17);a.translate(0,.815,.06),t.push(kt(a,3949134,.05,63));const c=Mn(.022,.022,.02);c.translate(0,.815,.15),t.push(kt(c,10475775,0,73));const l=new Ae(.016,.24,4);l.rotateX(-.35),l.translate(0,.9,-.11),t.push(kt(l,4870496,0,83));for(let h=0;h<3;h++){const u=h/3*$e*2+$e/6,f=new Ht(.035,.16,.1);f.rotateY(-u),f.rotateX(.35),f.translate(Math.cos(u)*.17,.27,Math.sin(u)*.17),t.push(kt(f,12173257,.08,93))}return vi(t)}case"bomber":{const t=no(.44,.47,.52,12,17),e=Fn(.45,.47,.14,12);e.translate(0,.24,0),t.push(kt(e,12036490,.14,27));const n=new Gn(.29,12,8,0,$e*2,0,$e/2);n.translate(0,.3,0),t.push(kt(n,16777215));const s=new wn(.255,.026,6,14);s.rotateX($e/2),s.translate(0,.38,0),t.push(kt(s,4867128,.08,37));const r=new wn(.155,.022,6,12);r.rotateX($e/2),r.translate(0,.52,0),t.push(kt(r,4867128,.08,47));const o=Mn(.185,.135,.44,.5,10);o.translate(0,.44,.3),t.push(kt(o,15330287,.06,57));const a=Mn(.155,.155,.08,.5,10);a.translate(0,.545,.51),t.push(kt(a,4867128,.08,67));for(let c=0;c<8;c++){const l=c/8*$e*2,h=Jh(.026);h.translate(Math.cos(l)*.3,.335,Math.sin(l)*.3),t.push(kt(h,15789798,0,77))}return vi(t)}case"frost":{const t=no(.26,.32,.4,6,19);for(let o=0;o<6;o++){const a=o/6*$e*2,c=Fn(.028,.048,.17,4);c.translate(Math.cos(a)*.33,.28,Math.sin(a)*.33),t.push(kt(c,14282232,.08,87+o));const l=new Ve(.045);l.scale(1,1.6,1),l.translate(Math.cos(a)*.33,.4,Math.sin(a)*.33),t.push(kt(l,15398911,0,101+o))}const e=new Ve(.23);e.scale(.9,1.85,.9),e.translate(0,.62,0),t.push(kt(e,16777215));const n=new Ve(.1);n.scale(1,1.7,1),n.rotateZ(.45),n.translate(-.185,.42,.06),t.push(kt(n,14086143,0,121));const s=new Ve(.085);s.scale(1,1.6,1),s.rotateZ(-.5),s.translate(.17,.38,-.08),t.push(kt(s,14086143,0,131));const r=new wn(.21,.016,6,20);return r.rotateX($e/2-.35),r.translate(0,.66,0),t.push(kt(r,12577279,0,141)),vi(t)}default:{const t=new Ht(.65,.65,.65);return t.translate(0,.325,0),kt(t,16777215)}}}const Li=16764766,io=13210158,Di=15330805,vx=11186880;function nr(i,t,e=18){const n=new wn(i,t,6,e);return n.rotateX($e/2),n}function rr(i,t,e=4){return new Ae(i,t,e)}function Qh(i,t,e,n,s,r,o){for(let a=0;a<t;a++){const c=a/t*$e*2+.3,l=rr(s,r);l.translate(Math.cos(c)*e,n,Math.sin(c)*e),i.push(kt(l,o,.06,300+a*13))}}function xx(i,t){if(t<=0)return null;switch(i){case"cannon":{const e=[];if(t===1){const n=nr(.335,.036);n.translate(0,.44,0),e.push(kt(n,Li,.08,211));for(const r of[-1,1]){const o=new Ht(.09,.14,.18);o.rotateZ(-r*.28),o.translate(r*.31,.53,-.02),e.push(kt(o,io,.1,221+r))}const s=Mn(.125,.125,.05);s.translate(0,.436,.6),e.push(kt(s,Li,0,231))}else{for(const s of[-1,1]){const r=Mn(.055,.042,.44,.06,6);r.translate(s*.17,.47,.4),e.push(kt(r,Di,.05,241+s))}Qh(e,3,.15,.65,.032,.16,Di);const n=rr(.04,.22);n.translate(0,.7,0),e.push(kt(n,16771504,0,251))}return vi(e)}case"sniper":{const e=[];if(t===1){const n=nr(.185,.03,12);n.translate(0,.475,0),e.push(kt(n,Li,.08,261));for(const r of[-1,1]){const o=rr(.013,.32);o.rotateZ(-r*.16),o.translate(r*.08,.92,-.1),e.push(kt(o,io,0,271+r))}const s=Mn(.058,.058,.05);s.translate(0,.71,.84),e.push(kt(s,Li,0,281))}else{for(const r of[-1,1]){const o=Mn(.028,.022,.52);o.translate(r*.085,.755,.52),e.push(kt(o,Di,.04,291+r))}const n=new wn(.15,.018,6,20);n.rotateX($e/2-.35),n.translate(0,.96,0),e.push(kt(n,Di,0,301));const s=rr(.035,.18);s.translate(0,.9,0),e.push(kt(s,16771504,0,311))}return vi(e)}case"bomber":{const e=[];if(t===1){const n=nr(.465,.036,22);n.translate(0,.29,0),e.push(kt(n,Li,.08,321));for(const s of[-1,1]){const r=new Ht(.13,.11,.18);r.rotateY(s*.3),r.translate(s*.36,.295,-.06),e.push(kt(r,io,.1,331+s));const o=new Ht(.145,.03,.195);o.rotateY(s*.3),o.translate(s*.36,.365,-.06),e.push(kt(o,Li,0,341+s))}}else{for(const s of[-1,1]){const r=Mn(.095,.075,.34,.55,8);r.translate(s*.16,.42,.16),e.push(kt(r,Di,.05,351+s))}Qh(e,4,.1,.63,.028,.15,Di);const n=rr(.036,.2);n.translate(0,.68,0),e.push(kt(n,16771504,0,361))}return vi(e)}case"frost":{const e=[];if(t===1){for(let s=0;s<3;s++){const r=s/3*$e*2+.5,o=new Ve(.055);o.scale(1,1.7,1),o.translate(Math.cos(r)*.3,.8,Math.sin(r)*.3),e.push(kt(o,Li,0,371+s))}const n=nr(.29,.026,14);n.translate(0,.235,0),e.push(kt(n,io,.08,381))}else{const n=new Ve(.09);n.scale(1,1.9,1),n.translate(0,1.18,0),e.push(kt(n,16771504,0,391));const s=new wn(.13,.016,6,18);s.rotateX($e/2+.4),s.translate(0,1.1,0),e.push(kt(s,Di,0,401));const r=nr(.29,.028,14);r.translate(0,.235,0),e.push(kt(r,vx,.08,411))}return vi(e)}default:return null}}const tu={cannon:[0,.44,.78],sniper:[0,.71,1.02],bomber:[0,.58,.58],frost:[0,1.1,0]},Mx=new ee,eu=new Dn,nu=new bn,iu=new L,Pa=new L;function pe(i,t=[0,0,0],e=1,n=[0,0,0]){return nu.set(n[0],n[1],n[2]),eu.setFromEuler(nu),typeof e=="number"?Pa.set(e,e,e):Pa.set(e[0],e[1],e[2]),iu.set(t[0],t[1],t[2]),i.applyMatrix4(Mx.compose(iu,eu,Pa)),i}function me(i,t){const e=i.index?i.toNonIndexed():i;e.getAttribute("uv")&&e.deleteAttribute("uv");const n=e.getAttribute("position"),s=n.count,r=new Float32Array(s*3),o=new Float32Array(s*4);for(let a=0;a<s;a++){r[a*3]=t.color.r,r[a*3+1]=t.color.g,r[a*3+2]=t.color.b;let c=0;if(typeof t.sway=="number")c=t.sway;else if(t.sway){const l=(n.getY(a)-t.sway[0])/(t.sway[1]-t.sway[0]);c=Math.min(1,Math.max(0,l))}o[a*4]=t.swing??0,o[a*4+1]=c,o[a*4+2]=t.glow??0,o[a*4+3]=t.orbit??0}return e.setAttribute("color",new Te(r,3)),e.setAttribute("aRig",new Te(o,4)),e}const Sn=(i,t=10,e=8)=>new Gn(i,t,e),Ji=(i,t,e=5)=>new Ae(i,t,e),yx=(i,t,e,n=6)=>new ge(i,t,e,n),Si=i=>new k(i),oi=(i,t)=>i.clone().multiplyScalar(t),mr=(i,t,e)=>i.clone().lerp(t,e),Po=Si(15260864),gr=Si(16777215),wx=Si(1315354),Sx=Si(7041144);function bx(i,t,e,n,s,r,o,a=0,c=0){for(const l of[-1,1])i.push(me(pe(Sn(s,8,6),[l*t,e,n],[1,1,.8]),{color:r,sway:c,glow:a*.3})),i.push(me(pe(Sn(s*.55,6,5),[l*t*1.05,e,n+s*.62]),{color:o,sway:c,glow:a}))}function Ex(i){const t=[],e=[.1,.65];t.push(me(pe(Sn(.3,10,8),[0,.32,0],[1,.95,1]),{color:i,sway:e})),t.push(me(pe(Sn(.2,8,6),[0,.25,.15],[1,1,.55]),{color:mr(i,gr,.4),sway:e}));for(const n of[-1,1])t.push(me(pe(Sn(.09,6,5),[n*.14,.06,.05],[1,.6,1.4]),{color:oi(i,.55),swing:n})),t.push(me(pe(Ji(.05,.17),[n*.16,.64,-.02],1,[0,0,-n*.4]),{color:Po,sway:e}));return bx(t,.1,.43,.23,.075,gr,wx,.2,e),t.push(me(pe(new Ht(.3,.035,.05),[0,.52,.25],1,[.35,0,0]),{color:oi(i,.5),sway:e})),_e(t,!1)}function Tx(i){const t=[],e=[.1,.5];t.push(me(pe(Sn(.2,10,8),[0,.27,0],[.85,.8,1.5]),{color:i,sway:e})),t.push(me(pe(new wn(.19,.022,5,12),[0,.27,.04],[.88,.84,1]),{color:oi(i,.5),sway:e})),t.push(me(pe(Ji(.07,.34),[0,.27,-.4],1,[-Math.PI/2,0,0]),{color:oi(i,.75),sway:3}));for(const s of[-.08,.08])t.push(me(pe(Ji(.045,.16,4),[0,.45,s],1,[-.5,0,0]),{color:mr(i,gr,.35),sway:e}));for(const s of[-1,1])t.push(me(pe(Sn(.06,6,5),[s*.08,.34,.33],[1,.55,.8]),{color:Si(16726830),glow:1,sway:e}));const n=[[-1,.15,1],[1,.15,-1],[-1,-.14,-1],[1,-.14,1]];for(const[s,r,o]of n)t.push(me(pe(Sn(.055,6,5),[s*.12,.07,r],[1,1.5,1]),{color:oi(i,.55),swing:o}));return _e(t,!1)}function Ax(i){const t=[],e=[.2,.8];t.push(me(pe(Sn(.36,10,7),[0,.3,0],[1.1,.65,1.15]),{color:oi(i,.9),sway:e}));const n=new Gn(.4,10,6,0,Math.PI*2,0,Math.PI/2);t.push(me(pe(n,[0,.33,-.02],[1.05,.9,1.1]),{color:oi(i,.55),sway:e})),t.push(me(pe(new wn(.4,.04,5,16),[0,.33,-.02],[1.05,1.1,1],[Math.PI/2,0,0]),{color:Sx,sway:e}));const s=[[0,.7,.02],[-.19,.6,-.1],[.19,.6,-.1],[-.2,.56,.16],[.2,.56,.16]];for(const o of s)t.push(me(pe(Ji(.06,.2,5),o),{color:Po,sway:e}));t.push(me(pe(Sn(.17,8,6),[0,.28,.4],[1,.9,1]),{color:mr(i,gr,.2),sway:e}));for(const o of[-1,1])t.push(me(pe(Sn(.04,5,4),[o*.08,.34,.54]),{color:Si(16762938),glow:1,sway:e})),t.push(me(pe(Ji(.03,.14,4),[o*.07,.2,.55],1,[Math.PI/2,0,o*.3]),{color:Po,sway:e}));return[-.22,0,.22].forEach((o,a)=>{for(const c of[-1,1]){const l=(a%2===0?1:-1)*c;t.push(me(pe(yx(.055,.07,.16),[c*.31,.09,o]),{color:oi(i,.4),swing:l}))}}),_e(t,!1)}const Td=[{n:3,radius:.8,y:.75,orbit:1,off:0},{n:3,radius:.65,y:1.3,orbit:-1.4,off:.6}];function Cx(i){const t=[],e=mr(i,Si(16743423),.6),n=[.3,1.6];t.push(me(pe(new Ve(.46,0),[0,.95,0],[1,1.45,1]),{color:i,sway:n,glow:.12})),t.push(me(pe(new Ke(.2,0),[0,1.62,.02]),{color:mr(i,gr,.15),sway:n})),t.push(me(pe(new Ve(.1,0),[0,1.02,.28],[1,1.3,.8]),{color:e,glow:1.2,sway:n}));for(const s of[-1,1])t.push(me(pe(Sn(.045,6,5),[s*.08,1.64,.2]),{color:Si(16769354),glow:1.3,sway:n}));for(let s=0;s<5;s++){const r=s/5*Math.PI*2+.3,o=Math.cos(r)*.16,a=Math.sin(r)*.16;t.push(me(pe(Ji(.045,.22,4),[o,1.8,a],1,[a*2.2,0,-o*2.2]),{color:Po,glow:.25,sway:n}))}for(const s of[-1,1])t.push(me(pe(Ji(.1,.46,5),[s*.55,1.2,0],1,[0,0,-s*(Math.PI/2-.55)]),{color:oi(i,.7),sway:n}));for(const s of Td)for(let r=0;r<s.n;r++){const o=r/s.n*Math.PI*2+s.off;t.push(me(pe(new Ve(.1,0),[Math.cos(o)*s.radius,s.y,Math.sin(o)*s.radius],[.6,1.5,.6]),{color:e,glow:.8,orbit:s.orbit}))}return _e(t,!1)}const Io={grunt:{build:Ex,height:.72,anim:[.04,.08,.05,0],stride:6,idle:1.5,glow:1,y:0},runner:{build:Tx,height:.52,anim:[.03,.1,.04,0],stride:4.5,idle:1.5,glow:1,y:0},tank:{build:Ax,height:.8,anim:[.025,.06,.02,0],stride:6,idle:1,glow:1,y:0},boss:{build:Cx,height:2.05,anim:[.12,0,.03,1],stride:0,idle:2,glow:1.2,y:.12,cap:24,shards:Td}};Io.blob=Io.grunt;const Rx=`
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
`,Px=`
#include <beginnormal_vertex>
if (aRig.w != 0.0) objectNormal.xz = orbitRot(aRig.w, aPhase) * objectNormal.xz;
`,Ix=`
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
`,Lx=`
varying float vGlow;
varying float vPh;
uniform float uGlow;
`,Dx=`
#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * uGlow * (0.8 + 0.25 * sin(vPh * 1.7));
`;function Ux(i){const t=new Qt({vertexColors:!0,roughness:.55,metalness:.05}),e={value:new de(...i.anim)},n={value:i.glow};return t.onBeforeCompile=s=>{s.uniforms.uAnim=e,s.uniforms.uGlow=n,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
`+Rx).replace("#include <beginnormal_vertex>",Px).replace("#include <begin_vertex>",Ix),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
`+Lx).replace("#include <emissivemap_fragment>",Dx)},t.customProgramCacheKey=()=>"enemyfleet-v1",t}class Nx{constructor(t,e,n,s){Y(this,"mesh");Y(this,"recipe");Y(this,"indexById",new Map);Y(this,"freeList",[]);Y(this,"phaseAttr");Y(this,"lastX");Y(this,"lastZ");Y(this,"yaw");Y(this,"speed");Y(this,"hasYaw");Y(this,"capacity");Y(this,"glowMesh");Y(this,"glowPer",0);Y(this,"glowColor",new k);this.defId=t;const r=n.cap??s;this.capacity=r,this.recipe=n;const o=n.build(new k(e.color[0],e.color[1],e.color[2]));this.phaseAttr=new Yi(new Float32Array(r),1),this.phaseAttr.setUsage(Bn),o.setAttribute("aPhase",this.phaseAttr);const a=Ux(n);this.mesh=new si(o,a,r),this.mesh.instanceMatrix.setUsage(Bn);const c=new Float32Array(r*3).fill(1);if(this.mesh.instanceColor=new Yi(c,3),this.mesh.instanceColor.setUsage(Bn),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.mesh.receiveShadow=!1,this.lastX=new Float32Array(r),this.lastZ=new Float32Array(r),this.yaw=new Float32Array(r),this.speed=new Float32Array(r),this.hasYaw=new Uint8Array(r),n.shards){let l=0;for(const g of n.shards)l+=g.n;this.glowPer=l+1,this.glowColor.setRGB(e.color[0],e.color[1],e.color[2]).lerp(new k(16743423),.6);const h=new gn(2,2);h.rotateX(-Math.PI/2);const u=new Ie({map:Sd(),transparent:!0,depthWrite:!1,blending:on,fog:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),f=r*this.glowPer,d=new si(h,u,f);d.instanceMatrix.setUsage(Bn),d.instanceColor=new Yi(new Float32Array(f*3),3),d.instanceColor.setUsage(Bn),d.count=0,d.frustumCulled=!1,d.castShadow=!1,d.receiveShadow=!1,d.renderOrder=3,this.glowMesh=d}}writeGlow(t,e,n,s,r){const o=this.glowMesh,a=this.recipe.shards;if(!o||!a)return;const c=this.glowPer,l=o.instanceMatrix.array,h=o.instanceColor.array,u=Math.cos(s),f=Math.sin(s),d=this.glowColor;let g=0;const _=(m,x,y,v)=>{const A=t*c+g++,S=A*16;l[S]=y,l[S+1]=0,l[S+2]=0,l[S+3]=0,l[S+4]=0,l[S+5]=1,l[S+6]=0,l[S+7]=0,l[S+8]=0,l[S+9]=0,l[S+10]=y,l[S+11]=0,l[S+12]=m,l[S+13]=.05,l[S+14]=x,l[S+15]=1,h[A*3]=d.r*v,h[A*3+1]=d.g*v,h[A*3+2]=d.b*v},p=.85+.15*Math.sin(r*1.3);_(e,n,1.15*p,.55);for(const m of a){const x=m.orbit*r*.45,y=Math.cos(x),v=Math.sin(x),A=1-Math.min(1,Math.max(0,(m.y-.75)/.8))*.45;for(let S=0;S<m.n;S++){const b=S/m.n*Math.PI*2+m.off,R=Math.cos(b)*m.radius,M=Math.sin(b)*m.radius,w=y*R+v*M,C=-v*R+y*M,U=e+u*w+f*C,N=n-f*w+u*C,V=.85+.15*Math.sin(r*2.1+g*1.7);_(U,N,.42*A*V,.95*A)}}o.count=Math.max(o.count,(t+1)*c),o.instanceMatrix.needsUpdate=!0,o.instanceColor.needsUpdate=!0}get ids(){return this.indexById.keys()}has(t){return this.indexById.has(t)}upsert(t,e,n,s,r,o,a){let c=this.indexById.get(t);if(c===void 0){if(c=this.freeList.length?this.freeList.pop():this.mesh.count,c>=this.capacity)return!1;this.indexById.set(t,c),this.mesh.count=Math.max(this.mesh.count,c+1),this.lastX[c]=e,this.lastZ[c]=n,this.yaw[c]=0,this.hasYaw[c]=0,this.speed[c]=1,this.phaseAttr.array[c]=t*.6180339887%1*Math.PI*2}const l=e-this.lastX[c],h=n-this.lastZ[c];this.lastX[c]=e,this.lastZ[c]=n;const u=Math.sqrt(l*l+h*h);if(u>1e-5&&s>1e-4){const S=Math.atan2(l,h);if(!this.hasYaw[c])this.yaw[c]=S,this.hasYaw[c]=1;else{let b=S-this.yaw[c];b=Math.atan2(Math.sin(b),Math.cos(b)),this.yaw[c]+=b*Math.min(1,s*12)}}if(s>1e-4){const S=Math.min(1.5,u/s/Math.max(.01,r));this.speed[c]+=(S-this.speed[c])*Math.min(1,s*8)}const f=this.recipe,d=this.speed[c];this.phaseAttr.array[c]+=u*f.stride+s*f.idle*(.4+.6*Math.min(1,d)),this.phaseAttr.needsUpdate=!0;const g=this.yaw[c],_=Math.cos(g),p=Math.sin(g),m=1+.12*a,x=1-.18*a,y=this.mesh.instanceMatrix.array,v=c*16;y[v]=_*m,y[v+1]=0,y[v+2]=-p*m,y[v+3]=0,y[v+4]=0,y[v+5]=x,y[v+6]=0,y[v+7]=0,y[v+8]=p*m,y[v+9]=0,y[v+10]=_*m,y[v+11]=0,y[v+12]=e,y[v+13]=f.y,y[v+14]=n,y[v+15]=1,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh&&this.writeGlow(c,e,n,g,this.phaseAttr.array[c]);const A=this.mesh.instanceColor.array;return A[c*3]=o.r,A[c*3+1]=o.g,A[c*3+2]=o.b,this.mesh.instanceColor.needsUpdate=!0,!0}remove(t){const e=this.indexById.get(t);if(e===void 0)return;this.indexById.delete(t),this.freeList.push(e);const n=this.mesh.instanceMatrix.array,s=e*16;if(n[s]=0,n[s+1]=0,n[s+2]=0,n[s+4]=0,n[s+5]=0,n[s+6]=0,n[s+8]=0,n[s+9]=0,n[s+10]=0,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh){const r=this.glowMesh,o=r.instanceMatrix.array;for(let a=0;a<this.glowPer;a++){const c=(e*this.glowPer+a)*16;o[c]=0,o[c+5]=0,o[c+10]=0}r.instanceMatrix.needsUpdate=!0}}clear(){this.indexById.clear(),this.freeList.length=0,this.mesh.count=0,this.mesh.instanceMatrix.needsUpdate=!0,this.glowMesh&&(this.glowMesh.count=0)}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose(),this.mesh.dispose(),this.glowMesh&&(this.glowMesh.geometry.dispose(),this.glowMesh.material.dispose(),this.glowMesh.dispose())}}class Fx{constructor(t,e=1024){Y(this,"meshes",[]);Y(this,"batches",new Map);Y(this,"idToBatch",new Map);Y(this,"dt",0);for(const n of Object.values(t)){const s=Io[n.meshRecipe]??Io.grunt,r=new Nx(n.id,n,s,e);this.batches.set(n.id,r),this.meshes.push(r.mesh),r.glowMesh&&this.meshes.push(r.glowMesh)}}update(t){this.dt=t}setShadows(t){for(const e of this.batches.values())e.mesh.castShadow=t}hpBarY(t){const e=this.batches.get(t);return(e?e.recipe.height+e.recipe.y:.7)+.12}upsert(t,e,n,s,r,o=0){const a=this.batches.get(e.id);a&&a.upsert(t,n,s,this.dt,e.speed,r,o)&&this.idToBatch.set(t,a)}syncActive(t){for(const[e,n]of this.idToBatch)t.has(e)||(n.remove(e),this.idToBatch.delete(e))}clear(){for(const t of this.batches.values())t.clear();this.idToBatch.clear()}dispose(){for(const t of this.batches.values())t.dispose();this.batches.clear(),this.idToBatch.clear(),this.meshes.length=0}}function Ox(){const i=[];for(const n of jt.query(Ue,Un,oe)){if(n.has(We))continue;const s=n.get(oe),r=n.get(dn),o=n.has(fn)?n.get(fn):null;i.push({id:n.id,defId:n.get(Ue).defId,x:s.x,z:s.z??s.y,hp:r.current,hpMax:r.max,status:o?{kind:o.kind,factor:o.factor}:null})}const t=[];for(const n of jt.query(hr,Un,oe)){const s=n.get(oe),r=n.get(ai),o=n.get(hr);t.push({id:n.id,x:s.x,z:s.z??s.y,dx:r.dx,dy:r.dy,visual:o.visual,radius:o.radius})}const e=[];for(const n of jt.query(Ee,oe)){const s=n.get(Ee),r=n.get(oe);let o=null,a=null;if(s.targetId!=null){const c=jt.getEntity(s.targetId);if(c&&c.has(oe)&&!c.has(We)){const l=c.get(oe);o=l.x,a=l.z??l.y}}e.push({id:n.id,defId:s.defId,x:r.x,z:r.z??r.y,tier:s.tier,recoil:s.recoil,targetX:o,targetZ:a})}return{generation:jt.generation,enemies:i,projectiles:t,towers:e}}const Bi=class Bi{constructor(t,e,n){Y(this,"fleet");Y(this,"hpBg");Y(this,"hpFg");Y(this,"projectiles");Y(this,"bombs");Y(this,"tracers");Y(this,"frostBolts");Y(this,"towers",new Map);Y(this,"sharedTowerMaterial");Y(this,"frostMaterial");Y(this,"tierGoldMaterial");Y(this,"tierRadiantMaterial");Y(this,"glowMaterial");Y(this,"tmpColor",new k);Y(this,"tmpMat4",new ee);Y(this,"tmpQuat",new Dn);Y(this,"tmpScale",new L);Y(this,"tmpVec",new L);Y(this,"tmpVec2",new L);Y(this,"tmpVec3",new L);Y(this,"UP_Y",new L(0,1,0));Y(this,"hpStops",[[1,new k(3858015)],[.6,new k(16436245)],[.3,new k(16486972)],[0,new k(15680580)]]);Y(this,"WHITE",new k(1,1,1));Y(this,"EMPTY_IDS",new Set);Y(this,"towerYaw",new Map);Y(this,"towerHoldYaw",new Map);Y(this,"towerIdleT",new Map);Y(this,"activeTowerEnts",new Set);Y(this,"activeEnemyIds",new Set);Y(this,"activeProjIds",new Set);Y(this,"activeTowerIds",new Map);Y(this,"prevEnemyMeta",new Map);Y(this,"prevEnemyHealth",new Map);Y(this,"prevProjMeta",new Map);Y(this,"enemyFlash",new Map);Y(this,"simTime",0);Y(this,"lastGeneration",-1);this.camera=e,this.particles=n,this.fleet=new Fx(Na,1024);const s=new gn(1,1);s.translate(.5,0,0),this.hpFg=new jn(s,new Ie({color:16777215}),2048),this.hpBg=new jn(new gn(1,1),new Ie({color:725024,transparent:!0,opacity:.85}),2048);for(const o of[this.hpFg,this.hpBg])o.mesh.castShadow=!1,o.mesh.receiveShadow=!1;this.projectiles=new jn(dx(.09),new Qt({color:4869719,metalness:.85,roughness:.35}),1024),this.bombs=new jn(px(),new Qt({vertexColors:!0,roughness:.5,metalness:.4}),1024),this.tracers=new jn(fx(.65),new Qt({emissive:16731418,emissiveIntensity:2.2,color:16769202,blending:on,transparent:!0,depthWrite:!1}),512),this.tracers.mesh.frustumCulled=!1,this.tracers.mesh.castShadow=!1,this.frostBolts=new jn(mx(.6),new Ie({color:16777215,transparent:!0,opacity:.95,blending:on,depthWrite:!1}),512),this.frostBolts.mesh.frustumCulled=!1,this.frostBolts.mesh.castShadow=!1,this.sharedTowerMaterial=new Qt({vertexColors:!0,roughness:.6,metalness:.18,flatShading:!0,envMapIntensity:1.1,bumpMap:Ao(128,22,2),bumpScale:.008}),this.frostMaterial=Pv(10147071),this.frostMaterial.vertexColors=!0,this.frostMaterial.flatShading=!0,this.tierGoldMaterial=new Qt({vertexColors:!0,metalness:.85,roughness:.32,flatShading:!0,envMapIntensity:1.4}),this.tierRadiantMaterial=new Qt({vertexColors:!0,metalness:.65,roughness:.28,flatShading:!0,envMapIntensity:1.2,emissive:16734751,emissiveIntensity:.45});for(const o of["cannon","sniper","bomber","frost"]){this.towers.set(o,new jn(_x(o),o==="frost"?this.frostMaterial:this.sharedTowerMaterial,256));for(let a=1;a<=2;a++){const c=xx(o,a);c&&this.towers.set(`${o}|${a}`,new jn(c,a===1?this.tierGoldMaterial:this.tierRadiantMaterial,256))}}this.glowMaterial=new Ie({color:16777215,transparent:!0,opacity:.85,blending:on,depthWrite:!1}),this.towers.set("glow",new jn(new Ke(.085,1),this.glowMaterial,256));const r=this.towers.get("glow");r.mesh.castShadow=!1,r.mesh.receiveShadow=!1,t.add(...this.fleet.meshes,this.hpBg.mesh,this.hpFg.mesh,this.projectiles.mesh,this.bombs.mesh,this.tracers.mesh,this.frostBolts.mesh,...[...this.towers.values()].map(o=>o.mesh))}hpColor(t){const e=this.hpStops;for(let n=0;n<e.length-1;n++){const s=e[n][0],r=e[n+1][0];if(t<=s&&t>=r){const o=s===r?0:(s-t)/(s-r);return this.tmpColor.copy(e[n][1]).lerp(e[n+1][1],o)}}return this.tmpColor.set(15680580)}turnToward(t,e,n){let s=e-t;return s=Math.atan2(Math.sin(s),Math.cos(s)),t+Math.max(-n,Math.min(n,s))}enemyColor(t,e){const n=new k(1,1,1);if(t.status){const r=t.status;if(r.kind==="slow")n.lerp(new k(.45,.85,1),Math.min(1,r.factor*.8));else if(r.kind==="burn"){const o=.5+.5*Math.sin(this.simTime*12+t.id);n.lerp(new k(1,.45,.15),.55*o)}}const s=this.enemyFlash.get(t.id)??0;return s>0&&n.lerp(new k(2,2,2),Math.min(1,s/.07)),n}renderBolt(t,e,n,s,r,o,a,c,l=!1){const h=this.tmpVec.set(s.dx,0,s.dy),u=h.length(),f=new L(n.x,r,n.z);let d=this.tmpQuat.identity(),g=.35;if(u>1e-4){h.normalize();const m=new L().crossVectors(this.UP_Y,h);m.lengthSq()>1e-6&&(m.normalize(),d=new Dn().setFromAxisAngle(m,Math.acos(Math.max(-1,Math.min(1,this.UP_Y.dot(h)))))),g=Math.min(1,Math.max(.3,u*.06))}let _=1,p=1;if(l){const m=Math.sin(this.simTime*41+e*3.7)*.5+.5;_=.75+m*.5,p=.7+m*.6}this.tmpScale.set(_,g,_),this.tmpMat4.compose(f,d,this.tmpScale),t.place(e,f,this.tmpMat4,this.tmpColor.setRGB(o*p,a*p,c*p))}resetBookkeeping(){this.prevEnemyMeta.clear(),this.prevEnemyHealth.clear(),this.prevProjMeta.clear(),this.enemyFlash.clear(),this.towerYaw.clear(),this.towerHoldYaw.clear(),this.towerIdleT.clear(),this.activeTowerEnts.clear()}update(t,e){this.simTime=e;const n=Ox();n.generation!==this.lastGeneration&&(this.lastGeneration=n.generation,this.resetBookkeeping());for(const[s,r]of this.enemyFlash){const o=r-t;o<=0?this.enemyFlash.delete(s):this.enemyFlash.set(s,o)}this.syncEnemies(n,t),this.syncProjectiles(n),this.syncTowers(n,t),this.hpBg.syncActive(this.activeEnemyIds),this.hpFg.syncActive(this.activeEnemyIds)}syncEnemies(t,e){var o;const n=this.camera.camera.quaternion,s=this.tmpVec2.set(1,0,0).applyQuaternion(n),r=this.tmpVec3.set(0,0,-1).applyQuaternion(n);this.fleet.update(e),this.activeEnemyIds.clear();for(const a of t.enemies){this.activeEnemyIds.add(a.id);const c=Na[a.defId],l=a.hp,h=this.prevEnemyHealth.get(a.id);h!==void 0&&l<h&&this.enemyFlash.set(a.id,.07),this.prevEnemyMeta.set(a.id,{x:a.x,z:a.z,r:c.color[0],g:c.color[1],b:c.color[2]}),this.prevEnemyHealth.set(a.id,l),this.fleet.upsert(a.id,c,a.x,a.z,this.enemyColor(a,c),(this.enemyFlash.get(a.id)??0)/.07);const u=Math.max(0,Math.min(1,l/Math.max(1,a.hpMax)));this.tmpVec.set(a.x,this.fleet.hpBarY(c.id),a.z).addScaledVector(r,.015),this.tmpScale.set(.64,.15,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpBg.place(a.id,this.tmpVec,this.tmpMat4,this.WHITE),this.tmpVec.addScaledVector(r,-.015).addScaledVector(s,-.25),this.tmpScale.set(Math.max(1e-4,.5*u),.07,1),this.tmpMat4.compose(this.tmpVec,n,this.tmpScale),this.hpFg.place(a.id,this.tmpVec,this.tmpMat4,this.hpColor(u)),((o=a.status)==null?void 0:o.kind)==="slow"&&this.particles.frostAura(a.x,a.z,e)}this.fleet.syncActive(this.activeEnemyIds);for(const[a,c]of this.prevEnemyMeta)this.activeEnemyIds.has(a)||(this.particles.enemyDeath(c.x,c.z,c.r,c.g,c.b),this.prevEnemyMeta.delete(a),this.prevEnemyHealth.delete(a),this.enemyFlash.delete(a))}syncProjectiles(t){this.activeProjIds.clear();for(const e of t.projectiles){this.activeProjIds.add(e.id);const n=e.z;switch(this.prevProjMeta.set(e.id,{x:e.x,z:n,visual:e.visual,radius:e.radius}),e.visual){case"bomb":{const s=this.simTime*6+e.id;this.tmpQuat.setFromAxisAngle(this.UP_Y,s);const r=new Dn().setFromAxisAngle(new L(0,0,1),Math.sin(s*.7)*.9);this.tmpQuat.premultiply(r),this.tmpScale.set(1,1,1),this.tmpVec.set(e.x,.5,n),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.bombs.place(e.id,this.tmpVec,this.tmpMat4,this.WHITE);break}case"bullet":this.renderBolt(this.tracers,e.id,{x:e.x,z:n},{dx:e.dx,dy:e.dy},.55,1.8,.38,.14);break;case"frost":this.renderBolt(this.frostBolts,e.id,{x:e.x,z:n},{dx:e.dx,dy:e.dy},.55,.55,.85,1,!0);break;default:this.projectiles.upsert(e.id,{x:e.x,y:.45,z:n},this.WHITE);break}this.particles.projectile(e.visual,e.id,e.x,n)}this.projectiles.syncActive(this.activeProjIds),this.bombs.syncActive(this.activeProjIds),this.tracers.syncActive(this.activeProjIds),this.frostBolts.syncActive(this.activeProjIds),this.particles.syncProjectiles(this.activeProjIds);for(const[e,n]of this.prevProjMeta)this.activeProjIds.has(e)||(this.particles.impact(n.visual,n.x,n.z,n.radius),this.prevProjMeta.delete(e))}syncTowers(t,e){for(const n of this.activeTowerIds.values())n.clear();this.activeTowerEnts.clear();for(const n of t.towers){const s=He[n.defId],r=s.meshRecipe,o=this.towers.get(r);if(!o)continue;const a=m=>{let x=this.activeTowerIds.get(m);x||(x=new Set,this.activeTowerIds.set(m,x)),x.add(n.id)};a(r);const c=n.x,l=n.z,u=1+n.tier*.06+n.recoil*.15;if(r==="frost"){this.tmpQuat.identity(),this.tmpVec.set(c,.02,l),this.tmpScale.set(u,u,u),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.activeTowerEnts.add(n.id);const m=1+n.tier*.14;if(this.tmpColor.setRGB(Math.min(1.5,s.color[0]*m),Math.min(1.5,s.color[1]*m),Math.min(1.5,s.color[2]*m)),o.place(n.id,{x:c,y:.02,z:l},this.tmpMat4,this.tmpColor),n.tier>0){const v=`${r}|${n.tier}`,A=this.towers.get(v);A&&(A.place(n.id,{x:c,y:.02,z:l},this.tmpMat4,this.WHITE),a(v))}const x=tu[r],y=this.towers.get("glow");if(x&&y){const v=.75+.25*Math.sin(this.simTime*3.1+n.id%7);this.tmpVec.set(x[0],x[1]*u+.02,x[2]);const A=v*(1+n.recoil*1.2);this.tmpScale.set(A,A,A),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.tmpColor.setRGB(Math.min(2,s.color[0]*1.6),Math.min(2,s.color[1]*1.6),Math.min(2,s.color[2]*1.6)),y.place(n.id,{x:c,y:.02,z:l},this.tmpMat4,this.tmpColor),a("glow")}continue}const f=n.targetX!=null;let d=this.towerYaw.get(n.id);if(f){const m=Math.atan2(n.targetX-c,n.targetZ-l);d===void 0&&(d=m),d=this.turnToward(d,m,Bi.TURN_RATE*e),this.towerHoldYaw.set(n.id,d),this.towerIdleT.set(n.id,0)}else{const m=(this.towerIdleT.get(n.id)??0)+e;this.towerIdleT.set(n.id,m);const x=this.towerHoldYaw.get(n.id)??0,y=Math.min(1,Math.max(0,(m-Bi.IDLE_HOLD)/.8)),v=x+Math.sin(this.simTime*1.25+n.id%10*.73)*.13*y;d=d===void 0?v:this.turnToward(d,v,Bi.TURN_RATE*e),this.towerHoldYaw.set(n.id,x)}this.towerYaw.set(n.id,d),this.tmpQuat.setFromAxisAngle(this.UP_Y,d),this.tmpVec.set(c,.02,l),this.tmpScale.set(u,u,u),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.activeTowerEnts.add(n.id);const g=1+n.tier*.14;if(this.tmpColor.setRGB(Math.min(1.5,s.color[0]*g),Math.min(1.5,s.color[1]*g),Math.min(1.5,s.color[2]*g)),o.place(n.id,{x:c,y:.02,z:l},this.tmpMat4,this.tmpColor),n.tier>0){const m=`${r}|${n.tier}`,x=this.towers.get(m);x&&(x.place(n.id,{x:c,y:.02,z:l},this.tmpMat4,this.WHITE),a(m))}const _=tu[r],p=this.towers.get("glow");if(_&&p){const m=.75+.25*Math.sin(this.simTime*3.1+n.id%7),x=1+n.recoil*1.6;this.tmpVec.set(_[0],_[1],_[2]).applyQuaternion(this.tmpQuat).multiplyScalar(u),this.tmpVec.x+=c,this.tmpVec.y+=.02,this.tmpVec.z+=l;const y=m*(1+n.recoil*1.2);this.tmpScale.set(y,y,y),this.tmpMat4.compose(this.tmpVec,this.tmpQuat,this.tmpScale),this.tmpColor.setRGB(Math.min(2,s.color[0]*1.6*x),Math.min(2,s.color[1]*1.6*x),Math.min(2,s.color[2]*1.6*x)),p.place(n.id,{x:c,y:.02,z:l},this.tmpMat4,this.tmpColor),a("glow")}}for(const[n,s]of this.towers)s.syncActive(this.activeTowerIds.get(n)??this.EMPTY_IDS);for(const n of[...this.towerYaw.keys()])this.activeTowerEnts.has(n)||(this.towerYaw.delete(n),this.towerHoldYaw.delete(n),this.towerIdleT.delete(n))}};Y(Bi,"IDLE_HOLD",2.5),Y(Bi,"TURN_RATE",9);let Pc=Bi;class Bx{constructor(t){Y(this,"scene");Y(this,"renderer");Y(this,"pipeline");Y(this,"threeScene");Y(this,"camera");Y(this,"particles");Y(this,"bg",new k(yd));Y(this,"simTime",0);Y(this,"lastFrame",0);Y(this,"maxLives",20);Y(this,"prevLives",20);Y(this,"flameOut",!1);Y(this,"placement");Y(this,"selection");Y(this,"entitySync");this.canvas=t,this.camera=new Z1(this.canvas)}async start(t="plain-01"){this.renderer=Ev(this.canvas),this.threeScene=new pd,this.threeScene.background=this.bg,this.threeScene.fog=$1(this.bg);const e=Tu[t]??pn().map;this.threeScene.add(q1(e.width/2,e.height/2)),Cv(this.renderer,this.threeScene,.35),this.pipeline=Tv(this.renderer,this.threeScene,this.camera.camera),this.scene=Y1(e),this.threeScene.add(this.scene.root),this.camera.focus(e.width/2,e.height/2),this.maxLives=Math.max(1,pn().lives),this.prevLives=this.maxLives,this.flameOut=!1,this.particles=new lx,this.scene.attachFx(this.particles),this.threeScene.add(...this.particles.meshes),this.entitySync=new Pc(this.threeScene,this.camera,this.particles),this.placement=new hx(this.threeScene,this.camera),this.selection=new ux(this.camera,this.canvas,this.particles),this.bindResize()}setHover(t,e){this.placement.updateHover(t,e)}clearHover(){this.placement.clearHover()}setPlacement(t){this.placement.setBuildMode(t)}clearPlacement(){this.placement.clearBuildMode()}setSelectedTile(t,e,n){this.selection.setSelected(t,e,n)}clearSelected(){this.selection.clearSelected()}spawnLevelPop(t,e){this.selection.spawnLevelPop(t,e)}bindResize(){const t=()=>{var s;const e=this.canvas.clientWidth||window.innerWidth,n=this.canvas.clientHeight||window.innerHeight;e<=0||n<=0||(this.camera.resize(e,n),this.renderer.setSize(e,n,!1),(s=this.pipeline)==null||s.setSize(e,n))};t(),new ResizeObserver(t).observe(this.canvas),window.addEventListener("resize",t)}renderFrame(){var h,u,f,d;const t=performance.now();this.lastFrame===0&&(this.lastFrame=t);const e=Math.min(.05,(t-this.lastFrame)/1e3);this.lastFrame=t,this.simTime+=e,this.entitySync.update(e,this.simTime),this.particles.update(e,this.camera.camera),this.placement.update(this.selection.getSelected()),this.selection.updateFloatPanel();const n=pn(),s=Math.max(0,Math.min(1,n.lives/this.maxLives)),r=this.scene.shrine,o=(h=this.scene.base.parent)==null?void 0:h.position;n.lives<this.prevLives&&o&&this.particles.burst(o.x,.5,o.z,2.5,.4,.35,.33,.38,8),this.prevLives=n.lives;const a=s>0,c=.85+.15*Math.sin(this.simTime*13)+.06*Math.sin(this.simTime*29);for(const g of r.flames)g.visible=a;if(a){const g=.35+.65*s;r.flames[0].scale.set(g,g*c,g),r.flames[1].scale.set(g,g*(2-c),g)}r.light.intensity=a?(1.6+.5*c)*(.25+.75*s):0;const l=r.crystal.material;if(l.emissiveIntensity=a?.25+1.15*s:0,this.scene.setShrineState(s),a?(this.flameOut=!1,r.crystal.rotation.z=0,r.crystal.position.y=r.crystalHomeY):this.flameOut||(this.flameOut=!0,r.crystal.rotation.z=.5,r.crystal.position.y=r.crystalBrokenY,o&&this.particles.burst(o.x,r.topY,o.z,4,.8,.6,.62,.7,24)),this.scene.base.rotation.y=this.simTime*1.4,a&&(this.scene.base.position.y=r.crystalHomeY+Math.sin(this.simTime*3)*.04),a&&Math.random()<e*4){const g=(u=this.scene.base.parent)==null?void 0:u.position;if(g){const _=Math.random()*Math.PI*2,p=.06+Math.random()*.14;this.particles.spawn(g.x+Math.cos(_)*p,r.topY-.3,g.z+Math.sin(_)*p,0,.65,0,.7,1,.85,.3)}}(d=(f=this.scene).update)==null||d.call(f,this.simTime),this.selection.updateTierBadges(),this.pipeline.render()}}const su=i=>{let t;const e=new Set,n=(l,h)=>{const u=typeof l=="function"?l(t):l;if(!Object.is(u,t)){const f=t;t=h??(typeof u!="object"||u===null)?u:Object.assign({},t,u),e.forEach(d=>d(t,f))}},s=()=>t,a={setState:n,getState:s,getInitialState:()=>c,subscribe:l=>(e.add(l),()=>e.delete(l))},c=t=i(n,s,a);return a},zx=i=>i?su(i):su;let so=null;const kx={onStartWave:()=>{},onSelectBuildTower:()=>{},onConfirmBuild:()=>{},onCloseFloat:()=>{},onSpeed:()=>{},onUpgrade:()=>{},onSell:()=>{},onCycleTarget:()=>{},onUpgradeHover:()=>{},onRestart:()=>{}},fe=zx((i,t)=>({gold:200,lives:20,waveIndex:0,betweenWaves:!0,gameOver:!1,speed:1,buildMenu:null,selected:null,message:"",handlers:kx,bindHandlers:e=>i({handlers:e}),setStats:(e,n,s,r,o)=>i({gold:e,lives:n,waveIndex:s,betweenWaves:r,gameOver:o}),setSpeed:e=>{i({speed:e}),t().handlers.onSpeed(e)},setBuildMenu:e=>i({buildMenu:e}),setSelected:e=>i({selected:e}),setMessage:e=>{so&&clearTimeout(so),i({message:e}),e&&(so=setTimeout(()=>{so=null,i({message:""})},1600))},startWave:()=>t().handlers.onStartWave(),selectBuildTower:e=>t().handlers.onSelectBuildTower(e),confirmBuild:()=>t().handlers.onConfirmBuild(),closeFloat:()=>t().handlers.onCloseFloat(),upgrade:()=>t().handlers.onUpgrade(),sell:()=>t().handlers.onSell(),cycleTarget:()=>t().handlers.onCycleTarget(),restart:()=>t().handlers.onRestart()}));var Lo,De,Ia,ru,Ic=Object.is,Lc=0,Ad=[],Dc=[],Pe=ve,ou=Pe.__b,au=Pe.__r,cu=Pe.diffed,lu=Pe.__c,hu=Pe.unmount,uu=Pe.__;function Cd(i,t){Pe.__h&&Pe.__h(De,i,Lc||t),Lc=0;var e=De.__H||(De.__H={__:[],__h:[]});return i>=e.__.length&&e.__.push({}),e.__[i]}function Rd(i){return Lc=1,Hx(Pd,i)}function Hx(i,t,e){var n=Cd(Lo++,2);if(n.t=i,!n.__c&&(n.__=[Pd(void 0,t),function(r){var o=(n.__N||n.__)[0],a=n.t(o,r);Ic(o,a)||(n.__N=[a,n.__[1]],n.__c.setState({}))}],n.__c=De,!De.__f)){De.__f=!0;var s=De.shouldComponentUpdate;De.shouldComponentUpdate=function(r,o,a){var c=this.__H;if(!c)return!0;var l=!1,h=this.props!=r;if(c.__.some(function(f){f.__N&&(l=!0,Ic(f.__[0],f.__N[0])||(h=!0))}),s){var u=s.call(this,r,o,a);return l?u||h:u}return!l||h}}return n.__}function Uc(i,t){var e=Cd(Lo++,3);!Pe.__s&&Wx(e.__H,t)&&(e.__P=!0,e.__=i,e.u=t,De.__H.__h.push(e))}function Gx(){var i;do{for(;i=Dc.shift();)try{lr(i)}catch(e){Pe.__e(e,{__:(i=i.__P)&&i.__v})}for(;i=Ad.shift();){var t=i.__H;if(i.__P&&t)try{t.__h.some(lr),t.__h.some(Nc),t.__h=[]}catch(e){t.__h=[],Pe.__e(e,i.__v)}}}while(Dc.length)}Pe.__b=function(i){De=null,ou&&ou(i)},Pe.__=function(i,t){i&&t.__k&&t.__k.__m&&(i.__m=t.__k.__m),uu&&uu(i,t)},Pe.__r=function(i){au&&au(i),Lo=0;var t=(De=i.__c).__H;t&&(Ia==De?De.__h=[]:(t.__h.some(lr),t.__h.some(Nc),Lo=0),t.__h=[],t.__.some(function(e){e.__N&&(e.__=e.__N),e.u=e.__N=void 0})),Ia=De},Pe.diffed=function(i){cu&&cu(i);var t=i.__c;t&&t.__H&&(t.__H.__h.length&&fu(Ad.push(t)),t.__H.__.some(function(e){e.u&&(e.__H=e.u)})),Ia=De=null},Pe.__c=function(i,t){t.some(function(e){try{e.__h.some(lr),e.__h=e.__h.filter(function(n){return!n.__||Nc(n)})}catch(n){e.__h=[function(){throw n}]}}),lu&&lu(i,t)},Pe.unmount=function(i){hu&&hu(i);var t,e,n=i.__c;n&&n.__H&&(n.__H.__.some(function(s){try{if(s.__P&&s.__c){if(e===void 0){for(e=i.__;e&&(!e.__c||!e.__c.__P);)e=e.__;e=e&&e.__c}s.__P=e,fu(Dc.push(s))}else lr(s)}catch(r){t=r}}),n.__H=void 0,t&&Pe.__e(t,n.__v))};var du=typeof requestAnimationFrame=="function";function Vx(i){var t,e=function(){clearTimeout(n),du&&cancelAnimationFrame(t),setTimeout(i)},n=setTimeout(e,35);du&&(t=requestAnimationFrame(e))}function fu(i){i!=1&&ru==Pe.requestAnimationFrame||((ru=Pe.requestAnimationFrame)||Vx)(Gx)}function lr(i){var t=De,e=i.__c;typeof e=="function"&&(i.__c=void 0,e()),De=t}function Nc(i){var t=De;i.__c=i.__(),De=t}function Wx(i,t){return!i||i.length!=t.length||t.some(function(e,n){return!Ic(e,i[n])})}function Pd(i,t){return typeof t=="function"?t(i):t}function Xx(i,t){if(Object.is(i,t))return!0;if(typeof i!="object"||i===null||typeof t!="object"||t===null)return!1;const e=Object.keys(i),n=Object.keys(t);if(e.length!==n.length)return!1;for(let s=0;s<e.length;s++){const r=e[s];if(!Object.is(i[r],t[r]))return!1}return!0}function xn(i){const[t,e]=Rd(()=>i(fe.getState()));return Uc(()=>fe.subscribe(()=>{const s=i(fe.getState());e(r=>Xx(r,s)?r:s)}),[]),t}function pu(i){return`rgb(${Math.round(i[0]*255)}, ${Math.round(i[1]*255)}, ${Math.round(i[2]*255)})`}function Yx(){var A;const[i,t]=Rd(!1),e=xn(S=>({gold:S.gold,lives:S.lives,waveIndex:S.waveIndex,betweenWaves:S.betweenWaves,gameOver:S.gameOver})),n=xn(S=>({speed:S.speed,buildMenu:S.buildMenu,selected:S.selected,message:S.message})),s=xn(S=>S.startWave),r=xn(S=>S.selectBuildTower),o=xn(S=>S.confirmBuild),a=xn(S=>S.closeFloat),c=xn(S=>S.setSpeed),l=xn(S=>S.upgrade),h=xn(S=>S.sell),u=xn(S=>S.cycleTarget),f=xn(S=>S.handlers.onUpgradeHover),d=xn(S=>S.restart),g=n.selected,_=n.buildMenu,p=!!(g||_),m=e.betweenWaves&&!e.gameOver,x=Object.values(He),y=_?He[_.previewDefId]:null,v=y?e.gold>=y.cost:!1;return Uc(()=>{const S=b=>{if(b.target instanceof HTMLInputElement||b.target instanceof HTMLTextAreaElement)return;const R=fe.getState();if(b.key>="1"&&b.key<="9"&&R.buildMenu){const M=Number(b.key)-1;M<x.length&&(b.preventDefault(),r(x[M].id))}else b.key==="Enter"&&R.buildMenu?(b.preventDefault(),o()):b.key===" "||b.code==="Space"?R.betweenWaves&&!R.gameOver&&(b.preventDefault(),s()):(b.key==="t"||b.key==="T")&&R.selected?(b.preventDefault(),u()):b.key==="Escape"&&(R.buildMenu||R.selected)&&(b.preventDefault(),a())};return window.addEventListener("keydown",S),()=>window.removeEventListener("keydown",S)},[]),Uc(()=>{if(!i)return;const S=b=>{b.key==="Escape"&&(b.preventDefault(),t(!1))};return window.addEventListener("keydown",S),()=>window.removeEventListener("keydown",S)},[i]),at(Xi,{children:[at("div",{className:"hud-shell",children:[at("div",{className:"hud-top",children:[at("div",{id:"stats",className:"glass-pill",children:[at("div",{className:"stat-item stat-gold",title:"Gold",children:[at("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"currentColor",children:[at("circle",{cx:"12",cy:"12",r:"9",opacity:"0.25"}),at("circle",{cx:"12",cy:"12",r:"7",fill:"none",stroke:"currentColor",strokeWidth:"2.2"}),at("path",{d:"M12 8v8M9.5 10.5c0-1 1.1-1.5 2.5-1.5s2.5.5 2.5 1.5-1.1 1.5-2.5 1.5-2.5.5-2.5 1.5 1.1 1.5 2.5 1.5 2.5-.5 2.5-1.5",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round"})]}),at("span",{children:e.gold})]}),at("div",{className:"stat-divider"}),at("div",{className:`stat-item stat-lives ${e.lives<=5?"low":""}`,title:"Lives",children:[at("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"currentColor",children:at("path",{d:"M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"})}),at("span",{children:e.lives})]}),at("div",{className:"stat-divider"}),at("div",{className:"stat-item stat-wave",title:"Wave",children:[at("svg",{className:"stat-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round",children:at("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"})}),at("span",{children:["Wave ",e.waveIndex]})]})]}),at("div",{id:"speedcontrols",className:"glass-pill","aria-label":"Simulation speed",children:[1,2,3].map(S=>at("button",{type:"button",className:`speed-btn ${S===n.speed?"selected":""}`,onClick:()=>c(S),children:[S,"x"]},S))})]}),at("div",{id:"status",children:n.message}),at("div",{className:"hud-bottom",children:at("button",{id:"nextwave",type:"button",className:m?"":"hidden",onClick:()=>s(),children:[at("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"currentColor",children:at("path",{d:"M8 5v14l11-7z"})}),at("span",{children:e.waveIndex===0?"Start Wave 1":`Next Wave (${e.waveIndex+1})`})]})})]}),at("div",{id:"floatpanel",className:p?"":"hidden",children:[g&&at(Xi,{children:[at("div",{className:"fp-card",children:[at("div",{className:"fp-header",children:[at("span",{className:"fp-title",children:((A=He[g.defId])==null?void 0:A.displayName)??g.defId}),at("div",{className:"fp-header-right",children:[at("span",{className:"fp-tier",children:g.nextCost!=null?`LV ${g.tier+1}`:"MAX"}),at("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>a(),children:"✕"})]})]}),g.nextCost!=null?at("div",{className:"fp-stats-grid",children:[at("span",{className:"fp-stat-label",children:"Range"}),at("span",{className:"fp-stat-cur",children:g.range.toFixed(1)}),at("span",{className:"fp-stat-arrow",children:"→"}),at("span",{className:"fp-stat-next",children:g.nextRange.toFixed(1)}),at("span",{className:"fp-stat-label",children:"Damage"}),at("span",{className:"fp-stat-cur",children:Math.round(g.damage)}),at("span",{className:"fp-stat-arrow",children:"→"}),at("span",{className:"fp-stat-next",children:Math.round(g.nextDamage)})]}):at("div",{className:"fp-stats-grid is-max",children:[at("span",{className:"fp-stat-label",children:"Range"}),at("span",{className:"fp-stat-cur",children:g.range.toFixed(1)}),at("span",{className:"fp-stat-label",children:"Damage"}),at("span",{className:"fp-stat-cur",children:Math.round(g.damage)})]}),at("button",{type:"button",className:"fp-target",onClick:()=>u(),children:["Target: ",at("strong",{children:g.targeting})]}),at("div",{className:"fp-buttons",children:[g.nextCost!=null?at("button",{type:"button",className:`upgrade ${e.gold>=g.nextCost?"can":"cant"}`,onMouseEnter:()=>f(!0),onMouseLeave:()=>f(!1),onClick:()=>l(),children:["Upgrade (",g.nextCost,"g)"]}):at("button",{type:"button",className:"max",disabled:!0,children:"Max Tier"}),at("button",{type:"button",className:"sell",onClick:()=>h(),children:["Sell (+",g.refund,"g)"]})]})]}),at("div",{className:"fp-arrow"})]}),!g&&_&&y&&at(Xi,{children:[at("div",{className:"fp-card",children:[at("div",{className:"fp-header",children:[at("span",{className:"fp-title",children:"Build Tower"}),at("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>a(),children:"✕"})]}),at("div",{className:"fp-build-grid",children:x.map((S,b)=>{const R=e.gold>=S.cost,M=S.id===_.previewDefId;return at("button",{type:"button",className:`fp-tower-opt ${M?"selected":""} ${R?"":"unaffordable"}`,onClick:()=>r(S.id),children:[at("span",{className:"hotkey-badge",children:b+1}),at("span",{className:"fp-opt-top",children:[at("span",{className:"tower-swatch",style:{color:pu(S.color),backgroundColor:pu(S.color)}}),at("span",{children:S.displayName})]}),at("span",{className:"fp-opt-cost",children:[S.cost,"g"]})]},S.id)})}),at("div",{className:"fp-buttons",children:at("button",{type:"button",className:`confirm-build ${v?"can":"cant"}`,disabled:!v,onClick:()=>o(),children:v?`Build ${y.displayName} (${y.cost}g)`:`Need ${y.cost}g`})})]}),at("div",{className:"fp-arrow"})]})]}),at("button",{id:"privacylink",type:"button",onClick:()=>t(!0),children:"Privacy"}),i&&at("div",{id:"privacy-overlay",onClick:()=>t(!1),children:at("div",{className:"privacy-card",role:"dialog","aria-modal":"true","aria-label":"Privacy Policy",onClick:S=>S.stopPropagation(),children:[at("div",{className:"privacy-header",children:[at("span",{className:"privacy-title",children:"Privacy Policy"}),at("button",{type:"button",className:"fp-close","aria-label":"Close",onClick:()=>t(!1),children:"✕"})]}),at("div",{className:"privacy-body",children:[at("h3",{children:"1. General Information & Controller"}),at("p",{children:"Protecting your personal data is a top priority for us. This browser game is a purely private hobby project with no commercial intent. The operator does not actively collect any personal data such as names or email addresses."}),at("p",{children:["Responsible for this website: Chrizz",at("br",{}),"Email: ",at("a",{href:"mailto:trsatoshi@gmail.com",children:"trsatoshi@gmail.com"})]}),at("h3",{children:"2. Hosting (Vercel)"}),at("p",{children:"This website is hosted via the service provider Vercel Inc. (440 N Barranca Ave #4133, Covina, CA 91723, USA)."}),at("p",{children:"When you access this game, Vercel's web server automatically collects technically necessary connection data (server log files), including your IP address, the time of access, and information about your browser and operating system. This processing is technically required to deliver the game to you safely and reliably (legal basis: Art. 6(1)(f) GDPR – legitimate interest in the secure provision of the website)."}),at("p",{children:["Vercel also processes data in the USA and is certified under the EU-US Data Privacy Framework, ensuring an adequate level of data protection. Further information can be found in the"," ",at("a",{href:"https://vercel.com/legal/privacy-policy",target:"_blank",rel:"noopener noreferrer",children:"Vercel Privacy Policy"}),"."]}),at("h3",{children:"3. Web Analytics (Vercel Web Analytics)"}),at("p",{children:"To understand how often the game is accessed and on which devices it is played, this website uses Vercel Web Analytics (provided by Vercel Inc.)."}),at("p",{children:["Vercel Web Analytics does not use cookies and does not store persistent identifiers on your device. Instead, an anonymous hash is generated from the technical data of your request (such as IP address and browser information), which is automatically discarded after 24 hours. As a result, visitors cannot be recognized or tracked across multiple days or across different websites. Only aggregated, anonymous statistics are collected (e.g., page views, approximate location at the country level, device type, and browser). This processing is based on our legitimate interest in the statistical analysis and improvement of this hobby project (Art. 6(1)(f) GDPR). More details can be found in the"," ",at("a",{href:"https://vercel.com/legal/privacy-policy#web-analytics",target:"_blank",rel:"noopener noreferrer",children:"Vercel Analytics Privacy Documentation"}),"."]}),at("h3",{children:"4. Local Storage"}),at("p",{children:"If game progress or settings are saved, this happens exclusively locally in your own browser (Local Storage). This data never leaves your device and cannot be viewed by us."}),at("h3",{children:"5. Your Rights"}),at("p",{children:["In principle, you have the right to access, rectification, erasure, restriction of processing, data portability, withdrawal of consent, and objection. If you believe that the processing of your data violates data protection law, you can lodge a complaint with the Austrian Data Protection Authority (Österreichische Datenschutzbehörde, Barichgasse 40–42, 1030 Vienna,"," ",at("a",{href:"mailto:dsb@dsb.gv.at",children:"dsb@dsb.gv.at"}),")."]})]})]})}),e.gameOver&&at("div",{id:"gameover",children:at("div",{className:"gameover-card",children:[at("div",{className:"gameover-title",children:"Defeat"}),at("div",{className:"gameover-sub",children:["Your shrine fell on Wave ",e.waveIndex]}),at("button",{id:"restart",type:"button",onClick:()=>d(),children:"Play Again"})]})})]})}const La="plain-01";async function qx(){const i=document.createElement("canvas");document.getElementById("app").appendChild(i);let t=wl(La,{gold:200,lives:20});Oa(t);const e=new Bx(i);await e.start(La);let n=null,s=null,r=null,o="cannon";function a(){const g=He[o];if(g&&t.gold>=g.cost)return g.id;const _=Object.values(He).find(p=>t.gold>=p.cost);return _?_.id:"cannon"}function c(){n=null,s=null,r=null,e.clearPlacement(),e.clearSelected(),e.clearHover(),fe.getState().setSelected(null),fe.getState().setBuildMenu(null)}const l={onStartWave:()=>{t.betweenWaves&&(Sl(t),h())},onSelectBuildTower:g=>{!r||!He[g]||(o=g,r={...r,previewDefId:g},fe.getState().setBuildMenu(r),e.setSelectedTile(r.col,r.row,He[g].range))},onConfirmBuild:()=>{if(!r)return;const{col:g,row:_,previewDefId:p}=r,m=af(pn(),g,_,p);if(!m.ok){fe.getState().setMessage(mu(m.reason));return}o=p,c(),fe.getState().setMessage(`${He[p].displayName} built.`)},onCloseFloat:()=>{c(),fe.getState().setMessage("")},onSpeed:g=>rf(g),onRestart:f,onUpgrade:()=>{if(n){const g=cf(t,n);if(!g.ok)fe.getState().setMessage(mu(g.reason));else{h();const _=n.get(Ee);s&&e.spawnLevelPop(s.col,s.row),fe.getState().setMessage(`Upgraded to Lv ${_.tier+1}!`)}}},onSell:()=>{n&&(lf(t,n),c(),fe.getState().setMessage("Tower sold."))},onCycleTarget:()=>{n&&(of(n),h())},onUpgradeHover:g=>{var _;if(s&&n){const p=n.get(Ee),m=(_=fe.getState().selected)==null?void 0:_.nextRange;e.setSelectedTile(s.col,s.row,g&&m!=null?m:p.range)}}};function h(){var S,b,R;if(!n||!n.has(Ee))return;const g=n.get(Ee),_=He[g.defId],p=(S=_.upgradeTiers)==null?void 0:S[g.tier],m=p?p.cost:null,x=p?g.range*p.rangeMultiplier:null,y=p?g.damage*p.damageMultiplier:null;let v=_.cost;for(let M=0;M<g.tier;M++)v+=((R=(b=_.upgradeTiers)==null?void 0:b[M])==null?void 0:R.cost)??0;const A=Math.floor(v*(t.betweenWaves?1:.7));fe.getState().setSelected({defId:g.defId,tier:g.tier,targeting:g.targeting??"first",range:g.range,damage:g.damage,nextCost:m,nextRange:x,nextDamage:y,refund:A}),s&&e.setSelectedTile(s.col,s.row,g.range)}fe.getState().bindHandlers(l),Vd(at(Yx,{}),document.getElementById("hud")),e.camera.onHover=g=>{r||e.setHover(g.clientX,g.clientY)};function u(g){g.onWaveCleared=()=>{const _=sf(g);g.gold+=_,g.onGoldChange(g.gold),h(),fe.getState().setMessage(`Wave ${g.waveIndex} cleared! +${_}g bonus.`)}}u(t),e.camera.onTap=g=>{var v;const _=e.camera.pickGrid(g.clientX,g.clientY);if(!_){c();return}const p=Math.floor(_.x),m=Math.floor(_.y),x=Vc(p,m);if(x){r=null,fe.getState().setBuildMenu(null),e.clearPlacement(),e.clearHover(),n=x,s={col:p,row:m};const A=x.get(Ee);h(),fe.getState().setMessage(`${((v=He[A.defId])==null?void 0:v.displayName)??A.defId} (Lv ${A.tier+1}) selected.`);return}if(Gc(pn(),p,m)){if(r&&r.col===p&&r.row===m){c(),fe.getState().setMessage("");return}n=null,s=null,fe.getState().setSelected(null);const A=a();r={col:p,row:m,previewDefId:A},fe.getState().setBuildMenu(r),e.setHover(g.clientX,g.clientY),e.setSelectedTile(p,m,He[A].range),fe.getState().setMessage("");return}const y=!!(n||r);c(),fe.getState().setMessage(y?"":"Cannot build there."),e.setHover(g.clientX,g.clientY)};function f(){Pu(),Zd(),t=wl(La,{gold:200,lives:20}),Oa(t),u(t),o="cannon",c(),fe.getState().setMessage(""),fe.getState().setStats(t.gold,t.lives,t.waveIndex,t.betweenWaves,!1),El(t,()=>e.renderFrame())}El(t,()=>e.renderFrame());const d=()=>{const g=fe.getState(),_=t.lives<=0;(g.gold!==t.gold||g.lives!==t.lives||g.waveIndex!==t.waveIndex||g.betweenWaves!==t.betweenWaves||g.gameOver!==_)&&g.setStats(t.gold,t.lives,t.waveIndex,t.betweenWaves,_),requestAnimationFrame(d)};d(),window.tdg={ctx:t,game:e,startWave:Sl,getContext:pn,useUI:fe}}qx();function mu(i){switch(i){case"not-enough-gold":return"Not enough gold.";case"invalid-tile":return"Cannot build there.";case"occupied":return"Tile occupied.";case"max-tier":return"Already at max tier.";default:return""}}
