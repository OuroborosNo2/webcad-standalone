"use strict";Object.defineProperty(exports,Symbol.toStringTag,{value:"Module"});const Z=require("@mlightcad/three-renderer"),gn=require("three"),mn=require("three/examples/jsm/lines/LineMaterial.js"),hn=require("three/examples/jsm/lines/LineSegments2.js"),g=require("@mlightcad/data-model"),m=require("@mlightcad/cad-simple-viewer"),_t=require("./cad-html-plugin-register.umd.cjs");function pn(e){const t=Object.create(null,{[Symbol.toStringTag]:{value:"Module"}});if(e){for(const n in e)if(n!=="default"){const r=Object.getOwnPropertyDescriptor(e,n);Object.defineProperty(t,n,r.get?r:{enumerable:!0,get:()=>e[n]})}}return t.default=e,Object.freeze(t)}const z=pn(gn),ae=2;var C=Uint8Array,$=Uint16Array,gt=Int32Array,Ee=new C([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Le=new C([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Ve=new C([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ft=function(e,t){for(var n=new $(31),r=0;r<31;++r)n[r]=t+=1<<e[r-1];for(var a=new gt(n[30]),r=1;r<30;++r)for(var o=n[r];o<n[r+1];++o)a[o]=o-n[r]<<5|r;return{b:n,r:a}},Bt=Ft(Ee,2),Ht=Bt.b,je=Bt.r;Ht[28]=258,je[258]=28;var Ot=Ft(Le,0),vn=Ot.b,bt=Ot.r,Ge=new $(32768);for(var A=0;A<32768;++A){var re=(A&43690)>>1|(A&21845)<<1;re=(re&52428)>>2|(re&13107)<<2,re=(re&61680)>>4|(re&3855)<<4,Ge[A]=((re&65280)>>8|(re&255)<<8)>>1}var q=(function(e,t,n){for(var r=e.length,a=0,o=new $(t);a<r;++a)e[a]&&++o[e[a]-1];var i=new $(t);for(a=1;a<t;++a)i[a]=i[a-1]+o[a-1]<<1;var s;if(n){s=new $(1<<t);var l=15-t;for(a=0;a<r;++a)if(e[a])for(var c=a<<4|e[a],d=t-e[a],u=i[e[a]-1]++<<d,f=u|(1<<d)-1;u<=f;++u)s[Ge[u]>>l]=c}else for(s=new $(r),a=0;a<r;++a)e[a]&&(s[a]=Ge[i[e[a]-1]++]>>15-e[a]);return s}),oe=new C(288);for(var A=0;A<144;++A)oe[A]=8;for(var A=144;A<256;++A)oe[A]=9;for(var A=256;A<280;++A)oe[A]=7;for(var A=280;A<288;++A)oe[A]=8;var ye=new C(32);for(var A=0;A<32;++A)ye[A]=5;var wn=q(oe,9,0),bn=q(oe,9,1),yn=q(ye,5,0),An=q(ye,5,1),Fe=function(e){for(var t=e[0],n=1;n<e.length;++n)e[n]>t&&(t=e[n]);return t},K=function(e,t,n){var r=t/8|0;return(e[r]|e[r+1]<<8)>>(t&7)&n},Be=function(e,t){var n=t/8|0;return(e[n]|e[n+1]<<8|e[n+2]<<16)>>(t&7)},mt=function(e){return(e+7)/8|0},Ie=function(e,t,n){return(t==null||t<0)&&(t=0),(n==null||n>e.length)&&(n=e.length),new C(e.subarray(t,n))},xn=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],X=function(e,t,n){var r=new Error(t||xn[e]);if(r.code=e,Error.captureStackTrace&&Error.captureStackTrace(r,X),!n)throw r;return r},kn=function(e,t,n,r){var a=e.length,o=0;if(!a||t.f&&!t.l)return n||new C(0);var i=!n,s=i||t.i!=2,l=t.i;i&&(n=new C(a*3));var c=function(pe){var ve=n.length;if(pe>ve){var de=new C(Math.max(ve*2,pe));de.set(n),n=de}},d=t.f||0,u=t.p||0,f=t.b||0,h=t.l,w=t.d,p=t.m,y=t.n,U=a*8;do{if(!h){d=K(e,u,1);var N=K(e,u+1,3);if(u+=3,N)if(N==1)h=bn,w=An,p=9,y=5;else if(N==2){var O=K(e,u,31)+257,L=K(e,u+10,15)+4,b=O+K(e,u+5,31)+1;u+=14;for(var v=new C(b),I=new C(19),M=0;M<L;++M)I[Ve[M]]=K(e,u+M*3,7);u+=L*3;for(var F=Fe(I),ne=(1<<F)-1,V=q(I,F,1),M=0;M<b;){var D=V[K(e,u,ne)];u+=D&15;var E=D>>4;if(E<16)v[M++]=E;else{var T=0,x=0;for(E==16?(x=3+K(e,u,3),u+=2,T=v[M-1]):E==17?(x=3+K(e,u,7),u+=3):E==18&&(x=11+K(e,u,127),u+=7);x--;)v[M++]=T}}var R=v.subarray(0,O),P=v.subarray(O);p=Fe(R),y=Fe(P),h=q(R,p,1),w=q(P,y,1)}else X(1);else{var E=mt(u)+4,H=e[E-4]|e[E-3]<<8,_=E+H;if(_>a){l&&X(0);break}s&&c(f+H),n.set(e.subarray(E,_),f),t.b=f+=H,t.p=u=_*8,t.f=d;continue}if(u>U){l&&X(0);break}}s&&c(f+131072);for(var he=(1<<p)-1,Y=(1<<y)-1,Q=u;;Q=u){var T=h[Be(e,u)&he],j=T>>4;if(u+=T&15,u>U){l&&X(0);break}if(T||X(2),j<256)n[f++]=j;else if(j==256){Q=u,h=null;break}else{var G=j-254;if(j>264){var M=j-257,k=Ee[M];G=K(e,u,(1<<k)-1)+Ht[M],u+=k}var J=w[Be(e,u)&Y],le=J>>4;J||X(3),u+=J&15;var P=vn[le];if(le>3){var k=Le[le];P+=Be(e,u)&(1<<k)-1,u+=k}if(u>U){l&&X(0);break}s&&c(f+131072);var ce=f+G;if(f<P){var Ae=o-P,xe=Math.min(P,ce);for(Ae+f<0&&X(3);f<xe;++f)n[f]=r[Ae+f]}for(;f<ce;++f)n[f]=n[f-P]}}t.l=h,t.p=Q,t.b=f,t.f=d,h&&(d=1,t.m=p,t.d=w,t.n=y)}while(!d);return f!=n.length&&i?Ie(n,0,f):n.subarray(0,f)},ee=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8},we=function(e,t,n){n<<=t&7;var r=t/8|0;e[r]|=n,e[r+1]|=n>>8,e[r+2]|=n>>16},He=function(e,t){for(var n=[],r=0;r<e.length;++r)e[r]&&n.push({s:r,f:e[r]});var a=n.length,o=n.slice();if(!a)return{t:Dt,l:0};if(a==1){var i=new C(n[0].s+1);return i[n[0].s]=1,{t:i,l:1}}n.sort(function(_,O){return _.f-O.f}),n.push({s:-1,f:25001});var s=n[0],l=n[1],c=0,d=1,u=2;for(n[0]={s:-1,f:s.f+l.f,l:s,r:l};d!=a-1;)s=n[n[c].f<n[u].f?c++:u++],l=n[c!=d&&n[c].f<n[u].f?c++:u++],n[d++]={s:-1,f:s.f+l.f,l:s,r:l};for(var f=o[0].s,r=1;r<a;++r)o[r].s>f&&(f=o[r].s);var h=new $(f+1),w=$e(n[d-1],h,0);if(w>t){var r=0,p=0,y=w-t,U=1<<y;for(o.sort(function(O,L){return h[L.s]-h[O.s]||O.f-L.f});r<a;++r){var N=o[r].s;if(h[N]>t)p+=U-(1<<w-h[N]),h[N]=t;else break}for(p>>=y;p>0;){var E=o[r].s;h[E]<t?p-=1<<t-h[E]++-1:++r}for(;r>=0&&p;--r){var H=o[r].s;h[H]==t&&(--h[H],++p)}w=t}return{t:new C(h),l:w}},$e=function(e,t,n){return e.s==-1?Math.max($e(e.l,t,n+1),$e(e.r,t,n+1)):t[e.s]=n},yt=function(e){for(var t=e.length;t&&!e[--t];);for(var n=new $(++t),r=0,a=e[0],o=1,i=function(l){n[r++]=l},s=1;s<=t;++s)if(e[s]==a&&s!=t)++o;else{if(!a&&o>2){for(;o>138;o-=138)i(32754);o>2&&(i(o>10?o-11<<5|28690:o-3<<5|12305),o=0)}else if(o>3){for(i(a),--o;o>6;o-=6)i(8304);o>2&&(i(o-3<<5|8208),o=0)}for(;o--;)i(a);o=1,a=e[s]}return{c:n.subarray(0,r),n:t}},be=function(e,t){for(var n=0,r=0;r<t.length;++r)n+=e[r]*t[r];return n},Ut=function(e,t,n){var r=n.length,a=mt(t+2);e[a]=r&255,e[a+1]=r>>8,e[a+2]=e[a]^255,e[a+3]=e[a+1]^255;for(var o=0;o<r;++o)e[a+o+4]=n[o];return(a+4+r)*8},At=function(e,t,n,r,a,o,i,s,l,c,d){ee(t,d++,n),++a[256];for(var u=He(a,15),f=u.t,h=u.l,w=He(o,15),p=w.t,y=w.l,U=yt(f),N=U.c,E=U.n,H=yt(p),_=H.c,O=H.n,L=new $(19),b=0;b<N.length;++b)++L[N[b]&31];for(var b=0;b<_.length;++b)++L[_[b]&31];for(var v=He(L,7),I=v.t,M=v.l,F=19;F>4&&!I[Ve[F-1]];--F);var ne=c+5<<3,V=be(a,oe)+be(o,ye)+i,D=be(a,f)+be(o,p)+i+14+3*F+be(L,I)+2*L[16]+3*L[17]+7*L[18];if(l>=0&&ne<=V&&ne<=D)return Ut(t,d,e.subarray(l,l+c));var T,x,R,P;if(ee(t,d,1+(D<V)),d+=2,D<V){T=q(f,h,0),x=f,R=q(p,y,0),P=p;var he=q(I,M,0);ee(t,d,E-257),ee(t,d+5,O-1),ee(t,d+10,F-4),d+=14;for(var b=0;b<F;++b)ee(t,d+3*b,I[Ve[b]]);d+=3*F;for(var Y=[N,_],Q=0;Q<2;++Q)for(var j=Y[Q],b=0;b<j.length;++b){var G=j[b]&31;ee(t,d,he[G]),d+=I[G],G>15&&(ee(t,d,j[b]>>5&127),d+=j[b]>>12)}}else T=wn,x=oe,R=yn,P=ye;for(var b=0;b<s;++b){var k=r[b];if(k>255){var G=k>>18&31;we(t,d,T[G+257]),d+=x[G+257],G>7&&(ee(t,d,k>>23&31),d+=Ee[G]);var J=k&31;we(t,d,R[J]),d+=P[J],J>3&&(we(t,d,k>>5&8191),d+=Le[J])}else we(t,d,T[k]),d+=x[k]}return we(t,d,T[256]),d+x[256]},Sn=new gt([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Dt=new C(0),Mn=function(e,t,n,r,a,o){var i=o.z||e.length,s=new C(r+i+5*(1+Math.ceil(i/7e3))+a),l=s.subarray(r,s.length-a),c=o.l,d=(o.r||0)&7;if(t){d&&(l[0]=o.r>>3);for(var u=Sn[t-1],f=u>>13,h=u&8191,w=(1<<n)-1,p=o.p||new $(32768),y=o.h||new $(w+1),U=Math.ceil(n/3),N=2*U,E=function(_e){return(e[_e]^e[_e+1]<<U^e[_e+2]<<N)&w},H=new gt(25e3),_=new $(288),O=new $(32),L=0,b=0,v=o.i||0,I=0,M=o.w||0,F=0;v+2<i;++v){var ne=E(v),V=v&32767,D=y[ne];if(p[V]=D,y[ne]=V,M<=v){var T=i-v;if((L>7e3||I>24576)&&(T>423||!c)){d=At(e,l,0,H,_,O,b,I,F,v-F,d),I=L=b=0,F=v;for(var x=0;x<286;++x)_[x]=0;for(var x=0;x<30;++x)O[x]=0}var R=2,P=0,he=h,Y=V-D&32767;if(T>2&&ne==E(v-Y))for(var Q=Math.min(f,T)-1,j=Math.min(32767,v),G=Math.min(258,T);Y<=j&&--he&&V!=D;){if(e[v+R]==e[v+R-Y]){for(var k=0;k<G&&e[v+k]==e[v+k-Y];++k);if(k>R){if(R=k,P=Y,k>Q)break;for(var J=Math.min(Y,k-2),le=0,x=0;x<J;++x){var ce=v-Y+x&32767,Ae=p[ce],xe=ce-Ae&32767;xe>le&&(le=xe,D=ce)}}}V=D,D=p[V],Y+=V-D&32767}if(P){H[I++]=268435456|je[R]<<18|bt[P];var pe=je[R]&31,ve=bt[P]&31;b+=Ee[pe]+Le[ve],++_[257+pe],++O[ve],M=v+R,++L}else H[I++]=e[v],++_[e[v]]}}for(v=Math.max(v,M);v<i;++v)H[I++]=e[v],++_[e[v]];d=At(e,l,c,H,_,O,b,I,F,v-F,d),c||(o.r=d&7|l[d/8|0]<<3,d-=7,o.h=y,o.p=p,o.i=v,o.w=M)}else{for(var v=o.w||0;v<i+c;v+=65535){var de=v+65535;de>=i&&(l[d/8|0]=c,de=i),d=Ut(l,d+1,e.subarray(v,de))}o.i=i}return Ie(s,0,r+mt(d)+a)},Cn=(function(){for(var e=new Int32Array(256),t=0;t<256;++t){for(var n=t,r=9;--r;)n=(n&1&&-306674912)^n>>>1;e[t]=n}return e})(),En=function(){var e=-1;return{p:function(t){for(var n=e,r=0;r<t.length;++r)n=Cn[n&255^t[r]]^n>>>8;e=n},d:function(){return~e}}},Ln=function(e,t,n,r,a){if(!a&&(a={l:1},t.dictionary)){var o=t.dictionary.subarray(-32768),i=new C(o.length+e.length);i.set(o),i.set(e,o.length),e=i,a.w=o.length}return Mn(e,t.level==null?6:t.level,t.mem==null?a.l?Math.ceil(Math.max(8,Math.min(13,Math.log(e.length)))*1.5):20:12+t.mem,n,r,a)},Ye=function(e,t,n){for(;n;++t)e[t]=n,n>>>=8},In=function(e,t){var n=t.filename;if(e[0]=31,e[1]=139,e[2]=8,e[8]=t.level<2?4:t.level==9?2:0,e[9]=3,t.mtime!=0&&Ye(e,4,Math.floor(new Date(t.mtime||Date.now())/1e3)),n){e[3]=8;for(var r=0;r<=n.length;++r)e[r+10]=n.charCodeAt(r)}},Tn=function(e){(e[0]!=31||e[1]!=139||e[2]!=8)&&X(6,"invalid gzip data");var t=e[3],n=10;t&4&&(n+=(e[10]|e[11]<<8)+2);for(var r=(t>>3&1)+(t>>4&1);r>0;r-=!e[n++]);return n+(t&2)},Pn=function(e){var t=e.length;return(e[t-4]|e[t-3]<<8|e[t-2]<<16|e[t-1]<<24)>>>0},zn=function(e){return 10+(e.filename?e.filename.length+1:0)};function _n(e,t){t||(t={});var n=En(),r=e.length;n.p(e);var a=Ln(e,t,zn(t),8),o=a.length;return In(a,t),Ye(a,o-8,n.d()),Ye(a,o-4,r),a}function Fn(e,t){var n=Tn(e);return n+8>e.length&&X(6,"invalid gzip data"),kn(e.subarray(n,-8),{i:2},new C(Pn(e)),t)}var xt=typeof TextEncoder<"u"&&new TextEncoder,Ze=typeof TextDecoder<"u"&&new TextDecoder,Bn=0;try{Ze.decode(Dt,{stream:!0}),Bn=1}catch{}var Hn=function(e){for(var t="",n=0;;){var r=e[n++],a=(r>127)+(r>223)+(r>239);if(n+a>e.length)return{s:t,r:Ie(e,n-1)};a?a==3?(r=((r&15)<<18|(e[n++]&63)<<12|(e[n++]&63)<<6|e[n++]&63)-65536,t+=String.fromCharCode(55296|r>>10,56320|r&1023)):a&1?t+=String.fromCharCode((r&31)<<6|e[n++]&63):t+=String.fromCharCode((r&15)<<12|(e[n++]&63)<<6|e[n++]&63):t+=String.fromCharCode(r)}};function On(e,t){var n;if(xt)return xt.encode(e);for(var r=e.length,a=new C(e.length+(e.length>>1)),o=0,i=function(c){a[o++]=c},n=0;n<r;++n){if(o+5>a.length){var s=new C(o+8+(r-n<<1));s.set(a),a=s}var l=e.charCodeAt(n);l<128||t?i(l):l<2048?(i(192|l>>6),i(128|l&63)):l>55295&&l<57344?(l=65536+(l&1047552)|e.charCodeAt(++n)&1023,i(240|l>>18),i(128|l>>12&63),i(128|l>>6&63),i(128|l&63)):(i(224|l>>12),i(128|l>>6&63),i(128|l&63))}return Ie(a,0,o)}function Un(e,t){var n;if(Ze)return Ze.decode(e);var r=Hn(e),a=r.s,n=r.r;return n.length&&X(8),a}const Rt="gzip";function Nt(e){return{bytes:_n(e),compression:Rt}}function Vt(e){return Fn(e)}const jt=1480934209,Xe=1,We=2,Ke=4,Je=8,qe=1,Qe=2,et=4,tt=8,nt=16,Gt=32;function $t(e){if(e.version!==ae)throw new Error(`Unsupported snapshot version: ${e.version}`);const t=new $n;t.writeU32(jt),t.writeU8(ae),t.writeU8(0),t.writeU8(0),t.writeU8(0),t.writeJson(e.meta),t.writeJson(e.layers),t.writeString(e.activeLayoutBtrId),t.writeU32(e.layouts.length);for(const n of e.layouts)Dn(t,n);return t.toUint8Array()}function Yt(e){const t=new Yn(e);if(t.readU32()!==jt)throw new Error("Invalid snapshot magic");const r=t.readU8();if(t.readU8(),t.readU8(),t.readU8(),r!==ae)throw new Error(`Unsupported snapshot version: ${r}`);const a=t.readJson(),o=t.readJson(),i=t.readString(),s=t.readU32(),l=[];for(let c=0;c<s;c++)l.push(Rn(t));return{version:ae,meta:a,layers:o,layouts:l,activeLayoutBtrId:i}}function Dn(e,t){e.writeString(t.btrId),e.writeString(t.name),e.writeU8(t.isModelSpace?1:0),e.writeJson(t.osnap??null),e.writeU32(t.lineBatches.length);for(const n of t.lineBatches)Nn(e,n);e.writeU32(t.meshBatches.length);for(const n of t.meshBatches)jn(e,n)}function Rn(e){const t=e.readString(),n=e.readString(),r=e.readU8()!==0,o=e.readJson()??void 0,i=e.readU32(),s=[];for(let d=0;d<i;d++)s.push(Vn(e));const l=e.readU32(),c=[];for(let d=0;d<l;d++)c.push(Gn(e));return{btrId:t,name:n,isModelSpace:r,lineBatches:s,meshBatches:c,osnap:o}}function Nn(e,t){e.writeString(t.layer),e.writeU32(t.color>>>0),e.writeF64(t.offset[0]),e.writeF64(t.offset[1]),e.writeF64(t.offset[2]),e.writeFloat32Array(t.positions);let n=0;t.indices&&t.indices.length>0&&(n|=Xe),t.linePattern&&(n|=We),t.lineDistances&&t.lineDistances.length>0&&(n|=Ke),t.lineWidth!=null&&t.lineWidth>0&&(n|=Je),e.writeU8(n),n&Xe&&e.writeUint32Array(t.indices),n&We&&e.writeJson(t.linePattern),n&Ke&&e.writeFloat32Array(t.lineDistances),n&Je&&e.writeF32(t.lineWidth)}function Vn(e){const t=e.readString(),n=e.readU32(),r=[e.readF64(),e.readF64(),e.readF64()],a=e.readFloat32Array(),o=e.readU8(),i={layer:t,color:n,offset:r,positions:a};return o&Xe&&(i.indices=e.readUint32Array()),o&We&&(i.linePattern=e.readJson()),o&Ke&&(i.lineDistances=e.readFloat32Array()),o&Je&&(i.lineWidth=e.readF32()),i}function jn(e,t){e.writeString(t.layer),e.writeU32(t.color>>>0),e.writeF64(t.offset[0]),e.writeF64(t.offset[1]),e.writeF64(t.offset[2]),e.writeFloat32Array(t.positions);let n=0;t.indices&&t.indices.length>0&&(n|=qe),t.hatchPattern&&(n|=Qe),t.gradientFill&&(n|=et),t.gradientPositions&&t.gradientPositions.length>0&&(n|=tt),t.side!=null&&(n|=nt),t.points&&(n|=Gt),e.writeU8(n),n&qe&&e.writeUint32Array(t.indices),n&Qe&&e.writeJson(t.hatchPattern),n&et&&e.writeJson(t.gradientFill),n&tt&&e.writeFloat32Array(t.gradientPositions),n&nt&&e.writeU8(t.side)}function Gn(e){const t=e.readString(),n=e.readU32(),r=[e.readF64(),e.readF64(),e.readF64()],a=e.readFloat32Array(),o=e.readU8(),i={layer:t,color:n,offset:r,positions:a};return o&qe&&(i.indices=e.readUint32Array()),o&Qe&&(i.hatchPattern=e.readJson()),o&et&&(i.gradientFill=e.readJson()),o&tt&&(i.gradientPositions=e.readFloat32Array()),o&nt&&(i.side=e.readU8()),o&Gt&&(i.points=!0),i}class $n{constructor(){this.chunks=[],this.length=0}writeU8(t){const n=new Uint8Array(1);n[0]=t&255,this.chunks.push(n),this.length+=1}writeU32(t){const n=new Uint8Array(4);new DataView(n.buffer).setUint32(0,t>>>0,!0),this.chunks.push(n),this.length+=4}writeF32(t){const n=new Uint8Array(4);new DataView(n.buffer).setFloat32(0,t,!0),this.chunks.push(n),this.length+=4}writeF64(t){const n=new Uint8Array(8);new DataView(n.buffer).setFloat64(0,t,!0),this.chunks.push(n),this.length+=8}writeBytes(t){this.chunks.push(t),this.length+=t.length}writeString(t){const n=On(t);this.writeU32(n.length),this.writeBytes(n)}writeJson(t){this.writeString(JSON.stringify(t))}writeFloat32Array(t){this.alignTo(4);const n=new Uint8Array(t.buffer,t.byteOffset,t.byteLength);this.writeU32(n.length),this.writeBytes(n)}writeUint32Array(t){this.alignTo(4);const n=new Uint8Array(t.buffer,t.byteOffset,t.byteLength);this.writeU32(n.length),this.writeBytes(n)}alignTo(t){const n=this.length%t;if(n===0)return;const r=t-n;for(let a=0;a<r;a++)this.writeU8(0)}toUint8Array(){const t=new Uint8Array(this.length);let n=0;for(const r of this.chunks)t.set(r,n),n+=r.length;return t}}class Yn{constructor(t){this.bytes=t,this.offset=0}readU8(){return this.bytes[this.offset++]}readU32(){const n=new DataView(this.bytes.buffer,this.bytes.byteOffset+this.offset,4).getUint32(0,!0);return this.offset+=4,n}readF32(){const n=new DataView(this.bytes.buffer,this.bytes.byteOffset+this.offset,4).getFloat32(0,!0);return this.offset+=4,n}readF64(){const n=new DataView(this.bytes.buffer,this.bytes.byteOffset+this.offset,8).getFloat64(0,!0);return this.offset+=8,n}readBytes(t){const n=this.bytes.subarray(this.offset,this.offset+t);return this.offset+=t,n}readString(){const t=this.readU32();return t===0?"":Un(this.readBytes(t))}readJson(){const t=this.readString();if(t.length===0)throw new Error("Expected JSON payload");return JSON.parse(t)}alignTo(t){const n=this.offset%t;n!==0&&(this.offset+=t-n)}readFloat32Array(){this.alignTo(4);const t=this.readU32();if(t===0)return new Float32Array(0);if(t%4!==0)throw new Error("Invalid float32 buffer length");const n=this.readBytes(t);if(n.byteOffset%4===0)return new Float32Array(n.buffer,n.byteOffset,t/4);const r=new ArrayBuffer(t);return new Uint8Array(r).set(n),new Float32Array(r)}readUint32Array(){this.alignTo(4);const t=this.readU32();if(t===0)return new Uint32Array(0);if(t%4!==0)throw new Error("Invalid uint32 buffer length");const n=this.readBytes(t);if(n.byteOffset%4===0)return new Uint32Array(n.buffer,n.byteOffset,t/4);const r=new ArrayBuffer(t);return new Uint8Array(r).set(n),new Uint32Array(r)}}const Zn="application/vnd.mlightcad.acex-snapshot+binary";function Zt(e){if(e.version!==ae)throw new Error(`Unsupported snapshot version: ${e.version}`);const t=$t(e),n=Nt(t);return{payload:Wn(n.bytes),compression:n.compression}}function Xn(e){const t=Kn(e.trim()),n=Vt(t);return Yt(n)}function Xt(){return Zn}function Wn(e){let t="";for(let n=0;n<e.length;n++)t+=String.fromCharCode(e[n]);return btoa(t)}function Kn(e){const t=atob(e),n=new Uint8Array(t.length);for(let r=0;r<t.length;r++)n[r]=t.charCodeAt(r);return n}function me(e,t,n){if(n<=0)return new Float32Array(0);const r=new Float32Array(n);for(let a=0;a<n;a++)r[a]=e[t+a];return r}function Jn(e,t,n){if(n<=0)return new Uint32Array(0);const r=new Uint32Array(n);for(let a=0;a<n;a++)r[a]=e[t+a];return r}function Wt(e,t){if(t.length===0)return{positions:e,indices:t};let n=0;for(let a=0;a<t.length;a++){const o=t[a];o>n&&(n=o)}const r=(n+1)*3;return r>=e.length?{positions:e,indices:t}:{positions:me(e,0,r),indices:t}}function kt(e,t){return e+t}const ue={x:0,y:0,z:0};function qn(e){e.updateMatrixWorld(!0);const t=e.matrixWorld.elements;return ue.x=t[12],ue.y=t[13],ue.z=t[14],[ue.x,ue.y,ue.z]}function Qn(e,t){const n=t.elements,r=e.positions;if(r.length===0)return{positions:new Float32Array(0),indices:e.indices};const a=new Float32Array(r.length);for(let o=0;o<r.length;o+=3){const i=r[o],s=r[o+1],l=r[o+2];a[o]=n[0]*i+n[4]*s+n[8]*l+n[12],a[o+1]=n[1]*i+n[5]*s+n[9]*l+n[13],a[o+2]=n[2]*i+n[6]*s+n[10]*l+n[14]}return{positions:a,indices:e.indices?new Uint32Array(e.indices):void 0}}function er(e){const t=e.positions;if(t.length<3)return{slice:e,offset:[0,0,0]};let n=1/0,r=1/0,a=1/0,o=-1/0,i=-1/0,s=-1/0;for(let d=0;d<t.length;d+=3){const u=t[d],f=t[d+1],h=t[d+2];n=Math.min(n,u),r=Math.min(r,f),a=Math.min(a,h),o=Math.max(o,u),i=Math.max(i,f),s=Math.max(s,h)}const l=[(n+o)/2,(r+i)/2,(a+s)/2],c=new Float32Array(t.length);for(let d=0;d<t.length;d+=3)c[d]=t[d]-l[0],c[d+1]=t[d+1]-l[1],c[d+2]=t[d+2]-l[2];return{slice:{positions:c,indices:e.indices?new Uint32Array(e.indices):void 0},offset:l}}function tr(e,t,n={}){e.updateMatrixWorld(!0);const r=Qn(t,e.matrixWorld);return n.preserveWorldSpaceForPatternFill?{slice:r,offset:[0,0,0]}:er(r)}function ht(e){const t=e;if(t.isShaderMaterial===!0||e.type==="ShaderMaterial")return t}function nr(e){var o;const t=ht(e);if(!t)return;const n=t.uniforms.pattern,r=t.uniforms.patternLength;if(!n||!r)return;const a=n.value;if(!(!Array.isArray(a)||a.length===0))return{pattern:[...a],patternLength:Number(r.value),viewportScale:Number(((o=t.uniforms.u_viewportScale)==null?void 0:o.value)??1)}}function rr(e){var a;const t=ht(e);if(!t)return;const n=t.uniforms.u_patternLines;if(!n)return;const r=n.value;if(!(!Array.isArray(r)||r.length===0))return{patternAngle:Number(((a=t.uniforms.u_patternAngle)==null?void 0:a.value)??0),patternLines:r.map(or)}}function ar(e){var o,i,s,l,c;const t=ht(e);if(!t||t.uniforms.u_patternLines)return;const n=(o=t.uniforms.u_startColor)==null?void 0:o.value,r=(i=t.uniforms.u_endColor)==null?void 0:i.value,a=t.uniforms.u_gradientType;if(!(!(n!=null&&n.getHex)||a==null))return{startColor:n.getHex(),endColor:((s=r==null?void 0:r.getHex)==null?void 0:s.call(r))??n.getHex(),angle:Number(((l=t.uniforms.u_angle)==null?void 0:l.value)??0),shift:Number(((c=t.uniforms.u_shift)==null?void 0:c.value)??0),gradientType:Number(a.value)}}function or(e){return{angle:e.angle,base:[e.base.x,e.base.y],offset:[e.offset.x,e.offset.y],dashLengths:[...e.dashLengths],patternLength:e.patternLength}}function Kt(e){const t=e.length/3;if(t<2)return new Float32Array(0);const n=new Float32Array(t);for(let r=0;r<t;r+=2){r===0?n[r]=0:n[r]=n[r-1];const a=e[r*3],o=e[r*3+1],i=e[r*3+2]??0,s=e[(r+1)*3],l=e[(r+1)*3+1],c=e[(r+1)*3+2]??0,d=s-a,u=l-o,f=c-i;n[r+1]=n[r]+Math.sqrt(d*d+u*u+f*f)}return n}function ir(e,t){const n=e.getAttribute(t);if(!n||n.count===0)return;const r=n.itemSize;if(e.getIndex()){const u=n.array;return me(u,0,n.count*r)}const o=e.drawRange,i=n.count,s=Math.max(0,Math.min(Math.floor(o.start),i)),l=Math.max(0,i-s),c=!Number.isFinite(o.count)||o.count<=0?l:Math.min(Math.floor(o.count),l);if(c<=0)return;const d=n.array;return me(d,s*r,c*r)}function sr(e,t){const n=Math.atan2(t[1],t[0]),r=(o,i)=>[t[0]*o+t[4]*i+t[12],t[1]*o+t[5]*i+t[13]],a=(o,i)=>[t[0]*o+t[4]*i,t[1]*o+t[5]*i];return{patternAngle:e.patternAngle+n,patternLines:e.patternLines.map(o=>({angle:o.angle+n,base:r(o.base[0],o.base[1]),offset:a(o.offset[0],o.offset[1]),dashLengths:[...o.dashLengths],patternLength:o.patternLength}))}}function rt(e,t){return!Number.isFinite(e)||e<0?0:Math.min(Math.floor(e),t)}function at(e,t,n){const r=Math.max(0,t-n);return!Number.isFinite(e)||e<=0?r:Math.min(Math.floor(e),r)}function ot(e){const t=e.getAttribute("position");if(!t)return{positions:new Float32Array(0)};const n=e.drawRange,r=t.array,a=t.itemSize,o=e.getIndex();if(o){const c=me(r,0,t.count*a),d=o.array,u=rt(n.start,o.count),f=at(n.count,o.count,u),h=Jn(d,u,f);return Wt(c,h)}const i=rt(n.start,t.count),s=at(n.count,t.count,i);return{positions:me(r,i*a,s*a)}}function it(e){return Z.isBatchGeometryActive(e.flags)&&Z.isBatchGeometryVisible(e.flags)}function Te(e,t){const n=t.getAttribute("position");if(!n)return{positions:new Float32Array(0)};const r=n.itemSize,a=n.array,o=t.getIndex(),{count:i}=e.mappingStats;if(o){const l=me(a,0,n.count*r),c=o.array,d=[];for(let u=0;u<i;u++){let f;try{f=e.getGeometryRangeAt(u)}catch{continue}const h=f.indexStart??0,w=f.indexCount??0;if(!(!it(f)||w<=0))for(let p=0;p<w;p++)d.push(c[h+p])}return d.length===0?{positions:new Float32Array(0)}:Wt(l,new Uint32Array(d))}const s=[];for(let l=0;l<i;l++){let c;try{c=e.getGeometryRangeAt(l)}catch{continue}if(!it(c)||c.vertexCount<=0)continue;const d=c.vertexStart*r,u=c.vertexCount*r;for(let f=0;f<u;f++)s.push(a[d+f])}return{positions:new Float32Array(s)}}function Se(e,t,n){e.push(t.getX(n),t.getY(n),t.getZ(n))}function Jt(e,t){const n=t.getAttribute("instanceStart"),r=t.getAttribute("instanceEnd");if(!n||!r)return{positions:new Float32Array(0)};const{count:a}=e.mappingStats,o=[];for(let i=0;i<a;i++){let s;try{s=e.getGeometryRangeAt(i)}catch{continue}if(!it(s)||s.vertexCount<=0)continue;const l=s.vertexStart,c=l+s.vertexCount;for(let d=l;d<c;d++)Se(o,n,d),Se(o,r,d)}return{positions:new Float32Array(o)}}function lr(e,t){const r=e.instanceCount;if(Number.isFinite(r)&&r>=0)return Math.min(Math.floor(r),t);const a=e.drawRange,o=rt(a.start,t);return at(a.count,t,o)}function cr(e){const t=e.getAttribute("instanceStart"),n=e.getAttribute("instanceEnd");if(!t||!n||t.count===0)return{positions:new Float32Array(0)};const r=lr(e,t.count);if(r<=0)return{positions:new Float32Array(0)};const a=[];for(let o=0;o<r;o++)Se(a,t,o),Se(a,n,o);return{positions:new Float32Array(a)}}function Oe(e){return Z.isObjectHierarchyVisible(e)}function qt(e){if(e instanceof mn.LineMaterial)return e.linewidth}function Ue(e){if("material"in e){const n=e.userData.originalMaterial??e.material;return Array.isArray(n)?n[0]:n}return e.material}function ge(e){var c;const t=Z.getMaterialMetadata(e),n=t.layer??"0",r=e;let a=r.color!=null?r.color.getHex():t.color??16777215;const o=nr(e),i=rr(e),s=ar(e);if(e instanceof z.ShaderMaterial||e.type==="ShaderMaterial"){const u=(c=e.uniforms.u_color)==null?void 0:c.value;u!=null&&u.getHex?a=u.getHex():s&&(a=s.startColor)}return{color:a,layer:n,linePattern:o,hatchPattern:i,gradientFill:s,side:!!i||!!s?e.side:void 0}}function dr(e,t){if(!t)return;const n=e.userData.bakedWorldMatrix;return!n||n.length<16?t:sr(t,n)}function Pe(e){return qn(e)}function De(e,t,n={}){const r=tr(e,t,n);return{...r.slice,offset:r.offset}}function pt(e,t,n,r,a){const o=ge(t),i=dr(n,o.hatchPattern),s=o.gradientFill?ir(e,"gradientPosition"):void 0;return{layer:o.layer,color:o.color,offset:a,hatchPattern:i,gradientFill:o.gradientFill,gradientPositions:s,side:o.side,...r}}function ur(e){const t=Jt(e,e.geometry);if(t.positions.length===0)return;const{color:n,layer:r}=ge(e.material),a=qt(e.material);return{layer:r,color:n,offset:Pe(e),lineWidth:a,...t}}function fr(e){const t=Te(e,e.geometry);if(t.positions.length===0)return;const{color:n,layer:r,linePattern:a}=ge(e.material),o=a?Kt(t.positions):void 0;return{layer:r,color:n,offset:Pe(e),linePattern:a,lineDistances:o,...t}}function gr(e){const t=Te(e,e.geometry);if(t.positions.length!==0)return pt(e.geometry,e.material,e,t,Pe(e))}function mr(e){const t=Te(e,e.geometry);if(t.positions.length!==0)return{points:!0,...pt(e.geometry,e.material,e,t,Pe(e))}}function st(e){const t=[],n=[];return e.traverse(r=>{if(!(Z.isHighlightOverlayDescendant(r)||Z.isHighlightCloneDrawable(r))){if(r instanceof Z.AcTrBatchedLine){const a=fr(r);a&&t.push(a);return}if(r instanceof Z.AcTrBatchedLine2){const a=ur(r);a&&t.push(a);return}if(r instanceof Z.AcTrBatchedMesh){const a=gr(r);a&&n.push(a);return}if(r instanceof Z.AcTrBatchedPoint){const a=mr(r);a&&n.push(a);return}if(r instanceof hn.LineSegments2){if(!Oe(r))return;const a=cr(r.geometry);if(a.positions.length===0)return;const o=Ue(r),{color:i,layer:s}=ge(o),{offset:l,...c}=De(r,a);t.push({layer:s,color:i,offset:l,lineWidth:qt(o),...c})}else if(r instanceof z.LineSegments&&!(r instanceof Z.AcTrBatchedLine)){if(!Oe(r))return;const a=ot(r.geometry);if(a.positions.length===0)return;const o=Ue(r),{color:i,layer:s,linePattern:l}=ge(o),{offset:c,...d}=De(r,a),u=l?Kt(d.positions):void 0;t.push({layer:s,color:i,offset:c,linePattern:l,lineDistances:u,...d})}else if(r instanceof z.Mesh&&!(r instanceof Z.AcTrBatchedMesh)){if(!Oe(r))return;const a=ot(r.geometry);if(a.positions.length===0)return;const o=Ue(r),i=ge(o),{offset:s,...l}=De(r,a,{preserveWorldSpaceForPatternFill:!!i.hatchPattern});n.push(pt(r.geometry,o,r,l,s))}}}),{lineBatches:t,meshBatches:n}}function lt(e,t){const n=e.extmin,r=e.extmax;return{title:t==null?void 0:t.title,extents:{minX:n.x,minY:n.y,maxX:r.x,maxY:r.y},units:{insunits:e.insunits,lunits:e.lunits,luprec:e.luprec,aunits:e.aunits,auprec:e.auprec,measurement:e.measurement,ltscale:e.ltscale,angbase:e.angbase,angdir:e.angdir},background:(t==null?void 0:t.background)??0}}const hr=["endpoint","midpoint","center","quadrant","intersection","nearest"];function vt(e){return e.z>=0?1:-1}const pr=1e6;function S(e,t){const n=new z.Vector3(t.x,t.y,t.z??0).applyMatrix4(e);return{x:n.x,y:n.y}}function vr(e){const t=e.elements;return new z.Matrix4(t[0],t[4],t[8],t[12],t[1],t[5],t[9],t[13],t[2],t[6],t[10],t[14],t[3],t[7],t[11],t[15])}function Me(e,t){return new z.Matrix4().multiplyMatrices(e,vr(t))}function wt(e,t){const n=new z.Vector3(t.x,t.y,t.z??0).transformDirection(e).normalize();return{x:n.x,y:n.y}}function ct(e){const t=new z.Vector3(e.elements[0],e.elements[1],e.elements[2]).length(),n=new z.Vector3(e.elements[4],e.elements[5],e.elements[6]).length();return g.AcGeTol.equal(t,n,g.FLOAT_TOL*Math.max(t,n,1))}function wr(e,t){const n=e.tables.blockTable.getIdAt(t);if(n)return n;for(const a of e.tables.blockTable.newIterator())if(a.objectId===t)return a;const r=e.tables.blockTable.modelSpace;if(r.objectId===t)return r}function br(e){if(e instanceof g.AcDbLine)return!0;const t=e;return(t.type==="LINE"||t.type==="Line")&&t.startPoint!=null&&t.endPoint!=null}function yr(e,t,n,r){te(e,t,n,r.startPoint,r.endPoint)}function Qt(e,t){return e.blockTableRecord??(e.blockName?t.tables.blockTable.getAt(e.blockName):void 0)}function Ar(e,t){const n=e.dimBlockId;return n?t.tables.blockTable.getAt(n):void 0}function xr(e,t){const r=Qt(e,t);if(r)return r;const a=e.owningBlockRecordId;return a?t.tables.blockTable.getAt(a):void 0}function en(e){return e.getFullInsertionTransform()}function kr(e){for(const t of e.newIterator())return!0;return!1}function Sr(e){return typeof e.getFullInsertionTransform=="function"&&"blockTableRecord"in e}function te(e,t,n,r,a){const o=S(n,r),i=S(n,a),s={kind:"line",layer:t,x0:o.x,y0:o.y,x1:i.x,y1:i.y};e.push(s)}function St(e,t,n,r,a,o){const i=S(n,r),s=wt(n,a),l=Math.hypot(s.x,s.y)||1,c=s.x/l,d=s.y/l,u=pr,f=o?i.x-c*u:i.x,h=o?i.y-d*u:i.y,w=i.x+c*u,p=i.y+d*u;e.push({kind:"line",layer:t,x0:f,y0:h,x1:w,y1:p})}function ie(e,t,n,r,a){if(r.length<2)return;const o=a?r.length:r.length-1;for(let i=0;i<o;i++)te(e,t,n,r[i],r[(i+1)%r.length])}function Mr(e,t,n,r){const a=[r.startPosition];for(const o of r.segments)a.push(o.position);ie(e,t,n,a,r.closed)}function Cr(e,t,n){if(n.vertices.length>=2)return n.vertices;if(n.vertices.length===0)return[];const r=n.vertices[0],a=t.lastLeaderLinePoint??t.landingPoint??e.landingPoint??e.contentBasePosition;if(!a)return n.vertices;const o=r.x-a.x,i=r.y-a.y,s=(r.z??0)-(a.z??0);return Math.hypot(o,i,s)<=g.FLOAT_TOL?n.vertices:[r,a]}function Er(e,t,n,r){var o,i;for(const s of r.leaders)for(const l of s.leaderLines){const c=Cr(r,s,l);ie(e,t,n,c,!1)}const a=s=>{if(!s)return;const l=S(n,s);e.push({kind:"point",layer:t,x:l.x,y:l.y})};a(r.contentBasePosition),a((o=r.mtextContent)==null?void 0:o.anchorPoint),a((i=r.blockContent)==null?void 0:i.position)}function Lr(e,t,n,r){const a=r.numberOfVertices;if(a<2)return;const o=r.elevation,i=r.closed?a:a-1;for(let s=0;s<i;s++){const l=r.getPointAt(s),c=r.getPointAt((s+1)%a),d=r.getBulgeAt(s),u={x:l.x,y:l.y,z:o},f={x:c.x,y:c.y,z:o};if(g.AcGeTol.isPositive(Math.abs(d))){const h=S(n,u),w=S(n,f),p=new g.AcGeCircArc2d(h,w,d),y=p.center;e.push({kind:"arc",layer:t,cx:y.x,cy:y.y,r:p.radius,startAngle:p.startAngle,endAngle:p.endAngle,normalSign:p.clockwise?-1:1})}else te(e,t,n,u,f)}}function Ir(e,t,n,r,a,o){const i=S(n,r),s=new z.Vector3(n.elements[0],n.elements[1],n.elements[2]).length(),l={kind:"circle",layer:t,cx:i.x,cy:i.y,r:a*s,normalSign:vt(o)};e.push(l)}function Tr(e,t,n,r){const a=S(n,r.center),o=new z.Vector3(n.elements[0],n.elements[1],n.elements[2]).length(),i={kind:"arc",layer:t,cx:a.x,cy:a.y,r:r.radius*o,startAngle:r.startAngle,endAngle:r.endAngle,normalSign:vt(r.normal)};e.push(i)}function Re(e,t,n,r){const a=S(n,r.center),o=r._geo,i=(o==null?void 0:o.majorAxis)??{x:1,y:0,z:0},s=wt(n,i),l=Math.hypot(s.x,s.y)||1,c=new z.Vector3(n.elements[0],n.elements[1],n.elements[2]).length(),d=new z.Vector3(n.elements[4],n.elements[5],n.elements[6]).length(),u={kind:"ellipse",layer:t,cx:a.x,cy:a.y,majorX:s.x/l,majorY:s.y/l,majorR:r.majorAxisRadius*c,minorR:r.minorAxisRadius*d,startAngle:r.startAngle,endAngle:r.endAngle,closed:r.closed,normalSign:vt(r.normal)};e.push(u)}function Pr(e,t,n,r){var s,l;const a=r._geo;if(!((s=a==null?void 0:a.controlPoints)!=null&&s.length))return;const o=[];for(const c of a.controlPoints){const d=S(n,c);o.push(d.x,d.y)}const i={kind:"spline",layer:t,controlPoints:o,degree:a.degree??3,knots:[...a.knots??[]],weights:[...a.weights??[]],closed:a.closed??!1};if((l=a.fitPoints)!=null&&l.length){i.fitPoints=[];for(const c of a.fitPoints){const d=S(n,c);i.fitPoints.push(d.x,d.y)}}e.push(i)}function zr(e,t,n,r){var l;const a=(l=r._geo)==null?void 0:l.vertices,o=a&&a.length>1?a.map(c=>({x:c.x,y:c.y,bulge:c.bulge})):Array.from({length:r.numberOfVertices},(c,d)=>{const u=r.getPoint2dAt(d);return{x:u.x,y:u.y,bulge:0}}),i=o.length;if(i<2)return;const s=r.closed?i:i-1;for(let c=0;c<s;c++){const d=o[c],u=o[(c+1)%i],f=d.bulge??0;if(g.AcGeTol.isPositive(Math.abs(f))){const h=S(n,{x:d.x,y:d.y,z:0}),w=S(n,{x:u.x,y:u.y,z:0}),p=new g.AcGeCircArc2d(h,w,f),y=p.center;e.push({kind:"arc",layer:t,cx:y.x,cy:y.y,r:p.radius,startAngle:p.startAngle,endAngle:p.endAngle,normalSign:p.clockwise?-1:1})}else te(e,t,n,{x:d.x,y:d.y,z:0},{x:u.x,y:u.y,z:0})}}function _r(e,t,n,r,a){if(ct(n)){const o=S(n,{x:r.center.x,y:r.center.y,z:a}),i=new z.Vector3(n.elements[0],n.elements[1],n.elements[2]).length();e.push({kind:"arc",layer:t,cx:o.x,cy:o.y,r:r.radius*i,startAngle:r.startAngle,endAngle:r.endAngle,normalSign:r.clockwise?-1:1});return}te(e,t,n,{x:r.startPoint.x,y:r.startPoint.y,z:a},{x:r.endPoint.x,y:r.endPoint.y,z:a})}function Fr(e,t,n,r,a){const o=S(n,{x:r.center.x,y:r.center.y,z:a}),i=wt(n,{x:Math.cos(r.rotation),y:Math.sin(r.rotation),z:0}),s=Math.hypot(i.x,i.y)||1,l=new z.Vector3(n.elements[0],n.elements[1],n.elements[2]).length(),c=new z.Vector3(n.elements[4],n.elements[5],n.elements[6]).length();e.push({kind:"ellipse",layer:t,cx:o.x,cy:o.y,majorX:i.x/s,majorY:i.y/s,majorR:r.majorAxisRadius*l,minorR:r.minorAxisRadius*c,startAngle:r.startAngle,endAngle:r.endAngle,closed:!1,normalSign:r.clockwise?-1:1})}function Br(e,t,n,r,a){var s;const o=r.numberOfVertices;if(o<2)return;const i=r.closed?o:o-1;for(let l=0;l<i;l++){const c=r.getPointAt(l),d=r.getPointAt((l+1)%o),u=((s=r.vertices[l])==null?void 0:s.bulge)??0,f={x:c.x,y:c.y,z:a},h={x:d.x,y:d.y,z:a};if(g.AcGeTol.isPositive(Math.abs(u))){const w=S(n,f),p=S(n,h),y=new g.AcGeCircArc2d(w,p,u),U=y.center;e.push({kind:"arc",layer:t,cx:U.x,cy:U.y,r:y.radius,startAngle:y.startAngle,endAngle:y.endAngle,normalSign:y.clockwise?-1:1})}else te(e,t,n,f,h)}}function Hr(e,t,n,r,a){if(r instanceof g.AcGePolyline2d){Br(e,t,n,r,a);return}if(r instanceof g.AcGeLoop2d)for(const o of r.curves)o instanceof g.AcGeLine2d?te(e,t,n,{x:o.startPoint.x,y:o.startPoint.y,z:a},{x:o.endPoint.x,y:o.endPoint.y,z:a}):o instanceof g.AcGeCircArc2d?_r(e,t,n,o,a):o instanceof g.AcGeEllipseArc2d&&Fr(e,t,n,o,a)}function Or(e,t,n,r){var i;const a=(i=r._geo)==null?void 0:i.loops;if(!(a!=null&&a.length))return;const o=r.elevation;for(const s of a)Hr(e,t,n,s,o)}function Ur(e,t,n,r){const a=Me(n,en(r)),o=[0];for(let c=0;c<r.numColumns;c++)o.push(o[c]+r.columnWidth(c));const i=[0];for(let c=0;c<r.numRows;c++)i.push(i[c]-r.rowHeight(c));const s=o[o.length-1],l=i[i.length-1];for(const c of i)te(e,t,a,{x:0,y:c,z:0},{x:s,y:c,z:0});for(const c of o)te(e,t,a,{x:c,y:0,z:0},{x:c,y:l,z:0})}function Dr(e,t,n,r,a,o,i){const s=dt(e.layer,n);if(i&&!i(s))return;const l=xr(e,o);if(l&&!a.has(l.objectId)&&kr(l)){a.add(l.objectId);const d=Me(t,en(e));Ce(l,d,s,r,a,o,i),a.delete(l.objectId);return}Ur(r,s,t,e);const c=S(t,e.position);r.push({kind:"point",layer:s,x:c.x,y:c.y})}function Rr(e,t,n,r){let a=r.boundaryPath();if(a.length>1){const i=a[0],s=a[a.length-1];i.x===s.x&&i.y===s.y&&(i.z??0)===(s.z??0)&&(a=a.slice(0,-1))}a.length>=2&&ie(e,t,n,a,!0);const o=S(n,r.position);e.push({kind:"point",layer:t,x:o.x,y:o.y})}function dt(e,t){return e==="0"?t:e}function Nr(e,t,n,r,a,o,i){if(!e.visibility)return;const s=dt(e.layer,n);if(!(i&&!i(s))){if(e instanceof g.AcDbTable){Dr(e,t,n,r,a,o,i);return}if(Sr(e)){const l=Qt(e,o);if(!l||a.has(l.objectId))return;a.add(l.objectId);const c=Me(t,e.getFullInsertionTransform()),d=dt(e.layer,n);Ce(l,c,d,r,a,o,i),a.delete(l.objectId);return}if(e instanceof g.AcDbDimension){const l=e,c=Ar(l,o);if(!c||a.has(c.objectId))return;a.add(c.objectId);const d=Me(t,l.getFullDimBlockTransform());Ce(c,d,s,r,a,o,i),a.delete(c.objectId);return}if(br(e)){yr(r,s,t,e);return}if(e instanceof g.AcDbCircle){ct(t)?Ir(r,s,t,e.center,e.radius,e.normal):Re(r,s,t,Vr(e));return}if(e instanceof g.AcDbArc){ct(t)?Tr(r,s,t,e):Re(r,s,t,jr(e));return}if(e instanceof g.AcDbEllipse){Re(r,s,t,e);return}if(e instanceof g.AcDbSpline){Pr(r,s,t,e);return}if(e instanceof g.AcDbPolyline){zr(r,s,t,e);return}if(e instanceof g.AcDb2dPolyline){Lr(r,s,t,e);return}if(e instanceof g.AcDb3dPolyline){const l=[];for(let c=0;c<e.numberOfVertices;c++)l.push(e.getPointAt(c));ie(r,s,t,l,e.closed);return}if(e instanceof g.AcDbHatch){Or(r,s,t,e);return}if(e instanceof g.AcDbRay){St(r,s,t,e.basePoint,e.unitDir,!1);return}if(e instanceof g.AcDbXline){St(r,s,t,e.basePoint,e.unitDir,!0);return}if(e instanceof g.AcDbTrace){const l=[e.getPointAt(0),e.getPointAt(1),e.getPointAt(2),e.getPointAt(3)];ie(r,s,t,l,!0);return}if(e instanceof g.AcDbFace){const l=e.subGetGripPoints();l.length>=2&&ie(r,s,t,l,l.length>=3);return}if(e instanceof g.AcDbLeader){const l=e.vertices;l.length>=2&&ie(r,s,t,l,!1);return}if(e instanceof g.AcDbMLine){Mr(r,s,t,e);return}if(e instanceof g.AcDbMLeader){Er(r,s,t,e);return}if(e instanceof g.AcDbText){const l=S(t,e.position);r.push({kind:"point",layer:s,x:l.x,y:l.y});return}if(e instanceof g.AcDbMText){const l=S(t,e.location);r.push({kind:"point",layer:s,x:l.x,y:l.y});return}if(e instanceof g.AcDbRasterImage){Rr(r,s,t,e);return}if(e instanceof g.AcDbPoint){const l=S(t,e.position);r.push({kind:"point",layer:s,x:l.x,y:l.y})}}}function Ce(e,t,n,r,a,o,i){for(const s of e.newIterator())Nr(s,t,n,r,a,o,i)}function Vr(e){return new g.AcDbEllipse(e.center,e.normal,{x:1,y:0,z:0},e.radius,e.radius,0,g.TAU)}function jr(e){return new g.AcDbEllipse(e.center,e.normal,{x:1,y:0,z:0},e.radius,e.radius,e.startAngle,e.endAngle)}function ut(e,t,n={}){const r=wr(e,t);if(!r)return{primitives:[]};const a=[],o=new z.Matrix4;return Ce(r,o,"0",a,new Set,e,n.includeLayer),{primitives:a}}function Gr(e,t){let n=t-e;for(;n<=0;)n+=g.TAU;for(;n>g.TAU;)n-=g.TAU;return n}function Mt(e,t,n,r,a){const o=a===-1?-1:1;return new g.AcGePoint2d(e+o*n*Math.cos(r),t+n*Math.sin(r))}function $r(e){const t=Mt(e.cx,e.cy,e.r,e.startAngle,e.normalSign),n=Mt(e.cx,e.cy,e.r,e.endAngle,e.normalSign),r=Gr(e.startAngle,e.endAngle),a=e.normalSign*Math.tan(r/4);return new g.AcGeCircArc2d(t,n,a)}function tn(e){return e.kind==="circle"?new g.AcGeCircArc2d({x:e.cx,y:e.cy},e.r,0,g.TAU,e.normalSign===-1):$r(e)}function nn(e){const t=Math.atan2(e.majorY,e.majorX);return new g.AcGeEllipseArc2d({x:e.cx,y:e.cy,z:0},e.majorR,e.minorR,e.startAngle,e.endAngle,e.closed,t)}function rn(e){const t=[];for(let n=0;n+1<e.controlPoints.length;n+=2)t.push({x:e.controlPoints[n],y:e.controlPoints[n+1],z:0});return new g.AcGeNurbsCurve(e.degree,e.knots,t,e.weights.length>0?e.weights:void 0)}function Yr(e){switch(e.kind){case"line":return{kind:"line",curve:new g.AcGeLine2d({x:e.x0,y:e.y0},{x:e.x1,y:e.y1})};case"circle":case"arc":return{kind:"circArc",curve:tn(e)};case"ellipse":return{kind:"ellipse",curve:nn(e)};case"spline":return{kind:"spline",curve:rn(e)};case"point":return{kind:"point",point:new g.AcGePoint2d(e.x,e.y)}}}const ke=["en","zh","cs","tr"],Zr={en:"EN",zh:"中",cs:"CS",tr:"TR"},an="mlcad-html-locale",Ct={en:{toolbar:{viewerTools:"Viewer tools",zoomExtents:"Zoom extents",measureDistance:"Measure distance",measureAngle:"Measure angle",measureArc:"Measure arc length",measureArea:"Measure area",measureCoordinate:"Measure coordinates",clearMeasurements:"Clear measurements",settings:"Measure settings",layers:"Layers",language:"Language",languageSwitch:"Switch language",collapse:"Collapse toolbar",expand:"Expand toolbar"},settings:{toolbar:"Measure settings",measureColor:"Measure color",ortho:"Toggle orthogonal mode",polar:"Polar tracking angles",polarAngles:"Polar tracking angles"},layers:{title:"Layers",close:"Close layers",showAll:"Show all",hideAll:"Hide all",zoomTo:"Zoom to {name}"},status:{ready:"Ready",measureDistanceHint:"Click two points to measure distance (object snap enabled).",measureAngleHint:"Click vertex, then two points on each arm (object snap enabled).",measureArcHint:"Click arc start, a point on the arc, then arc end (object snap enabled).",measureAreaHint:"Click polygon vertices; click near the first point or press Enter to finish.",measureCoordinateHint:"Click a point to read its X/Y coordinates (object snap enabled).",distance:"Distance: {value}",coordinates:"X: {x}  Y: {y}",angle:"Angle: {value}",arcLength:"Arc length: {value}",area:"Area: {value}",lengthTotal:"Length total: {value}",areaTotal:"Area total: {value}",zoomLayer:"Zoom: {name}",loadFailed:"Failed to load drawing: {error}",noLayout:"No layout data in snapshot."}},zh:{toolbar:{viewerTools:"查看器工具",zoomExtents:"范围缩放",measureDistance:"测量距离",measureAngle:"测量角度",measureArc:"测量弧长",measureArea:"测量面积",measureCoordinate:"测量坐标",clearMeasurements:"清除测量",settings:"测量设置",layers:"图层",language:"语言",languageSwitch:"切换语言",collapse:"收起工具栏",expand:"展开工具栏"},settings:{toolbar:"测量设置",measureColor:"测量颜色",ortho:"切换正交模式",polar:"极轴追踪角度",polarAngles:"极轴追踪角度"},layers:{title:"图层",close:"关闭图层",showAll:"全部显示",hideAll:"全部隐藏",zoomTo:"缩放到 {name}"},status:{ready:"就绪",measureDistanceHint:"点击两点以测量距离（已启用对象捕捉）。",measureAngleHint:"依次点击顶点与两条边上的点（已启用对象捕捉）。",measureArcHint:"依次点击弧起点、弧上一点与弧端点（已启用对象捕捉）。",measureAreaHint:"依次点击多边形顶点；靠近首点或按 Enter 完成。",measureCoordinateHint:"点击一点以读取其 X/Y 坐标（已启用对象捕捉）。",distance:"距离：{value}",coordinates:"X：{x}  Y：{y}",angle:"角度：{value}",arcLength:"弧长：{value}",area:"面积：{value}",lengthTotal:"长度合计：{value}",areaTotal:"面积合计：{value}",zoomLayer:"缩放：{name}",loadFailed:"无法加载图纸：{error}",noLayout:"快照中没有布局数据。"}},cs:{toolbar:{viewerTools:"Nástroje prohlížeče",zoomExtents:"Zoom na rozsah",measureDistance:"Změřit vzdálenost",measureAngle:"Změřit úhel",measureArc:"Změřit délku oblouku",measureArea:"Změřit plochu",measureCoordinate:"Změřit souřadnice",clearMeasurements:"Vymazat měření",settings:"Nastavení měření",layers:"Hladiny",language:"Jazyk",languageSwitch:"Přepnout jazyk",collapse:"Sbalit panel nástrojů",expand:"Rozbalit panel nástrojů"},settings:{toolbar:"Nastavení měření",measureColor:"Barva měření",ortho:"Přepnout ortogonální režim",polar:"Úhly polárního trasování",polarAngles:"Úhly polárního trasování"},layers:{title:"Hladiny",close:"Zavřít hladiny",showAll:"Zobrazit vše",hideAll:"Skrýt vše",zoomTo:"Přiblížit na {name}"},status:{ready:"Připraveno",measureDistanceHint:"Klikněte na dva body pro změření vzdálenosti (uchopení objektů zapnuto).",measureAngleHint:"Klikněte na vrchol, poté na dva body na každém rameni (uchopení objektů zapnuto).",measureArcHint:"Klikněte na začátek oblouku, bod na oblouku a poté na konec oblouku (uchopení objektů zapnuto).",measureAreaHint:"Klikejte na vrcholy mnohoúhelníku; dokončete kliknutím poblíž prvního bodu nebo stiskem Enter.",measureCoordinateHint:"Klikněte na bod pro zobrazení jeho souřadnic X/Y (uchopení objektů zapnuto).",distance:"Vzdálenost: {value}",coordinates:"X: {x}  Y: {y}",angle:"Úhel: {value}",arcLength:"Délka oblouku: {value}",area:"Plocha: {value}",lengthTotal:"Celková délka: {value}",areaTotal:"Celková plocha: {value}",zoomLayer:"Zoom: {name}",loadFailed:"Nepodařilo se načíst výkres: {error}",noLayout:"Snímek neobsahuje data rozvržení."}},tr:{toolbar:{viewerTools:"Görüntüleyici araçları",zoomExtents:"Sınırlara yakınlaştır",measureDistance:"Mesafe ölç",measureAngle:"Açı ölç",measureArc:"Yay uzunluğu ölç",measureArea:"Alan ölç",measureCoordinate:"Koordinat ölç",clearMeasurements:"Ölçümleri temizle",settings:"Ölçüm ayarları",layers:"Katmanlar",language:"Dil",languageSwitch:"Dili değiştir",collapse:"Araç çubuğunu daralt",expand:"Araç çubuğunu genişlet"},settings:{toolbar:"Ölçüm ayarları",measureColor:"Ölçüm rengi",ortho:"Dik modu aç/kapat",polar:"Kutupsal izleme açıları",polarAngles:"Kutupsal izleme açıları"},layers:{title:"Katmanlar",close:"Katmanları kapat",showAll:"Tümünü göster",hideAll:"Tümünü gizle",zoomTo:"{name} katmanına yakınlaştır"},status:{ready:"Hazır",measureDistanceHint:"Mesafe ölçmek için iki nokta tıklayın (nesne yakalama etkin).",measureAngleHint:"Önce köşe noktasını, sonra her koldan birer nokta tıklayın (nesne yakalama etkin).",measureArcHint:"Yay başlangıcını, yay üzerinde bir noktayı ve yay sonunu tıklayın (nesne yakalama etkin).",measureAreaHint:"Çokgen köşelerini tıklayın; bitirmek için ilk noktanın yakınına tıklayın veya Enter’a basın.",measureCoordinateHint:"X/Y koordinatlarını okumak için bir nokta tıklayın (nesne yakalama etkin).",distance:"Mesafe: {value}",coordinates:"X: {x}  Y: {y}",angle:"Açı: {value}",arcLength:"Yay uzunluğu: {value}",area:"Alan: {value}",lengthTotal:"Toplam uzunluk: {value}",areaTotal:"Toplam alan: {value}",zoomLayer:"Yakınlaştır: {name}",loadFailed:"Çizim yüklenemedi: {error}",noLayout:"Anlık görüntüde yerleşim verisi yok."}}};function ze(e){if(e==null||e==="")return null;const t=e.toLowerCase().replace("_","-");for(const n of ke)if(t===n||t.startsWith(`${n}-`))return n;return null}function on(){if(typeof navigator>"u")return"en";const e=[...navigator.languages??[],navigator.language].filter(Boolean);for(const t of e){const n=ze(t);if(n)return n}return"en"}function sn(){if(typeof localStorage<"u")try{const e=localStorage.getItem(an),t=ze(e);if(t)return t}catch{}return on()}function Et(e,t){const n=t.split(".");let r=e;for(const a of n){if(r==null||typeof r=="string")return;r=r[a]}return typeof r=="string"?r:void 0}function Xr(e,t){return t?e.replace(/\{(\w+)\}/g,(n,r)=>{const a=t[r];return a!=null?String(a):`{${r}}`}):e}class Wr{constructor(t){this._onChange=null,this._locale=t??sn()}get locale(){return this._locale}get localeBadge(){return Zr[this._locale]}setOnChange(t){this._onChange=t}t(t,n){const r=Et(Ct[this._locale],t)??Et(Ct.en,t)??t;return Xr(r,n)}toggleLocale(){const t=ke.indexOf(this._locale),n=ke[(t+1)%ke.length];return this.setLocale(n),n}setLocale(t){var n;if(this._locale!==t){this._locale=t,typeof document<"u"&&(document.documentElement.lang=t);try{typeof localStorage<"u"&&localStorage.setItem(an,t)}catch{}this.applyToDocument(),(n=this._onChange)==null||n.call(this)}}applyToDocument(t){if(typeof document>"u")return;const n=t??document;document.documentElement.lang=this._locale,n.querySelectorAll("[data-i18n-text]").forEach(o=>{const i=o.dataset.i18nKey;i&&(o.textContent=this.t(i))}),n.querySelectorAll("[data-i18n-attr]").forEach(o=>{var c;const i=o.dataset.i18nKey,s=((c=o.dataset.i18nAttr)==null?void 0:c.split(/\s+/))??[];if(!i||s.length===0)return;const l=this.t(i);for(const d of s)o.setAttribute(d,l)});const r=document.getElementById("mlcad-lang-badge");r&&(r.textContent=this.localeBadge);const a=document.getElementById("mlcad-lang-btn");a&&(a.setAttribute("title",this.t("toolbar.languageSwitch")),a.setAttribute("aria-label",this.t("toolbar.languageSwitch")))}}const Kr='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M9.3333 14.125 5.875 10.6667V14.125H9.3333Zm4.7917-3.4583-3.4583 3.4583H14.125V10.6667ZM10.6667 5.875 14.125 9.3333V5.875H10.6667ZM5.875 9.3333 9.3333 5.875H5.875V9.3333Zm9.2083 5.475c1.2333-1.3 1.9083-3.0333 1.9083-4.825-.0083-3.325-2.35-6.1833-5.6083-6.8417C8.125 2.4833 4.85 4.2 3.55 7.2583c-1.3 3.0583-.275 6.6083 2.4583 8.5 2.725 1.8917 6.4167 1.6 8.8167-.6917.0917-.0833.175-.175.2583-.2583Zm1.2583.5917 2.575 2.575c-.3167.3167-.625.625-.9417.9417-.8583-.8583-1.7167-1.7167-2.575-2.575-3.4083 2.9-8.4917 2.5917-11.525-.6917S.9417 7.275 4.1083 4.1083C7.2667.9417 12.3667.8417 15.65 3.875s3.5917 8.1167.6917 11.525Z"/></svg>',Jr='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M3.75 9.25h12.5v1.5H3.75v-1.5ZM2.25 6.5h1.5v7h-1.5v-7ZM16.25 6.5h1.5v7h-1.5v-7Z"/></svg>',qr='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><polygon fill="currentColor" points="5.74 7.13 7 9.5 4.15 7.72 3.2 7.12 3 7 7 4.5 6.17 6.05 5.67 7 5.74 7.13"/><polygon fill="currentColor" points="16 12.5 13.5 16.5 12.66 15.15 11.92 13.97 11 12.5 12 13.03 12.98 13.55 13.5 13.83 16 12.5"/><rect fill="currentColor" x="2" y="2.5" width="1" height="15"/><rect fill="currentColor" x="3" y="16.5" width="15" height="1"/><path fill="currentColor" d="M14,13c0,.18,0,.37,0,.55v0a6.82,6.82,0,0,1-.32,1.57l-.74-1.18L13,13.5c0-.14,0-.31,0-.47v0a6,6,0,0,0-6-6,6.74,6.74,0,0,0-1.26.13l-.29.07a5.61,5.61,0,0,0-1.3.52l-1-.6a7.07,7.07,0,0,1,2-.88,6.78,6.78,0,0,1,1-.19A7.7,7.7,0,0,1,7,6a7,7,0,0,1,7,7Z"/></svg>',Qr='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><rect fill="currentColor" x="2" y="16" width="2" height="2"/><rect fill="currentColor" x="16" y="2" width="2" height="2"/><rect fill="currentColor" x="6.1" y="6.11" width="2" height="2"/><path fill="currentColor" d="M4.99,9.11c-1.15,1.74-1.94,3.74-2.24,5.89h.81c.32-2.18,1.16-4.18,2.39-5.89h-.96Z"/><path fill="currentColor" d="M9.1,5v.96c1.71-1.23,3.72-2.07,5.9-2.4v-.81c-2.16,.3-4.16,1.09-5.9,2.24Z"/></svg>',ea='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M4 4h12v12H4V4Zm1.5 1.5v9h9v-9h-9Z"/><circle fill="currentColor" cx="4" cy="4" r="1.5"/><circle fill="currentColor" cx="16" cy="4" r="1.5"/><circle fill="currentColor" cx="4" cy="16" r="1.5"/><circle fill="currentColor" cx="16" cy="16" r="1.5"/></svg>',ta='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M9.25 2h1.5v5.25H16v1.5h-5.25V16h-1.5v-7.25H4v-1.5h5.25V2Z"/><circle fill="currentColor" cx="10" cy="10" r="1.75"/></svg>',na='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/></svg>',ra='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="m434.8 137.65-149.36-68.1c-16.19-7.4-42.69-7.4-58.88 0L77.3 137.65c-17.6 8-17.6 21.09 0 29.09l148 67.5c16.89 7.7 44.69 7.7 61.58 0l148-67.5c17.52-8 17.52-21.1-.08-29.09M160 308.52l-82.7 37.11c-17.6 8-17.6 21.1 0 29.1l148 67.5c16.89 7.69 44.69 7.69 61.58 0l148-67.5c17.6-8 17.6-21.1 0-29.1l-79.94-38.47"/><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="m160 204.48-82.8 37.16c-17.6 8-17.6 21.1 0 29.1l148 67.49c16.89 7.7 44.69 7.7 61.58 0l148-67.49c17.7-8 17.7-21.1.1-29.1L352 204.48"/></svg>',aa='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M10.09 3.53 16.09 6.97 10.09 10.29 4.18 7 10.09 3.56M10.09 2.4 2.17 7 3.31 7.65 10.09 11.45 17 7.62 18.17 7 10.08 2.37 10.09 2.4Z"/><path fill="currentColor" d="M10.25 14.83 18.17 10.22 17 9.57 10.22 13.57 3.32 9.59 2.17 10.22 10.25 14.83Z"/><path fill="currentColor" d="M10.25 17.63 18.17 13 17 12.37 10.22 16.37 3.32 12.38 2.17 13 10.25 17.63Z"/></svg>',oa='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M10.09 5.15 16.09 8.59 10.09 11.91 4.18 8.59 10.09 5.15ZM10.09 4 2.17 8.61 3.31 9.25 10.09 13.06 17 9.24 18.16 8.61 10.08 4 10.09 4Z"/><path fill="currentColor" d="M10.25 16.46 18.17 11.85 17 11.2 10.22 15.2 3.32 11.21 2.17 11.85 10.25 16.46Z"/><path fill="currentColor" d="M3.5 3.5 16.5 16.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/></svg>',ia='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m18.5 10 4.4 11h-2.155l-1.201-3h-4.09l-1.199 3h-2.154L16.5 10h2zM10 2v2h6v2h-1.968a18.222 18.222 0 0 1-3.62 6.301 14.864 14.864 0 0 0 2.336 1.707l-.751 1.878A17.015 17.015 0 0 1 9 13.725 16.676 16.676 0 0 1 3.524 17.273l-.536-1.929a14.7 14.7 0 0 0 5.327-3.042A18.078 18.078 0 0 1 4.767 8h2.24A16.032 16.032 0 0 0 9 10.877 16.165 16.165 0 0 0 11.91 6.001L2 6V4h6V2h2zm7.5 10.885L16.253 16h2.492L17.5 12.885z"/></svg>',sa='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" aria-hidden="true"><path fill="currentColor" d="M600.704 64a32 32 0 0 1 30.464 22.208l35.2 109.376c14.784 7.232 28.928 15.36 42.432 24.512l112.384-24.192a32 32 0 0 1 34.432 15.36L944.32 364.8a32 32 0 0 1-4.032 37.504l-77.12 85.12a357 357 0 0 1 0 49.024l77.12 85.248a32 32 0 0 1 4.032 37.504l-88.704 153.6a32 32 0 0 1-34.432 15.296L708.8 803.904c-13.44 9.088-27.648 17.28-42.368 24.512l-35.264 109.376A32 32 0 0 1 600.704 960H423.296a32 32 0 0 1-30.464-22.208L357.696 828.48a352 352 0 0 1-42.56-24.64l-112.32 24.256a32 32 0 0 1-34.432-15.36L79.68 659.2a32 32 0 0 1 4.032-37.504l77.12-85.248a357 357 0 0 1 0-48.896l-77.12-85.248A32 32 0 0 1 79.68 364.8l88.704-153.6a32 32 0 0 1 34.432-15.296l112.32 24.256c13.568-9.152 27.776-17.408 42.56-24.64l35.2-109.312A32 32 0 0 1 423.232 64H600.64zm-23.424 64H446.72l-36.352 113.088l-24.512 11.968a294 294 0 0 0-34.816 20.096l-22.656 15.36l-116.224-25.088l-65.28 113.152l79.68 88.192l-1.92 27.136a293 293 0 0 0 0 40.192l1.92 27.136l-79.808 88.192l65.344 113.152l116.224-25.024l22.656 15.296a294 294 0 0 0 34.816 20.096l24.512 11.968L446.72 896h130.688l36.48-113.152l24.448-11.904a288 288 0 0 0 34.752-20.096l22.592-15.296l116.288 25.024l65.28-113.152l-79.744-88.192l1.92-27.136a293 293 0 0 0 0-40.256l-1.92-27.136l79.808-88.128l-65.344-113.152l-116.288 24.96l-22.592-15.232a288 288 0 0 0-34.752-20.096l-24.448-11.904L577.344 128zM512 320a192 192 0 1 1 0 384a192 192 0 0 1 0-384m0 64a128 128 0 1 0 0 256a128 128 0 0 0 0-256"/></svg>',la='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M3 2H2v16h16v-1H8v-5H3V2zm0 11v4h4v-4H3z"/></svg>',ca='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M16.98 11L18.5 11L18.5 10L16.98 10C16.86 8.13 16.05 6.44 14.8 5.2L16.88 2.83L16.12 2.17L14.05 4.54C12.79 3.57 11.21 3 9.5 3C5.36 3 2 6.36 2 10.5C2 14.64 5.36 18 9.5 18C13.47 18 16.73 14.91 16.98 11ZM15.98 10C15.86 8.43 15.18 7.01 14.14 5.95L10.6 10L15.98 10ZM13.39 5.29L8.4 11L15.98 11C15.73 14.36 12.92 17 9.5 17C5.91 17 3 14.09 3 10.5C3 6.91 5.91 4 9.5 4C10.96 4 12.31 4.48 13.39 5.29Z"/></svg>',da='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="#e75958" d="M22 12H12l5 8.66A10 10 0 0 0 22 12Z"/><path fill="#814dff" d="M17 20.66 12 12 7 20.66A10 10 0 0 0 17 20.66Z"/><path fill="#13b0ce" d="M7 20.66 12 12H2A10 10 0 0 0 7 20.66Z"/><path fill="#4ecd83" d="M2 12H12L7 3.34A10 10 0 0 0 2 12Z"/><path fill="#ffc33f" d="M7 3.34 12 12l5-8.66A10 10 0 0 0 7 3.34Z"/><path fill="#ff9543" d="M17 3.34 12 12H22A10 10 0 0 0 17 3.34Z"/></svg>',ua='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M10 6.5 5.5 11h9L10 6.5Z"/></svg>',B={zoomExtent:Kr,measureDistance:Jr,measureAngle:qr,measureArc:Qr,measureArea:ea,measureCoordinate:ta,clearMeasurements:na,layer:ra,layerOn:aa,layerOff:oa,language:ia,setting:sa,orthoMode:la,polarTracking:ca,color:da,chevronUp:ua};function W(e,t,n){const r=Object.entries(n).map(([a,o])=>`${a}="${Ne(o)}"`).join(" ");return`<button type="button" class="mlcad-tool-btn" title="${Ne(t)}" aria-label="${Ne(t)}" ${r}>${e}</button>`}function Ne(e){return e.replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;")}const fa=583902,ga=[90,45,30,23,18,10,5];function ma(e){return`#${e.toString(16).padStart(6,"0")}`}function ln(){return`<button type="button" class="mlcad-tool-btn mlcad-lang-btn" id="mlcad-lang-btn" data-i18n-key="toolbar.languageSwitch" data-i18n-attr="title aria-label" title="Switch language" aria-label="Switch language">
            ${B.language}
            <span class="mlcad-lang-badge" id="mlcad-lang-badge">EN</span>
          </button>`}function ha(){const e=ga.map(t=>`<button type="button" class="mlcad-tool-btn mlcad-settings-option-btn mlcad-polar-angle-btn" data-polar-ang="${t}" title="${t}°" aria-label="${t}°"><span class="mlcad-settings-option-indicator" aria-hidden="true"></span><span class="mlcad-settings-option-text">${t}°</span></button>`).join("");return`
      <div id="mlcad-settings-wrap" hidden>
        <div id="mlcad-settings-strip" role="toolbar" data-i18n-attr="aria-label" data-i18n-key="settings.toolbar" aria-label="Measure settings">
          <button type="button" class="mlcad-tool-btn mlcad-color-btn" id="mlcad-measure-color-btn" data-i18n-key="settings.measureColor" data-i18n-attr="title aria-label" title="Measure color" aria-label="Measure color">
            ${B.color}
          </button>
          <input type="color" id="mlcad-measure-color-input" class="mlcad-color-input" value="${ma(fa)}" tabindex="-1" aria-hidden="true" />
          ${W(B.orthoMode,"Orthogonal mode",{id:"mlcad-ortho-btn","data-toggle":"ortho","data-i18n-key":"settings.ortho","data-i18n-attr":"title aria-label"})}
          ${W(B.polarTracking,"Polar tracking",{id:"mlcad-polar-btn","data-toggle":"polar","data-i18n-key":"settings.polar","data-i18n-attr":"title aria-label"})}
          ${ln()}
        </div>
        <div id="mlcad-polar-angles" role="group" data-i18n-attr="aria-label" data-i18n-key="settings.polarAngles" aria-label="Polar tracking angles" hidden>
          ${e}
        </div>
      </div>`}const pa=`
  :root {
    --mlcad-ui-bg: rgba(24, 26, 30, 0.94);
    --mlcad-ui-bg-elevated: rgba(32, 35, 40, 0.98);
    --mlcad-ui-border: rgba(255, 255, 255, 0.1);
    --mlcad-ui-text: #e8eaed;
    --mlcad-ui-muted: #9aa0a6;
    --mlcad-accent: #08e8de;
    --mlcad-accent-active: #1a8cff;
    --mlcad-measure-accent: #08e8de;
    --mlcad-measure-accent-border: rgba(8, 232, 222, 0.45);
    --mlcad-measure-accent-fill: rgba(8, 232, 222, 0.2);
    --mlcad-shadow: 0 8px 28px rgba(0, 0, 0, 0.45);
    --mlcad-toolbar-width: 44px;
    --mlcad-drawer-width: 220px;
    --mlcad-drawer-gap: 8px;
    --mlcad-ui-inset: 12px;
    --mlcad-z-chrome: 7;
    --mlcad-z-measure: 5;
  }
  html, body {
    margin: 0; height: 100%; overflow: hidden;
    background: #121418;
    font-family: "Segoe UI", system-ui, -apple-system, sans-serif;
    color: var(--mlcad-ui-text);
  }
  #mlcad-root { position: relative; width: 100%; height: 100%; }
  #mlcad-root canvas {
    display: block;
    width: 100%;
    height: 100%;
    touch-action: none;
  }

  #mlcad-sidebar {
    position: absolute;
    left: var(--mlcad-ui-inset);
    top: 50%;
    z-index: var(--mlcad-z-chrome);
    transform: translateY(-50%);
    display: flex;
    align-items: flex-start;
    gap: var(--mlcad-drawer-gap);
    max-width: calc(100% - 2 * var(--mlcad-ui-inset));
    box-sizing: border-box;
    pointer-events: none;
  }
  #mlcad-sidebar > * { pointer-events: auto; }

  #mlcad-toolbar {
    flex-shrink: 0;
    display: flex; flex-direction: column; gap: 4px;
    padding: 6px;
    background: var(--mlcad-ui-bg);
    border: 1px solid var(--mlcad-ui-border);
    border-radius: 8px;
    box-shadow: var(--mlcad-shadow);
    backdrop-filter: blur(12px);
  }
  .mlcad-tool-btn {
    display: flex; align-items: center; justify-content: center;
    width: var(--mlcad-toolbar-width); height: var(--mlcad-toolbar-width);
    margin: 0; padding: 0;
    border: 1px solid transparent;
    border-radius: 6px;
    background: transparent;
    color: var(--mlcad-ui-text);
    cursor: pointer;
    transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease;
  }
  .mlcad-tool-btn:hover {
    background: rgba(255, 255, 255, 0.08);
    border-color: var(--mlcad-ui-border);
  }
  .mlcad-tool-btn.active {
    background: rgba(26, 140, 255, 0.22);
    border-color: rgba(26, 140, 255, 0.55);
    color: #fff;
  }
  .mlcad-tool-btn svg {
    width: 20px; height: 20px; display: block; flex-shrink: 0;
  }
  #mlcad-toolbar-toggle {
    height: calc(var(--mlcad-toolbar-width) / 2);
    margin-top: -4px;
    margin-bottom: -4px;
    border-radius: 4px;
  }
  #mlcad-toolbar-toggle svg {
    width: calc(var(--mlcad-toolbar-width) / 2);
    height: calc(var(--mlcad-toolbar-width) / 2);
  }
  .mlcad-tool-separator {
    height: 1px;
    margin: 4px 8px;
    background: var(--mlcad-ui-border);
  }
  .mlcad-lang-btn { position: relative; }
  .mlcad-lang-badge {
    position: absolute; right: 3px; bottom: 3px;
    min-width: 14px; height: 14px; padding: 0 3px;
    border-radius: 3px;
    background: rgba(8, 232, 222, 0.2);
    border: 1px solid rgba(8, 232, 222, 0.45);
    color: var(--mlcad-accent);
    font-size: 9px; font-weight: 700; line-height: 12px;
    letter-spacing: -0.02em;
    pointer-events: none;
  }

  #mlcad-layer-drawer {
    flex-shrink: 1;
    min-width: 0;
    width: var(--mlcad-drawer-width);
    max-height: min(420px, calc(100vh - 48px));
    display: flex; flex-direction: column;
    background: var(--mlcad-ui-bg-elevated);
    border: 1px solid var(--mlcad-ui-border);
    border-radius: 8px;
    box-shadow: var(--mlcad-shadow);
    backdrop-filter: blur(12px);
    overflow: hidden;
  }
  #mlcad-layer-drawer[hidden] { display: none; }

  .mlcad-drawer-header {
    display: flex; align-items: center; justify-content: space-between;
    gap: 6px; padding: 8px 10px;
    border-bottom: 1px solid var(--mlcad-ui-border);
    font-size: 13px; font-weight: 600;
  }
  .mlcad-drawer-close {
    width: 28px; height: 28px; padding: 0;
    border: none; border-radius: 4px;
    background: transparent; color: var(--mlcad-ui-muted);
    cursor: pointer; font-size: 18px; line-height: 1;
  }
  .mlcad-drawer-close:hover {
    background: rgba(255, 255, 255, 0.08); color: var(--mlcad-ui-text);
  }

  .mlcad-layer-actions {
    display: flex; gap: 4px; padding: 6px 8px;
    border-bottom: 1px solid var(--mlcad-ui-border);
  }
  .mlcad-layer-action-btn {
    flex: 1; display: inline-flex; align-items: center; justify-content: center; gap: 6px;
    min-height: 30px; padding: 4px 8px;
    border: 1px solid var(--mlcad-ui-border);
    border-radius: 5px;
    background: rgba(255, 255, 255, 0.04);
    color: var(--mlcad-ui-text);
    font-size: 12px; cursor: pointer;
  }
  .mlcad-layer-action-btn:hover { background: rgba(255, 255, 255, 0.1); }
  .mlcad-layer-action-btn svg { width: 14px; height: 14px; flex-shrink: 0; }

  #mlcad-layer-list {
    flex: 1; overflow: auto; padding: 4px 0;
  }
  .mlcad-layer-item {
    display: grid;
    grid-template-columns: auto auto 1fr auto;
    align-items: center; gap: 6px;
    padding: 5px 8px;
    font-size: 12px; cursor: pointer;
  }
  .mlcad-layer-item:hover { background: rgba(255, 255, 255, 0.05); }
  .mlcad-layer-item input { margin: 0; cursor: pointer; }
  .mlcad-layer-swatch {
    width: 12px; height: 12px; border-radius: 2px;
    border: 1px solid rgba(255, 255, 255, 0.28);
  }
  .mlcad-layer-name {
    overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
  }
  .mlcad-layer-zoom {
    display: flex; align-items: center; justify-content: center;
    width: 22px; height: 22px; padding: 0;
    border: 1px solid transparent; border-radius: 4px;
    background: transparent; color: var(--mlcad-ui-muted);
    cursor: pointer;
  }
  .mlcad-layer-zoom svg {
    width: 14px; height: 14px; display: block;
  }
  .mlcad-layer-zoom:hover:not(:disabled) {
    color: var(--mlcad-accent);
    border-color: var(--mlcad-ui-border);
    background: rgba(255, 255, 255, 0.06);
  }
  .mlcad-layer-zoom:disabled { opacity: 0.35; cursor: not-allowed; }

  #mlcad-status-bar {
    position: absolute; left: 12px; right: 12px; bottom: 10px; z-index: var(--mlcad-z-chrome);
    display: flex; align-items: center; min-height: 28px; padding: 0 12px;
    border: 1px solid var(--mlcad-ui-border);
    border-radius: 6px;
    background: var(--mlcad-ui-bg);
    color: var(--mlcad-ui-muted);
    font-size: 12px;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.35);
    backdrop-filter: blur(10px);
    pointer-events: none;
  }

  #mlcad-sidebar.mlcad-sidebar--collapsed #mlcad-settings-wrap,
  #mlcad-sidebar.mlcad-sidebar--collapsed #mlcad-layer-drawer {
    display: none !important;
  }
  #mlcad-sidebar.mlcad-sidebar--collapsed #mlcad-toolbar .mlcad-tool-btn:not(#mlcad-toolbar-toggle) {
    display: none;
  }
  #mlcad-sidebar.mlcad-sidebar--collapsed #mlcad-toolbar .mlcad-tool-separator {
    display: none;
  }

  #mlcad-settings-wrap {
    flex-shrink: 0;
    min-width: 0;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    gap: var(--mlcad-drawer-gap);
  }
  #mlcad-settings-wrap[hidden] { display: none; }

  #mlcad-settings-strip {
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
    padding: 6px;
    background: var(--mlcad-ui-bg);
    border: 1px solid var(--mlcad-ui-border);
    border-radius: 8px;
    box-shadow: var(--mlcad-shadow);
    backdrop-filter: blur(12px);
  }

  #mlcad-polar-angles {
    flex-shrink: 0;
    display: inline-flex;
    flex-direction: column;
    align-items: stretch;
    gap: 4px;
    padding: 6px;
    max-width: min(280px, calc(100vw - 2 * var(--mlcad-ui-inset) - 3 * var(--mlcad-toolbar-width) - 3 * var(--mlcad-drawer-gap)));
    background: var(--mlcad-ui-bg);
    border: 1px solid var(--mlcad-ui-border);
    border-radius: 8px;
    box-shadow: var(--mlcad-shadow);
    backdrop-filter: blur(12px);
  }
  #mlcad-polar-angles[hidden] { display: none; }

  .mlcad-color-input {
    position: absolute;
    width: 0;
    height: 0;
    opacity: 0;
    pointer-events: none;
  }
  .mlcad-settings-option-btn {
    width: 100%;
    box-sizing: border-box;
    height: var(--mlcad-toolbar-width);
    justify-content: flex-start;
    gap: 8px;
    padding: 0 10px;
    font-size: 11px;
    font-weight: 500;
  }
  .mlcad-settings-option-indicator {
    flex-shrink: 0;
    width: 10px;
    height: 10px;
    border: 1px solid var(--mlcad-ui-muted);
    border-radius: 2px;
    box-sizing: border-box;
    transition: background 0.15s ease, border-color 0.15s ease;
  }
  .mlcad-settings-option-btn.active .mlcad-settings-option-indicator {
    background: var(--mlcad-accent);
    border-color: var(--mlcad-accent);
  }
  .mlcad-settings-option-text {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    pointer-events: none;
    line-height: 1.2;
  }

  #mlcad-measure-overlays {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: var(--mlcad-z-measure);
    overflow: hidden;
  }
  .mlcad-measure-canvas {
    position: absolute;
    left: 0;
    top: 0;
    pointer-events: none;
  }
  .mlcad-measure-dot {
    position: absolute;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--mlcad-measure-accent);
    border: 2px solid rgba(255, 255, 255, 0.9);
    box-sizing: border-box;
    transform: translate(-50%, -50%);
    pointer-events: none;
  }
  .mlcad-measure-badge {
    position: absolute;
    padding: 3px 10px;
    border-radius: 14px;
    background: var(--mlcad-ui-bg-elevated);
    border: 1px solid var(--mlcad-measure-accent-border);
    color: var(--mlcad-measure-accent);
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
    transform: translate(-50%, -50%);
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
    pointer-events: none;
  }
  .mlcad-measure-badge--coordinate {
    transform: translate(-50%, calc(-50% - 16px));
  }
  .mlcad-measure-dot.mlcad-measure-selected {
    border-color: #ffd54f;
    box-shadow: 0 0 0 2px rgba(255, 213, 79, 0.55);
  }
  .mlcad-measure-badge.mlcad-measure-selected {
    border-color: rgba(255, 213, 79, 0.75);
    color: #ffd54f;
  }
  .mlcad-measure-canvas.mlcad-measure-selected {
    filter: drop-shadow(0 0 3px #ffd54f);
  }
  .mlcad-measure-live-label {
    position: absolute;
    pointer-events: none;
    color: var(--mlcad-measure-accent);
    font-size: 12px;
    font-weight: 600;
    text-shadow: 0 0 4px #000, 0 1px 3px #000;
    transform: translate(-50%, -120%);
    display: none;
  }
  #mlcad-loading {
    position: fixed; inset: 0; z-index: 100;
    display: flex; align-items: center; justify-content: center;
    background: #121418;
    transition: opacity 0.35s ease, visibility 0.35s ease;
  }
  #mlcad-loading.mlcad-loading--done {
    opacity: 0; visibility: hidden; pointer-events: none;
  }
  .mlcad-loading-spinner {
    width: 48px; height: 48px; box-sizing: border-box;
    border: 3px solid rgba(255, 255, 255, 0.12);
    border-top-color: var(--mlcad-accent);
    border-radius: 50%;
    animation: mlcad-spin 0.85s linear infinite;
  }
  @keyframes mlcad-spin { to { transform: rotate(360deg); } }

  @media (max-width: ${m.ML_UI_MOBILE_MAX_WIDTH}px) {
    :root {
      --mlcad-drawer-width: min(200px, calc(100vw - 2 * var(--mlcad-ui-inset) - var(--mlcad-toolbar-width) - var(--mlcad-drawer-gap)));
      --mlcad-ui-inset: 8px;
    }
    #mlcad-sidebar {
      left: var(--mlcad-ui-inset);
      right: var(--mlcad-ui-inset);
      width: auto;
    }
    #mlcad-layer-drawer {
      margin-left: auto;
      max-width: calc(100vw - 2 * var(--mlcad-ui-inset) - var(--mlcad-toolbar-width) - var(--mlcad-drawer-gap));
    }
    .mlcad-layer-action-btn {
      min-height: 28px;
      padding: 3px 6px;
      font-size: 11px;
      gap: 4px;
    }
    .mlcad-layer-action-btn svg { width: 12px; height: 12px; }
    .mlcad-layer-zoom {
      width: 20px;
      height: 20px;
    }
    .mlcad-layer-zoom svg {
      width: 12px;
      height: 12px;
    }
  }
`;function va(e,t="measure"){const n=t==="measure"?wa():"",r=t==="measure"?ba():"",a=t==="view"?ln():"";return`
  <div id="mlcad-loading" aria-hidden="true" style="background:${e}">
    <div class="mlcad-loading-spinner"></div>
  </div>
  <div id="mlcad-root">
    <aside id="mlcad-sidebar">
      <nav id="mlcad-toolbar" data-i18n-attr="aria-label" data-i18n-key="toolbar.viewerTools" aria-label="Viewer tools">
        ${W(B.zoomExtent,"Zoom extents",{"data-action":"fit","data-i18n-key":"toolbar.zoomExtents","data-i18n-attr":"title aria-label"})}
        ${t==="measure"?Lt():""}
        ${n}
        ${t==="measure"?Lt():""}
        ${W(B.layer,"Layers",{id:"mlcad-layers-btn","aria-haspopup":"dialog","aria-expanded":"false","data-i18n-key":"toolbar.layers","data-i18n-attr":"title aria-label"})}
        ${r}
        ${a}
        ${W(B.chevronUp,"Collapse toolbar",{id:"mlcad-toolbar-toggle","aria-expanded":"true","data-i18n-key":"toolbar.collapse","data-i18n-attr":"title aria-label"})}
      </nav>
      ${t==="measure"?ha():""}
      <div id="mlcad-layer-drawer" role="dialog" data-i18n-attr="aria-label" data-i18n-key="layers.title" aria-label="Layers" hidden>
        <div class="mlcad-drawer-header">
          <span data-i18n-key="layers.title" data-i18n-text>Layers</span>
          <button type="button" class="mlcad-drawer-close" id="mlcad-layer-close" data-i18n-key="layers.close" data-i18n-attr="aria-label" aria-label="Close layers">×</button>
        </div>
        <div class="mlcad-layer-actions">
          <button type="button" class="mlcad-layer-action-btn" id="mlcad-layer-show-all">
            ${B.layerOn}<span data-i18n-key="layers.showAll" data-i18n-text>Show all</span>
          </button>
          <button type="button" class="mlcad-layer-action-btn" id="mlcad-layer-hide-all">
            ${B.layerOff}<span data-i18n-key="layers.hideAll" data-i18n-text>Hide all</span>
          </button>
        </div>
        <div id="mlcad-layer-list"></div>
      </div>
    </aside>
    ${t==="measure"?'<footer id="mlcad-status-bar" aria-live="polite"></footer>':""}
  </div>`}function Lt(){return'<div class="mlcad-tool-separator" aria-hidden="true"></div>'}function wa(){return`
        ${W(B.measureDistance,"Measure distance",{"data-action":"measure","data-measure-mode":"distance","data-i18n-key":"toolbar.measureDistance","data-i18n-attr":"title aria-label"})}
        ${W(B.measureAngle,"Measure angle",{"data-action":"measure","data-measure-mode":"angle","data-i18n-key":"toolbar.measureAngle","data-i18n-attr":"title aria-label"})}
        ${W(B.measureArc,"Measure arc length",{"data-action":"measure","data-measure-mode":"arc","data-i18n-key":"toolbar.measureArc","data-i18n-attr":"title aria-label"})}
        ${W(B.measureArea,"Measure area",{"data-action":"measure","data-measure-mode":"area","data-i18n-key":"toolbar.measureArea","data-i18n-attr":"title aria-label"})}
        ${W(B.measureCoordinate,"Measure coordinates",{"data-action":"measure","data-measure-mode":"coordinate","data-i18n-key":"toolbar.measureCoordinate","data-i18n-attr":"title aria-label"})}
        ${W(B.clearMeasurements,"Clear measurements",{"data-action":"clear-measurements","data-i18n-key":"toolbar.clearMeasurements","data-i18n-attr":"title aria-label"})}`}function ba(){return W(B.setting,"Measure settings",{id:"mlcad-settings-btn","aria-haspopup":"true","aria-expanded":"false","data-i18n-key":"toolbar.settings","data-i18n-attr":"title aria-label"})}function ft(e,t){const n=t.title??e.meta.title??"CAD Drawing",r=Zt(e),a=t.viewerRuntime,o=Xt(),i=r.compression,s=`#${e.meta.background.toString(16).padStart(6,"0")}`,l=ze(e.meta.locale)??"en",c=e.meta.viewerMode??"measure";return`<!DOCTYPE html>
<html lang="${l}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta name="generator" content="mlightcad-cad-html-plugin" />
  <title>${ya(n)}</title>
  <style>${pa}</style>
</head>
<body>
${va(s,c)}
  <script id="mlcad-snapshot" type="${o}+${i};base64">${r.payload}<\/script>
  <script>${Aa(a)}<\/script>
</body>
</html>`}function ya(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Aa(e){return e.replace(/<\/script/gi,"<\\/script")}const xa=400;function se(e={}){return{exportInvisibleLayers:e.exportInvisibleLayers!==!1,initialView:e.initialView??"fit",viewerMode:e.viewerMode??"measure"}}function cn(e){const t=e.activeLayoutView,n=t.center,r=t.trCamera.zoom,a=Math.max(t.height,1),o=r*(2*xa)/a;return{centerX:n.x,centerY:n.y,zoom:o}}function ka(){return{minX:0,minY:0,maxX:0,maxY:0,valid:!1}}function Sa(e,t,n){if(t.length<3)return;const r=n[0],a=n[1];for(let o=0;o+2<t.length;o+=3){const i=kt(t[o],r),s=kt(t[o+1],a);e.valid?(i<e.minX&&(e.minX=i),i>e.maxX&&(e.maxX=i),s<e.minY&&(e.minY=s),s>e.maxY&&(e.maxY=s)):(e.minX=e.maxX=i,e.minY=e.maxY=s,e.valid=!0)}}function It(e,t){Sa(e,t.positions,t.offset)}function Ma(e){return e.valid?{minX:e.minX,minY:e.minY,maxX:e.maxX,maxY:e.maxY}:null}function Ca(e,t){const n=ka();for(const r of e)It(n,r);for(const r of t)It(n,r);return Ma(n)}class dn{build(t,n,r={}){return this.buildSync(t,n,r)}async buildAsync(t,n,r={}){await g.accmYieldForPaint();const a=r.exportInvisibleLayers!==!1,o=a?void 0:c=>fe(t,c,a),i=lt(n,{title:r.title,background:r.background}),s=[];t.layers.forEach(c=>{fe(t,c.name,a)&&s.push({name:c.name,color:c.color.RGB??16777215,visible:!c.isOff&&!c.isFrozen})});const l=[];for(const[c,d]of t.layouts){const u=[],f=[];for(const[,h]of d.layers){if(!fe(t,h.name,a))continue;const w=st(h.internalObject);u.push(...w.lineBatches),f.push(...w.meshBatches),await g.accmYieldForPaint()}l.push({btrId:c,name:zt(n,c),isModelSpace:c===t.modelSpaceBtrId,lineBatches:u,meshBatches:f,osnap:Pt(r)?ut(n,c,{includeLayer:o}):void 0}),await g.accmYieldForPaint()}return{version:ae,meta:Tt(i,r,l,t.activeLayoutBtrId||t.modelSpaceBtrId),layers:s,layouts:l,activeLayoutBtrId:t.activeLayoutBtrId||t.modelSpaceBtrId}}buildSync(t,n,r){const a=r.exportInvisibleLayers!==!1,o=a?void 0:c=>fe(t,c,a),i=lt(n,{title:r.title,background:r.background}),s=[];t.layers.forEach(c=>{fe(t,c.name,a)&&s.push({name:c.name,color:c.color.RGB??16777215,visible:!c.isOff&&!c.isFrozen})});const l=[];return t.layouts.forEach((c,d)=>{const u=[],f=[];for(const[,h]of c.layers){if(!fe(t,h.name,a))continue;const w=st(h.internalObject);u.push(...w.lineBatches),f.push(...w.meshBatches)}l.push({btrId:d,name:zt(n,d),isModelSpace:d===t.modelSpaceBtrId,lineBatches:u,meshBatches:f,osnap:Pt(r)?ut(n,d,{includeLayer:o}):void 0})}),{version:ae,meta:Tt(i,r,l,t.activeLayoutBtrId||t.modelSpaceBtrId),layers:s,layouts:l,activeLayoutBtrId:t.activeLayoutBtrId||t.modelSpaceBtrId}}}function Tt(e,t,n,r){const a=n.find(s=>s.btrId===r)??n[0],o=a?Ca(a.lineBatches,a.meshBatches):null,i=t.initialView??"fit";return{title:e.title,createdAt:new Date().toISOString(),extents:e.extents,viewExtents:o??void 0,units:e.units,background:e.background,locale:t.locale??m.AcApI18n.currentLocale,initialView:i,viewState:i==="current"?t.viewState:void 0,viewerMode:t.viewerMode??"measure"}}function Pt(e){return(e.viewerMode??"measure")==="measure"}function fe(e,t,n){if(n)return!0;const r=e.layers.get(t);return r?!r.isOff&&!r.isFrozen:!0}function zt(e,t){for(const n of e.tables.blockTable.newIterator())if(n.objectId===t)return n.name;return t}const Ea="./viewer-runtime.iife.js";class un{constructor(){this._snapshotBuilder=new dn}async prepareAcTrView2dForHtmlExport(t,n={}){if(!t||!("cadScene"in t)||!t.cadScene)throw new Error("CAD scene is not available. Open a drawing before exporting to HTML.");if(!(t instanceof m.AcTrView2d))throw new Error("HTML export requires a 2D CAD view. Open a drawing before exporting.");const r=se(n);return await t.ensureEntitiesConvertedForExport({includeInvisibleLayers:r.exportInvisibleLayers}),await g.accmYieldForPaint(),t}async convert(t,n={},r){const a=m.AcApDocManager.instance,o=se(n);await a.withBusyIndicator(async()=>{await g.accmYieldForPaint();const i=a.curDocument,s=await this.prepareAcTrView2dForHtmlExport(r??a.curView,o),l=t||i.fileName||i.docTitle,c=await this._snapshotBuilder.buildAsync(s.cadScene,i.database,{title:m.getDrawingExportBaseName(l),background:s.backgroundColor,exportInvisibleLayers:o.exportInvisibleLayers,initialView:o.initialView,viewerMode:o.viewerMode,viewState:o.initialView==="current"?cn(s):void 0});await g.accmYieldForPaint();const d=await this.loadViewerRuntime(a.htmlViewerRuntimeUrl);await g.accmYieldForPaint();const u=ft(c,{title:c.meta.title,viewerRuntime:d});await g.accmYieldForPaint(),this.downloadHtml(u,m.resolveExportDownloadName(l,"html"))})}async packSnapshot(t,n){const r=m.AcApDocManager.instance;await r.withBusyIndicator(async()=>{await g.accmYieldForPaint();const a=await this.loadViewerRuntime(r.htmlViewerRuntimeUrl);await g.accmYieldForPaint();const o=ft(t,{title:t.meta.title,viewerRuntime:a});await g.accmYieldForPaint(),this.downloadHtml(o,n)})}async loadViewerRuntime(t){const n=t!=null?String(t):Ea,r=await fetch(n);if(!r.ok)throw new Error(`Failed to load HTML viewer runtime from "${n}" (${r.status}). Build @mlightcad/cad-html-plugin and copy viewer-runtime.iife.js to your app assets.`);return r.text()}downloadHtml(t,n){const r=new Blob([t],{type:"text/html;charset=utf-8"}),a=URL.createObjectURL(r),o=document.createElement("a");o.href=a,o.download=n,document.body.appendChild(o),o.click(),document.body.removeChild(o),window.setTimeout(()=>URL.revokeObjectURL(a),6e4)}}class fn extends m.AcEdCommand{async execute(t){const n=await this.promptOptions();if(!n)return;await new un().convert(t.doc.fileName||t.doc.docTitle,n,t.view)}async promptOptions(){const t=await this.promptExportInvisibleLayers();if(t===void 0)return;const n=await this.promptInitialView();if(n===void 0)return;const r=await this.promptViewerMode();if(r!==void 0)return se({exportInvisibleLayers:t,initialView:n,viewerMode:r})}async promptExportInvisibleLayers(){const t=se(),n=new m.AcEdPromptKeywordOptions(m.AcApI18n.t("jig.chtml.exportInvisibleLayers"));n.allowNone=!0;const r=n.keywords.add(m.AcApI18n.t("jig.chtml.keywords.yes.display"),m.AcApI18n.t("jig.chtml.keywords.yes.global"),m.AcApI18n.t("jig.chtml.keywords.yes.local")),a=n.keywords.add(m.AcApI18n.t("jig.chtml.keywords.no.display"),m.AcApI18n.t("jig.chtml.keywords.no.global"),m.AcApI18n.t("jig.chtml.keywords.no.local"));n.keywords.default=t.exportInvisibleLayers?r:a;const o=await m.AcApDocManager.instance.editor.getKeywords(n);if(o.status!==m.AcEdPromptStatus.Cancel){if(o.status===m.AcEdPromptStatus.None)return t.exportInvisibleLayers;if(o.status===m.AcEdPromptStatus.OK||o.status===m.AcEdPromptStatus.Keyword)return o.stringResult?o.stringResult==="Yes":t.exportInvisibleLayers}}async promptInitialView(){const t=se(),n=new m.AcEdPromptKeywordOptions(m.AcApI18n.t("jig.chtml.initialView"));n.allowNone=!0;const r=n.keywords.add(m.AcApI18n.t("jig.chtml.keywords.extents.display"),m.AcApI18n.t("jig.chtml.keywords.extents.global"),m.AcApI18n.t("jig.chtml.keywords.extents.local")),a=n.keywords.add(m.AcApI18n.t("jig.chtml.keywords.current.display"),m.AcApI18n.t("jig.chtml.keywords.current.global"),m.AcApI18n.t("jig.chtml.keywords.current.local"));n.keywords.default=t.initialView==="current"?a:r;const o=await m.AcApDocManager.instance.editor.getKeywords(n);if(o.status!==m.AcEdPromptStatus.Cancel){if(o.status===m.AcEdPromptStatus.None)return t.initialView;if(o.status===m.AcEdPromptStatus.OK||o.status===m.AcEdPromptStatus.Keyword)return o.stringResult?o.stringResult==="Current"?"current":"fit":t.initialView}}async promptViewerMode(){const t=se(),n=new m.AcEdPromptKeywordOptions(m.AcApI18n.t("jig.chtml.viewerMode"));n.allowNone=!0;const r=n.keywords.add(m.AcApI18n.t("jig.chtml.keywords.view.display"),m.AcApI18n.t("jig.chtml.keywords.view.global"),m.AcApI18n.t("jig.chtml.keywords.view.local")),a=n.keywords.add(m.AcApI18n.t("jig.chtml.keywords.measure.display"),m.AcApI18n.t("jig.chtml.keywords.measure.global"),m.AcApI18n.t("jig.chtml.keywords.measure.local"));n.keywords.default=t.viewerMode==="view"?r:a;const o=await m.AcApDocManager.instance.editor.getKeywords(n);if(o.status!==m.AcEdPromptStatus.Cancel){if(o.status===m.AcEdPromptStatus.None)return t.viewerMode;if(o.status===m.AcEdPromptStatus.OK||o.status===m.AcEdPromptStatus.Keyword)return o.stringResult?o.stringResult==="View"?"view":"measure":t.viewerMode}}}const La="1.5.9",Ia={version:La};class Ta{constructor(){this.name="HtmlPlugin",this.version=Ia.version,this.description="HTML export (-chtml) command",this.registeredCommands=[]}onLoad(t,n){const r=m.AcEdCommandStack.SYSTEMT_COMMAND_GROUP_NAME,a=new fn;n.addCommand(r,"-chtml","-chtml",a),this.registeredCommands.push({group:r,name:"-chtml"}),n.lookupGlobalCmd("chtml")||(n.addCommand(r,"chtml","chtml",a),this.registeredCommands.push({group:r,name:"chtml"}))}onUnload(t,n){for(const r of this.registeredCommands)n.removeCmd(r.group,r.name);this.registeredCommands=[]}}async function Pa(){return new Ta}const za="viewer-runtime.iife.js";exports.HTML_PLUGIN_NAME=_t.HTML_PLUGIN_NAME;exports.HTML_PLUGIN_TRIGGERS=_t.HTML_PLUGIN_TRIGGERS;exports.ACEX_DEFAULT_OSNAP_MODES=hr;exports.ACEX_SNAPSHOT_COMPRESSION=Rt;exports.ACEX_SNAPSHOT_VERSION=ae;exports.AcApExportHtmlCmd=fn;exports.AcApHtmlConvertor=un;exports.AcApHtmlSnapshotBuilder=dn;exports.AcExHtmlI18n=Wr;exports.HTML_VIEWER_RUNTIME_FILE=za;exports.buildOsnapCatalog=ut;exports.buildViewerMetadata=lt;exports.captureAcApHtmlViewState=cn;exports.circleOrArcToAcGe=tn;exports.collectBatchesFromObject3D=st;exports.compressSnapshotBinary=Nt;exports.createHtmlPlugin=Pa;exports.decodeSnapshot=Xn;exports.decodeSnapshotBinary=Yt;exports.decompressSnapshotBinary=Vt;exports.detectAcExHtmlLocale=sn;exports.detectBrowserAcExHtmlLocale=on;exports.ellipseToAcGe=nn;exports.encodeSnapshot=Zt;exports.encodeSnapshotBinary=$t;exports.exportActiveBatchedLine2Slice=Jt;exports.exportActiveBatchedSlice=Te;exports.exportBufferGeometrySlice=ot;exports.packHtml=ft;exports.primitiveToAcGeCurve=Yr;exports.resolveAcApHtmlExportOptions=se;exports.resolveAcExHtmlLocale=ze;exports.snapshotMimeType=Xt;exports.splineToAcGe=rn;
