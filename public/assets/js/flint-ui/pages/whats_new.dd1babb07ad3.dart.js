(function dartProgram(){function copyProperties(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
b[q]=a[q]}}function mixinPropertiesHard(a,b){var s=Object.keys(a)
for(var r=0;r<s.length;r++){var q=s[r]
if(!b.hasOwnProperty(q)){b[q]=a[q]}}}function mixinPropertiesEasy(a,b){Object.assign(b,a)}var z=function(){var s=function(){}
s.prototype={p:{}}
var r=new s()
if(!(Object.getPrototypeOf(r)&&Object.getPrototypeOf(r).p===s.prototype.p))return false
try{if(typeof navigator!="undefined"&&typeof navigator.userAgent=="string"&&navigator.userAgent.indexOf("Chrome/")>=0)return true
if(typeof version=="function"&&version.length==0){var q=version()
if(/^\d+\.\d+\.\d+\.\d+$/.test(q))return true}}catch(p){}return false}()
function inherit(a,b){a.prototype.constructor=a
a.prototype["$i"+a.name]=a
if(b!=null){if(z){Object.setPrototypeOf(a.prototype,b.prototype)
return}var s=Object.create(b.prototype)
copyProperties(a.prototype,s)
a.prototype=s}}function inheritMany(a,b){for(var s=0;s<b.length;s++){inherit(b[s],a)}}function mixinEasy(a,b){mixinPropertiesEasy(b.prototype,a.prototype)
a.prototype.constructor=a}function mixinHard(a,b){mixinPropertiesHard(b.prototype,a.prototype)
a.prototype.constructor=a}function lazy(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){a[b]=d()}a[c]=function(){return this[b]}
return a[b]}}function lazyFinal(a,b,c,d){var s=a
a[b]=s
a[c]=function(){if(a[b]===s){var r=d()
if(a[b]!==s){A.mt(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.m(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.i0(b)
return new s(c,this)}:function(){if(s===null)s=A.i0(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.i0(a).prototype
return s}}var x=0
function tearOffParameters(a,b,c,d,e,f,g,h,i,j){if(typeof h=="number"){h+=x}return{co:a,iS:b,iI:c,rC:d,dV:e,cs:f,fs:g,fT:h,aI:i||0,nDA:j}}function installStaticTearOff(a,b,c,d,e,f,g,h){var s=tearOffParameters(a,true,false,c,d,e,f,g,h,false)
var r=staticTearOffGetter(s)
a[b]=r}function installInstanceTearOff(a,b,c,d,e,f,g,h,i,j){c=!!c
var s=tearOffParameters(a,false,c,d,e,f,g,h,i,!!j)
var r=instanceTearOffGetter(c,s)
a[b]=r}function setOrUpdateInterceptorsByTag(a){var s=v.interceptorsByTag
if(!s){v.interceptorsByTag=a
return}copyProperties(a,s)}function setOrUpdateLeafTags(a){var s=v.leafTags
if(!s){v.leafTags=a
return}copyProperties(a,s)}function updateTypes(a){var s=v.types
var r=s.length
s.push.apply(s,a)
return r}function updateHolder(a,b){copyProperties(b,a)
return a}var hunkHelpers=function(){var s=function(a,b,c,d,e){return function(f,g,h,i){return installInstanceTearOff(f,g,a,b,c,d,[h],i,e,false)}},r=function(a,b,c,d){return function(e,f,g,h){return installStaticTearOff(e,f,a,b,c,[g],h,d)}}
return{inherit:inherit,inheritMany:inheritMany,mixin:mixinEasy,mixinHard:mixinHard,installStaticTearOff:installStaticTearOff,installInstanceTearOff:installInstanceTearOff,_instance_0u:s(0,0,null,["$0"],0),_instance_1u:s(0,1,null,["$1"],0),_instance_2u:s(0,2,null,["$2"],0),_instance_0i:s(1,0,null,["$0"],0),_instance_1i:s(1,1,null,["$1"],0),_instance_2i:s(1,2,null,["$2"],0),_static_0:r(0,null,["$0"],0),_static_1:r(1,null,["$1"],0),_static_2:r(2,null,["$2"],0),makeConstList:makeConstList,lazy:lazy,lazyFinal:lazyFinal,updateHolder:updateHolder,convertToFastObject:convertToFastObject,updateTypes:updateTypes,setOrUpdateInterceptorsByTag:setOrUpdateInterceptorsByTag,setOrUpdateLeafTags:setOrUpdateLeafTags}}()
function initializeDeferredHunk(a){x=v.types.length
a(hunkHelpers,v,w,$)}var J={
i5(a,b,c,d){return{i:a,p:b,e:c,x:d}},
i2(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.i3==null){A.mg()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.k(A.hM("Return interceptor for "+A.w(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.fG
if(o==null)o=$.fG=A.hd(n)
p=q[o]}if(p!=null)return p
p=A.mm(a)
if(p!=null)return p
if(typeof a=="function")return B.cQ
s=Object.getPrototypeOf(a)
if(s==null)return B.ap
if(s===Object.prototype)return B.ap
if(typeof q=="function"){o=$.fG
if(o==null)o=$.fG=A.hd(n)
Object.defineProperty(q,o,{value:B.S,enumerable:false,writable:true,configurable:true})
return B.S}return B.S},
kj(a,b){if(a<0||a>4294967295)throw A.k(A.cc(a,0,4294967295,"length",null))
return J.kl(new Array(a),b)},
kk(a,b){if(a<0)throw A.k(A.cH("Length must be a non-negative integer: "+a,null))
return A.m(new Array(a),b.h("A<0>"))},
kl(a,b){var s=A.m(a,b.h("A<0>"))
s.$flags=1
return s},
io(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
km(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.io(r))break;++b}return b},
kn(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.D(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.io(q))break}return b},
aj(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bS.prototype
return J.d6.prototype}if(typeof a=="string")return J.b5.prototype
if(a==null)return J.bT.prototype
if(typeof a=="boolean")return J.d5.prototype
if(Array.isArray(a))return J.A.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aR.prototype
if(typeof a=="symbol")return J.bY.prototype
if(typeof a=="bigint")return J.bW.prototype
return a}if(a instanceof A.o)return a
return J.i2(a)},
hb(a){if(typeof a=="string")return J.b5.prototype
if(a==null)return a
if(Array.isArray(a))return J.A.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aR.prototype
if(typeof a=="symbol")return J.bY.prototype
if(typeof a=="bigint")return J.bW.prototype
return a}if(a instanceof A.o)return a
return J.i2(a)},
hc(a){if(a==null)return a
if(Array.isArray(a))return J.A.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aR.prototype
if(typeof a=="symbol")return J.bY.prototype
if(typeof a=="bigint")return J.bW.prototype
return a}if(a instanceof A.o)return a
return J.i2(a)},
mc(a){if(typeof a=="string")return J.b5.prototype
if(a==null)return a
if(!(a instanceof A.o))return J.ba.prototype
return a},
md(a){if(a==null)return a
if(!(a instanceof A.o))return J.ba.prototype
return a},
W(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aj(a).E(a,b)},
jY(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.mj(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.hb(a).k(a,b)},
jZ(a,b){return J.mc(a).bO(a,b)},
k_(a,b){return J.hc(a).O(a,b)},
ay(a){return J.aj(a).gD(a)},
bH(a){return J.hc(a).gu(a)},
e_(a){return J.hb(a).gp(a)},
k0(a){return J.aj(a).gH(a)},
k1(a,b,c){return J.hc(a).X(a,b,c)},
k2(a,b){return J.md(a).Z(a,b)},
C(a){return J.aj(a).j(a)},
d3:function d3(){},
d5:function d5(){},
bT:function bT(){},
bX:function bX(){},
aS:function aS(){},
dn:function dn(){},
ba:function ba(){},
aR:function aR(){},
bW:function bW(){},
bY:function bY(){},
A:function A(a){this.$ti=a},
d4:function d4(){},
ev:function ev(a){this.$ti=a},
b_:function b_(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bU:function bU(){},
bS:function bS(){},
d6:function d6(){},
b5:function b5(){}},A={hC:function hC(){},
aW(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
hL(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
i_(a,b,c){return a},
i4(a){var s,r
for(s=$.aq.length,r=0;r<s;++r)if(a===$.aq[r])return!0
return!1},
eF(a,b,c,d){if(t.r.b(a))return new A.b2(a,b,c.h("@<0>").v(d).h("b2<1,2>"))
return new A.a_(a,b,c.h("@<0>").v(d).h("a_<1,2>"))},
kh(){return new A.b9("No element")},
d9:function d9(a){this.a=a},
bK:function bK(a){this.a=a},
f5:function f5(){},
n:function n(){},
aa:function aa(){},
aI:function aI(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
a_:function a_(a,b,c){this.a=a
this.b=b
this.$ti=c},
b2:function b2(a,b,c){this.a=a
this.b=b
this.$ti=c},
c4:function c4(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
K:function K(a,b,c){this.a=a
this.b=b
this.$ti=c},
ac:function ac(a,b,c){this.a=a
this.b=b
this.$ti=c},
ck:function ck(a,b,c){this.a=a
this.b=b
this.$ti=c},
af:function af(){},
ci:function ci(){},
by:function by(){},
ii(){throw A.k(A.dH("Cannot modify unmodifiable Map"))},
jq(a){var s=A.jp(a)
if(s!=null)return s
return"minified:"+a},
mj(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
w(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.C(a)
return s},
dp(a){var s,r=$.iw
if(r==null)r=$.iw=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
dq(a){var s,r,q,p
if(a instanceof A.o)return A.ap(A.bl(a),null)
s=J.aj(a)
if(s===B.cP||s===B.cR||t.ak.b(a)){r=B.T(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.ap(A.bl(a),null)},
ix(a){var s,r,q
if(a==null||typeof a=="number"||A.hV(a))return J.C(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aN)return a.j(0)
if(a instanceof A.aC)return a.bM(!0)
s=$.jR()
for(r=0;r<1;++r){q=s[r].dG(a)
if(q!=null)return q}return"Instance of '"+A.dq(a)+"'"},
a6(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.r.bJ(s,10)|55296)>>>0,s&1023|56320)}throw A.k(A.cc(a,0,1114111,null,null))},
kq(a){var s=a.$thrownJsError
if(s==null)return null
return A.bk(s)},
iy(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a1(a,s)
a.$thrownJsError=s
s.stack=b.j(0)}},
D(a,b){if(a==null)J.e_(a)
throw A.k(A.h9(a,b))},
h9(a,b){var s,r="index"
if(!A.j1(b))return new A.aE(!0,b,r,null)
s=A.H(J.e_(a))
if(b<0||b>=s)return A.im(b,s,a,r)
return A.kr(b,r)},
k(a){return A.a1(a,new Error())},
a1(a,b){var s
if(a==null)a=new A.aK()
b.dartException=a
s=A.mv
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
mv(){return J.C(this.dartException)},
bo(a,b){throw A.a1(a,b==null?new Error():b)},
dZ(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.bo(A.lc(a,b,c),s)},
lc(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.c.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.cj("'"+s+"': Cannot "+o+" "+l+k+n)},
hu(a){throw A.k(A.ah(a))},
aL(a){var s,r,q,p,o,n
a=A.jk(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.m([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.fj(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
fk(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
iE(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
hD(a,b){var s=b==null,r=s?null:b.method
return new A.d7(a,r,s?null:b.receiver)},
aM(a){var s
if(a==null)return new A.f_(a)
if(a instanceof A.bQ){s=a.a
return A.aZ(a,s==null?A.ai(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.aZ(a,a.dartException)
return A.lX(a)},
aZ(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
lX(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.r.bJ(r,16)&8191)===10)switch(q){case 438:return A.aZ(a,A.hD(A.w(s)+" (Error "+q+")",null))
case 445:case 5007:A.w(s)
return A.aZ(a,new A.c9())}}if(a instanceof TypeError){p=$.js()
o=$.jt()
n=$.ju()
m=$.jv()
l=$.jy()
k=$.jz()
j=$.jx()
$.jw()
i=$.jB()
h=$.jA()
g=p.P(s)
if(g!=null)return A.aZ(a,A.hD(A.t(s),g))
else{g=o.P(s)
if(g!=null){g.method="call"
return A.aZ(a,A.hD(A.t(s),g))}else if(n.P(s)!=null||m.P(s)!=null||l.P(s)!=null||k.P(s)!=null||j.P(s)!=null||m.P(s)!=null||i.P(s)!=null||h.P(s)!=null){A.t(s)
return A.aZ(a,new A.c9())}}return A.aZ(a,new A.dG(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.ch()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.aZ(a,new A.aE(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.ch()
return a},
bk(a){var s
if(a instanceof A.bQ)return a.b
if(a==null)return new A.cx(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.cx(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
jh(a){if(a==null)return J.ay(a)
if(typeof a=="object")return A.dp(a)
return J.ay(a)},
ma(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.i(0,a[s],a[r])}return b},
mb(a,b){var s,r=a.length
for(s=0;s<r;++s)b.B(0,a[s])
return b},
lq(a,b,c,d,e,f){t.Z.a(a)
switch(A.H(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.k(new A.fv("Unsupported number of arguments for wrapped closure"))},
h4(a,b){var s=a.$identity
if(!!s)return s
s=A.m5(a,b)
a.$identity=s
return s},
m5(a,b){var s
switch(b){case 0:s=a.$0
break
case 1:s=a.$1
break
case 2:s=a.$2
break
case 3:s=a.$3
break
case 4:s=a.$4
break
default:s=null}if(s!=null)return s.bind(a)
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.lq)},
k9(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.dv().constructor.prototype):Object.create(new A.bp(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.ih(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.k5(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.ih(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
k5(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.k("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.k3)}throw A.k("Error in functionType of tearoff")},
k6(a,b,c,d){var s=A.ig
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
ih(a,b,c,d){if(c)return A.k8(a,b,d)
return A.k6(b.length,d,a,b)},
k7(a,b,c,d){var s=A.ig,r=A.k4
switch(b?-1:a){case 0:throw A.k(new A.dt("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
k8(a,b,c){var s,r
if($.id==null)$.id=A.ic("interceptor")
if($.ie==null)$.ie=A.ic("receiver")
s=b.length
r=A.k7(s,c,a,b)
return r},
i0(a){return A.k9(a)},
k3(a,b){return A.cC(v.typeUniverse,A.bl(a.a),b)},
ig(a){return a.a},
k4(a){return a.b},
ic(a){var s,r,q,p=new A.bp("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.k(A.cH("Field name "+a+" not found.",null))},
hd(a){return v.getIsolateTag(a)},
mm(a){var s,r,q,p,o,n=A.t($.jf.$1(a)),m=$.ha[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hi[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.at($.ja.$2(a,n))
if(q!=null){m=$.ha[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hi[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.hm(s)
$.ha[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.hi[n]=s
return s}if(p==="-"){o=A.hm(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.ji(a,s)
if(p==="*")throw A.k(A.hM(n))
if(v.leafTags[n]===true){o=A.hm(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.ji(a,s)},
ji(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.i5(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
hm(a){return J.i5(a,!1,null,!!a.$iam)},
mo(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.hm(s)
else return J.i5(s,c,null,null)},
mg(){if(!0===$.i3)return
$.i3=!0
A.mh()},
mh(){var s,r,q,p,o,n,m,l
$.ha=Object.create(null)
$.hi=Object.create(null)
A.mf()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.jj.$1(o)
if(n!=null){m=A.mo(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
mf(){var s,r,q,p,o,n,m=B.aE()
m=A.bE(B.aF,A.bE(B.aG,A.bE(B.U,A.bE(B.U,A.bE(B.aH,A.bE(B.aI,A.bE(B.aJ(B.T),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.jf=new A.hf(p)
$.ja=new A.hg(o)
$.jj=new A.hh(n)},
bE(a,b){return a(b)||b},
m8(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
ip(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.k(A.ik("Illegal RegExp pattern ("+String(o)+")",a))},
je(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
jk(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
cF(a,b,c){var s
if(typeof b=="string")return A.mr(a,b,c)
if(b instanceof A.bV){s=b.gby()
s.lastIndex=0
return a.replace(s,A.je(c))}return A.mq(a,b,c)},
mq(a,b,c){var s,r,q,p
for(s=J.jZ(b,a),s=s.gu(s),r=0,q="";s.m();){p=s.gt()
q=q+a.substring(r,p.gbg())+c
r=p.gb5()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
mr(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.jk(b),"g"),A.je(c))},
j:function j(a,b){this.a=a
this.b=b},
Q:function Q(a,b){this.a=a
this.b=b},
B:function B(a,b,c){this.a=a
this.b=b
this.c=c},
bL:function bL(){},
e8:function e8(a,b,c){this.a=a
this.b=b
this.c=c},
v:function v(a,b,c){this.a=a
this.b=b
this.$ti=c},
cp:function cp(a,b){this.a=a
this.$ti=b},
bd:function bd(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bM:function bM(){},
br:function br(a,b,c){this.a=a
this.b=b
this.$ti=c},
ce:function ce(){},
fj:function fj(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
c9:function c9(){},
d7:function d7(a,b,c){this.a=a
this.b=b
this.c=c},
dG:function dG(a){this.a=a},
f_:function f_(a){this.a=a},
bQ:function bQ(a,b){this.a=a
this.b=b},
cx:function cx(a){this.a=a
this.b=null},
aN:function aN(){},
cL:function cL(){},
cM:function cM(){},
dB:function dB(){},
dv:function dv(){},
bp:function bp(a,b){this.a=a
this.b=b},
dt:function dt(a){this.a=a},
aG:function aG(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
ew:function ew(a){this.a=a},
eA:function eA(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
b6:function b6(a,b){this.a=a
this.$ti=b},
c2:function c2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
eB:function eB(a,b){this.a=a
this.$ti=b},
b7:function b7(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
G:function G(a,b){this.a=a
this.$ti=b},
c1:function c1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
hf:function hf(a){this.a=a},
hg:function hg(a){this.a=a},
hh:function hh(a){this.a=a},
aC:function aC(){},
bg:function bg(){},
bA:function bA(){},
bV:function bV(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
cr:function cr(a){this.b=a},
dK:function dK(a,b,c){this.a=a
this.b=b
this.c=c},
dL:function dL(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
dx:function dx(a,b){this.a=a
this.c=b},
dV:function dV(a,b,c){this.a=a
this.b=b
this.c=c},
dW:function dW(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
bh(a,b,c){if(a>>>0!==a||a>=c)throw A.k(A.h9(b,a))},
bu:function bu(){},
c7:function c7(){},
dc:function dc(){},
bv:function bv(){},
c5:function c5(){},
c6:function c6(){},
dd:function dd(){},
de:function de(){},
df:function df(){},
dg:function dg(){},
dh:function dh(){},
di:function di(){},
dj:function dj(){},
c8:function c8(){},
dk:function dk(){},
cs:function cs(){},
ct:function ct(){},
cu:function cu(){},
cv:function cv(){},
hH(a,b){var s=b.c
return s==null?b.c=A.cA(a,"au",[b.x]):s},
iA(a){var s=a.w
if(s===6||s===7)return A.iA(a.x)
return s===11||s===12},
kv(a){return a.as},
ad(a){return A.fO(v.typeUniverse,a,!1)},
bi(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.bi(a1,s,a3,a4)
if(r===s)return a2
return A.iO(a1,r,!0)
case 7:s=a2.x
r=A.bi(a1,s,a3,a4)
if(r===s)return a2
return A.iN(a1,r,!0)
case 8:q=a2.y
p=A.bD(a1,q,a3,a4)
if(p===q)return a2
return A.cA(a1,a2.x,p)
case 9:o=a2.x
n=A.bi(a1,o,a3,a4)
m=a2.y
l=A.bD(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.hQ(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.bD(a1,j,a3,a4)
if(i===j)return a2
return A.iP(a1,k,i)
case 11:h=a2.x
g=A.bi(a1,h,a3,a4)
f=a2.y
e=A.lS(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.iM(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.bD(a1,d,a3,a4)
o=a2.x
n=A.bi(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.hR(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.k(A.cK("Attempted to substitute unexpected RTI kind "+a0))}},
bD(a,b,c,d){var s,r,q,p,o=b.length,n=A.fP(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.bi(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
lT(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.fP(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.bi(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
lS(a,b,c,d){var s,r=b.a,q=A.bD(a,r,c,d),p=b.b,o=A.bD(a,p,c,d),n=b.c,m=A.lT(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.dQ()
s.a=q
s.b=o
s.c=m
return s},
m(a,b){a[v.arrayRti]=b
return a},
jd(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.me(s)
return a.$S()}return null},
mi(a,b){var s
if(A.iA(b))if(a instanceof A.aN){s=A.jd(a)
if(s!=null)return s}return A.bl(a)},
bl(a){if(a instanceof A.o)return A.p(a)
if(Array.isArray(a))return A.a0(a)
return A.hU(J.aj(a))},
a0(a){var s=a[v.arrayRti],r=t.b
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
p(a){var s=a.$ti
return s!=null?s:A.hU(a)},
hU(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.ln(a,s)},
ln(a,b){var s=a instanceof A.aN?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.l0(v.typeUniverse,s.name)
b.$ccache=r
return r},
me(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.fO(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
bF(a){return A.bj(A.p(a))},
hY(a){var s
if(a instanceof A.aC)return A.m9(a.$r,a.aP())
s=a instanceof A.aN?A.jd(a):null
if(s!=null)return s
if(t.dm.b(a))return J.k0(a).a
if(Array.isArray(a))return A.a0(a)
return A.bl(a)},
bj(a){var s=a.r
return s==null?a.r=new A.fN(a):s},
m9(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.D(q,0)
s=A.cC(v.typeUniverse,A.hY(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.D(q,r)
s=A.iR(v.typeUniverse,s,A.hY(q[r]))}return A.cC(v.typeUniverse,s,a)},
ax(a){return A.bj(A.fO(v.typeUniverse,a,!1))},
lm(a){var s=this
s.b=A.lP(s)
return s.b(a)},
lP(a){var s,r,q,p,o
if(a===t.K)return A.lw
if(A.bm(a))return A.lA
s=a.w
if(s===6)return A.lh
if(s===1)return A.j3
if(s===7)return A.lr
r=A.lO(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.bm)){a.f="$i"+q
if(q==="x")return A.lu
if(a===t.m)return A.lt
return A.lz}}else if(s===10){p=A.m8(a.x,a.y)
o=p==null?A.j3:p
return o==null?A.ai(o):o}return A.lf},
lO(a){if(a.w===8){if(a===t.S)return A.j1
if(a===t.i||a===t.o)return A.lv
if(a===t.N)return A.ly
if(a===t.y)return A.hV}return null},
ll(a){var s=this,r=A.le
if(A.bm(s))r=A.l8
else if(s===t.K)r=A.ai
else if(A.bG(s)){r=A.lg
if(s===t.h6)r=A.hS
else if(s===t.dk)r=A.at
else if(s===t.u)r=A.l3
else if(s===t.cg)r=A.iU
else if(s===t.cD)r=A.l5
else if(s===t.an)r=A.R}else if(s===t.S)r=A.H
else if(s===t.N)r=A.t
else if(s===t.y)r=A.dY
else if(s===t.o)r=A.l6
else if(s===t.i)r=A.l4
else if(s===t.m)r=A.d
s.a=r
return s.a(a)},
lf(a){var s=this
if(a==null)return A.bG(s)
return A.mk(v.typeUniverse,A.mi(a,s),s)},
lh(a){if(a==null)return!0
return this.x.b(a)},
lz(a){var s,r=this
if(a==null)return A.bG(r)
s=r.f
if(a instanceof A.o)return!!a[s]
return!!J.aj(a)[s]},
lu(a){var s,r=this
if(a==null)return A.bG(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.o)return!!a[s]
return!!J.aj(a)[s]},
lt(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.o)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
j2(a){if(typeof a=="object"){if(a instanceof A.o)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
le(a){var s=this
if(a==null){if(A.bG(s))return a}else if(s.b(a))return a
throw A.a1(A.iY(a,s),new Error())},
lg(a){var s=this
if(a==null||s.b(a))return a
throw A.a1(A.iY(a,s),new Error())},
iY(a,b){return new A.cy("TypeError: "+A.iH(a,A.ap(b,null)))},
iH(a,b){return A.cQ(a)+": type '"+A.ap(A.hY(a),null)+"' is not a subtype of type '"+b+"'"},
as(a,b){return new A.cy("TypeError: "+A.iH(a,b))},
lr(a){var s=this
return s.x.b(a)||A.hH(v.typeUniverse,s).b(a)},
lw(a){return a!=null},
ai(a){if(a!=null)return a
throw A.a1(A.as(a,"Object"),new Error())},
lA(a){return!0},
l8(a){return a},
j3(a){return!1},
hV(a){return!0===a||!1===a},
dY(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a1(A.as(a,"bool"),new Error())},
l3(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a1(A.as(a,"bool?"),new Error())},
l4(a){if(typeof a=="number")return a
throw A.a1(A.as(a,"double"),new Error())},
l5(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a1(A.as(a,"double?"),new Error())},
j1(a){return typeof a=="number"&&Math.floor(a)===a},
H(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a1(A.as(a,"int"),new Error())},
hS(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a1(A.as(a,"int?"),new Error())},
lv(a){return typeof a=="number"},
l6(a){if(typeof a=="number")return a
throw A.a1(A.as(a,"num"),new Error())},
iU(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a1(A.as(a,"num?"),new Error())},
ly(a){return typeof a=="string"},
t(a){if(typeof a=="string")return a
throw A.a1(A.as(a,"String"),new Error())},
at(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a1(A.as(a,"String?"),new Error())},
d(a){if(A.j2(a))return a
throw A.a1(A.as(a,"JSObject"),new Error())},
R(a){if(a==null)return a
if(A.j2(a))return a
throw A.a1(A.as(a,"JSObject?"),new Error())},
j7(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.ap(a[q],b)
return s},
lF(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.j7(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.ap(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
iZ(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.m([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.B(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.D(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.ap(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.ap(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.ap(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.ap(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.ap(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
ap(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.ap(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.ap(a.x,b)+">"
if(l===8){p=A.lW(a.x)
o=a.y
return o.length>0?p+("<"+A.j7(o,b)+">"):p}if(l===10)return A.lF(a,b)
if(l===11)return A.iZ(a,b,null)
if(l===12)return A.iZ(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.D(b,n)
return b[n]}return"?"},
lW(a){var s=A.jp(a)
if(s!=null)return s
return"minified:"+a},
l1(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
l0(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.fO(a,b,!1)
else if(typeof m=="number"){s=m
r=A.cB(a,5,"#")
q=A.fP(s)
for(p=0;p<s;++p)q[p]=r
o=A.cA(a,b,q)
n[b]=o
return o}else return m},
l_(a,b){return A.iS(a.tR,b)},
kZ(a,b){return A.iS(a.eT,b)},
fO(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.iQ(a,null,b,!1)
r.set(b,s)
return s},
cC(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.iQ(a,b,c,!0)
q.set(c,r)
return r},
iR(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.hQ(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
iQ(a,b,c,d){return A.kR(A.kL(a,b,c,d))},
aX(a,b){b.a=A.ll
b.b=A.lm
return b},
cB(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.av(null,null)
s.w=b
s.as=c
r=A.aX(a,s)
a.eC.set(c,r)
return r},
iO(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.kX(a,b,r,c)
a.eC.set(r,s)
return s},
kX(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.bm(b))if(!(b===t.a||b===t.T))if(s!==6)r=s===7&&A.bG(b.x)
if(r)return b
else if(s===1)return t.a}q=new A.av(null,null)
q.w=6
q.x=b
q.as=c
return A.aX(a,q)},
iN(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.kV(a,b,r,c)
a.eC.set(r,s)
return s},
kV(a,b,c,d){var s,r
if(d){s=b.w
if(A.bm(b)||b===t.K)return b
else if(s===1)return A.cA(a,"au",[b])
else if(b===t.a||b===t.T)return t.eH}r=new A.av(null,null)
r.w=7
r.x=b
r.as=c
return A.aX(a,r)},
kY(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.av(null,null)
s.w=13
s.x=b
s.as=q
r=A.aX(a,s)
a.eC.set(q,r)
return r},
cz(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
kU(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
cA(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.cz(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.av(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.aX(a,r)
a.eC.set(p,q)
return q},
hQ(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.cz(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.av(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.aX(a,o)
a.eC.set(q,n)
return n},
iP(a,b,c){var s,r,q="+"+(b+"("+A.cz(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.av(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.aX(a,s)
a.eC.set(q,r)
return r},
iM(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.cz(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.cz(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.kU(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.av(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.aX(a,p)
a.eC.set(r,o)
return o},
hR(a,b,c,d){var s,r=b.as+("<"+A.cz(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.kW(a,b,c,r,d)
a.eC.set(r,s)
return s},
kW(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.fP(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.bi(a,b,r,0)
m=A.bD(a,c,r,0)
return A.hR(a,n,m,c!==m)}}l=new A.av(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.aX(a,l)},
kL(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
kR(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.kN(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.iJ(a,r,l,k,!1)
else if(q===46)r=A.iJ(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.bf(a.u,a.e,k.pop()))
break
case 94:k.push(A.kY(a.u,k.pop()))
break
case 35:k.push(A.cB(a.u,5,"#"))
break
case 64:k.push(A.cB(a.u,2,"@"))
break
case 126:k.push(A.cB(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.kP(a,k)
break
case 38:A.kO(a,k)
break
case 63:p=a.u
k.push(A.iO(p,A.bf(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.iN(p,A.bf(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.kM(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.iK(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.kS(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-2)
break
case 43:n=l.indexOf("(",r)
k.push(l.substring(r,n))
k.push(-4)
k.push(a.p)
a.p=k.length
r=n+1
break
default:throw"Bad character "+q}}}m=k.pop()
return A.bf(a.u,a.e,m)},
kN(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
iJ(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.l1(s,o.x)[p]
if(n==null)A.bo('No "'+p+'" in "'+A.kv(o)+'"')
d.push(A.cC(s,o,n))}else d.push(p)
return m},
kP(a,b){var s,r=a.u,q=A.iI(a,b),p=b.pop()
if(typeof p=="string")b.push(A.cA(r,p,q))
else{s=A.bf(r,a.e,p)
switch(s.w){case 11:b.push(A.hR(r,s,q,a.n))
break
default:b.push(A.hQ(r,s,q))
break}}},
kM(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.iI(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.bf(p,a.e,o)
q=new A.dQ()
q.a=s
q.b=n
q.c=m
b.push(A.iM(p,r,q))
return
case-4:b.push(A.iP(p,b.pop(),s))
return
default:throw A.k(A.cK("Unexpected state under `()`: "+A.w(o)))}},
kO(a,b){var s=b.pop()
if(0===s){b.push(A.cB(a.u,1,"0&"))
return}if(1===s){b.push(A.cB(a.u,4,"1&"))
return}throw A.k(A.cK("Unexpected extended operation "+A.w(s)))},
iI(a,b){var s=b.splice(a.p)
A.iK(a.u,a.e,s)
a.p=b.pop()
return s},
bf(a,b,c){if(typeof c=="string")return A.cA(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.kQ(a,b,c)}else return c},
iK(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.bf(a,b,c[s])},
kS(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.bf(a,b,c[s])},
kQ(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.k(A.cK("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.k(A.cK("Bad index "+c+" for "+b.j(0)))},
mk(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.X(a,b,null,c,null)
r.set(c,s)}return s},
X(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.bm(d))return!0
s=b.w
if(s===4)return!0
if(A.bm(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.X(a,c[b.x],c,d,e))return!0
q=d.w
p=t.a
if(b===p||b===t.T){if(q===7)return A.X(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.X(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.X(a,b.x,c,d,e))return!1
return A.X(a,A.hH(a,b),c,d,e)}if(s===6)return A.X(a,p,c,d,e)&&A.X(a,b.x,c,d,e)
if(q===7){if(A.X(a,b,c,d.x,e))return!0
return A.X(a,b,c,A.hH(a,d),e)}if(q===6)return A.X(a,b,c,p,e)||A.X(a,b,c,d.x,e)
if(r)return!1
p=s!==11
if((!p||s===12)&&d===t.Z)return!0
o=s===10
if(o&&d===t.gT)return!0
if(q===12){if(b===t.g)return!0
if(s!==12)return!1
n=b.y
m=d.y
l=n.length
if(l!==m.length)return!1
c=c==null?n:n.concat(c)
e=e==null?m:m.concat(e)
for(k=0;k<l;++k){j=n[k]
i=m[k]
if(!A.X(a,j,c,i,e)||!A.X(a,i,e,j,c))return!1}return A.j0(a,b.x,c,d.x,e)}if(q===11){if(b===t.g)return!0
if(p)return!1
return A.j0(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.ls(a,b,c,d,e)}if(o&&q===10)return A.lx(a,b,c,d,e)
return!1},
j0(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.X(a3,a4.x,a5,a6.x,a7))return!1
s=a4.y
r=a6.y
q=s.a
p=r.a
o=q.length
n=p.length
if(o>n)return!1
m=n-o
l=s.b
k=r.b
j=l.length
i=k.length
if(o+j<n+i)return!1
for(h=0;h<o;++h){g=q[h]
if(!A.X(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.X(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.X(a3,k[h],a7,g,a5))return!1}f=s.c
e=r.c
d=f.length
c=e.length
for(b=0,a=0;a<c;a+=3){a0=e[a]
for(;;){if(b>=d)return!1
a1=f[b]
b+=3
if(a0<a1)return!1
a2=f[b-2]
if(a1<a0){if(a2)return!1
continue}g=e[a+1]
if(a2&&!g)return!1
g=f[b-1]
if(!A.X(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
ls(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.cC(a,b,r[o])
return A.iT(a,p,null,c,d.y,e)}return A.iT(a,b.y,null,c,d.y,e)},
iT(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.X(a,b[s],d,e[s],f))return!1
return!0},
lx(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.X(a,r[s],c,q[s],e))return!1
return!0},
bG(a){var s=a.w,r=!0
if(!(a===t.a||a===t.T))if(!A.bm(a))if(s!==6)r=s===7&&A.bG(a.x)
return r},
bm(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
iS(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
fP(a){return a>0?new Array(a):v.typeUniverse.sEA},
av:function av(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dQ:function dQ(){this.c=this.b=this.a=null},
fN:function fN(a){this.a=a},
dP:function dP(){},
cy:function cy(a){this.a=a},
kF(){var s,r,q
if(self.scheduleImmediate!=null)return A.m_()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.h4(new A.fp(s),1)).observe(r,{childList:true})
return new A.fo(s,r,q)}else if(self.setImmediate!=null)return A.m0()
return A.m1()},
kG(a){self.scheduleImmediate(A.h4(new A.fq(t.M.a(a)),0))},
kH(a){self.setImmediate(A.h4(new A.fr(t.M.a(a)),0))},
kI(a){t.M.a(a)
A.kT(0,a)},
kT(a,b){var s=new A.fL()
s.ci(a,b)
return s},
j4(a){return new A.dM(new A.P($.M,a.h("P<0>")),a.h("dM<0>"))},
iX(a,b){a.$2(0,null)
b.b=!0
return b.a},
hT(a,b){A.l9(a,b)},
iW(a,b){b.b_(a)},
iV(a,b){b.b1(A.aM(a),A.bk(a))},
l9(a,b){var s,r,q=new A.fR(b),p=new A.fS(b)
if(a instanceof A.P)a.bL(q,p,t.z)
else{s=t.z
if(a instanceof A.P)a.c7(q,p,s)
else{r=new A.P($.M,t._)
r.a=8
r.c=a
r.bL(q,p,s)}}},
j9(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.M
return r.bD(r,t.as.a(new A.h3(s)),t.H,t.S,t.z)},
iL(a,b,c){return 0},
e1(a){var s
if(t.C.b(a)){s=a.ga1()
if(s!=null)return s}return B.E},
lo(a,b){var s=$.M
if(s===B.p)return null
s.cC(s,a,b)
return null},
lp(a,b){if($.M!==B.p)A.lo(a,b)
if(b==null)if(t.C.b(a)){b=a.ga1()
if(b==null){A.iy(a,B.E)
b=B.E}}else b=B.E
else if(t.C.b(a))A.iy(a,b)
return new A.ar(a,b)},
hO(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.kw()
b.aH(new A.ar(new A.aE(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.bB(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.a5()
b.ad(n.a)
A.bc(b,p)
return}b.a^=2
o=b.b
o.a6(o,new A.fz(n,b))},
bc(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.n,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.aQ(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.bc(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.M
if(h!==i)$.M=i
else h=null
d=d.c
if((d&15)===8)new A.fD(q,e,n).$0()
else if(o){if((d&1)!==0)new A.fC(q,j).$0()}else if((d&2)!==0)new A.fB(e,q).$0()
if(h!=null)$.M=h
d=q.c
if(d instanceof A.P){p=q.a.$ti
p=p.h("au<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.af(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.hO(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.af(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
lG(a,b){var s=t.Q
if(s.b(a))return b.bD(b,s.a(a),t.z,t.K,t.j)
s=t.v
if(s.b(a))return b.aW(b,s.a(a),t.z,t.K)
throw A.k(A.cI(a,"onError",u.c))},
lC(){var s,r
for(s=$.bC;s!=null;s=$.bC){$.cE=null
r=s.b
$.bC=r
if(r==null)$.cD=null
s.a.$0()}},
lR(){$.hW=!0
try{A.lC()}finally{$.cE=null
$.hW=!1
if($.bC!=null)$.ia().$1(A.jb())}},
j8(a){var s=new A.dN(a),r=$.cD
if(r==null){$.bC=$.cD=s
if(!$.hW)$.ia().$1(A.jb())}else $.cD=r.b=s},
lJ(a){var s,r,q,p=$.bC
if(p==null){A.j8(a)
$.cE=$.cD
return}s=new A.dN(a)
r=$.cE
if(r==null){s.b=p
$.bC=$.cE=s}else{q=r.b
s.b=q
$.cE=r.b=s
if(q==null)$.cD=s}},
hq(a){var s=$.M
if(B.p===s){A.hX(B.p,a)
return}A.hX(s,s.bE(s,a,t.H))
return},
mE(a,b){A.i_(a,"stream",t.K)
return new A.dU(b.h("dU<0>"))},
lH(a,b){A.lJ(new A.fY(a,b))},
hX(a,b){if(B.p!==a)b=a.d6(b,t.H)
A.j8(b)},
fp:function fp(a){this.a=a},
fo:function fo(a,b,c){this.a=a
this.b=b
this.c=c},
fq:function fq(a){this.a=a},
fr:function fr(a){this.a=a},
fL:function fL(){},
fM:function fM(a,b){this.a=a
this.b=b},
dM:function dM(a,b){this.a=a
this.b=!1
this.$ti=b},
fR:function fR(a){this.a=a},
fS:function fS(a){this.a=a},
h3:function h3(a){this.a=a},
a8:function a8(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bB:function bB(a,b){this.a=a
this.$ti=b},
ar:function ar(a,b){this.a=a
this.b=b},
dO:function dO(){},
cl:function cl(a,b){this.a=a
this.$ti=b},
bb:function bb(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
P:function P(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
fw:function fw(a,b){this.a=a
this.b=b},
fA:function fA(a,b){this.a=a
this.b=b},
fz:function fz(a,b){this.a=a
this.b=b},
fy:function fy(a,b){this.a=a
this.b=b},
fx:function fx(a,b){this.a=a
this.b=b},
fD:function fD(a,b,c){this.a=a
this.b=b
this.c=c},
fE:function fE(a,b){this.a=a
this.b=b},
fF:function fF(a){this.a=a},
fC:function fC(a,b){this.a=a
this.b=b},
fB:function fB(a,b){this.a=a
this.b=b},
dN:function dN(a){this.a=a
this.b=null},
dw:function dw(){},
fa:function fa(a,b){this.a=a
this.b=b},
fb:function fb(a,b){this.a=a
this.b=b},
dU:function dU(a){this.$ti=a},
fl:function fl(){},
fm:function fm(a,b,c){this.a=a
this.b=b
this.c=c},
fn:function fn(a,b,c){this.a=a
this.b=b
this.c=c},
fY:function fY(a,b){this.a=a
this.b=b},
ko(a,b){return new A.aG(a.h("@<0>").v(b).h("aG<1,2>"))},
aH(a,b,c){return b.h("@<0>").v(c).h("ir<1,2>").a(A.ma(a,new A.aG(b.h("@<0>").v(c).h("aG<1,2>"))))},
a2(a,b){return new A.aG(a.h("@<0>").v(b).h("aG<1,2>"))},
eC(a){return new A.be(a.h("be<0>"))},
kp(a,b){return b.h("is<0>").a(A.mb(a,new A.be(b.h("be<0>"))))},
hP(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
b8(a,b,c){var s=A.ko(b,c)
s.G(0,a)
return s},
hG(a){var s,r
if(A.i4(a))return"{...}"
s=new A.bx("")
try{r={}
B.a.B($.aq,a)
s.a+="{"
r.a=!0
a.T(0,new A.eE(r,s))
s.a+="}"}finally{if(0>=$.aq.length)return A.D($.aq,-1)
$.aq.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
be:function be(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dT:function dT(a){this.a=a
this.c=this.b=null},
cq:function cq(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
z:function z(){},
O:function O(){},
eD:function eD(a){this.a=a},
eE:function eE(a,b){this.a=a
this.b=b},
aT:function aT(){},
cw:function cw(){},
lE(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.aM(r)
q=A.ik(String(s),null)
throw A.k(q)}q=A.fT(p)
return q},
fT(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dR(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.fT(a[s])
return a},
iq(a,b,c){return new A.bZ(a,b)},
lb(a){return a.dQ()},
kJ(a,b){return new A.fH(a,[],A.m6())},
kK(a,b,c){var s,r=new A.bx(""),q=A.kJ(r,b)
q.aE(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
dR:function dR(a,b){this.a=a
this.b=b
this.c=null},
dS:function dS(a){this.a=a},
cN:function cN(){},
cP:function cP(){},
bZ:function bZ(a,b){this.a=a
this.b=b},
d8:function d8(a,b){this.a=a
this.b=b},
ex:function ex(){},
ez:function ez(a){this.b=a},
ey:function ey(a){this.a=a},
fI:function fI(){},
fJ:function fJ(a,b){this.a=a
this.b=b},
fH:function fH(a,b,c){this.c=a
this.a=b
this.b=c},
hA(a){},
ka(a,b){a=A.a1(a,new Error())
if(a==null)a=A.ai(a)
a.stack=b.j(0)
throw a},
it(a,b,c,d){var s,r=c?J.kk(a,d):J.kj(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
iu(a,b,c){var s,r=A.m([],c.h("A<0>"))
for(s=J.bH(a);s.m();)B.a.B(r,c.a(s.gt()))
if(b)return r
r.$flags=1
return r},
c3(a,b){var s,r=A.m([],b.h("A<0>"))
for(s=a.gu(a);s.m();)B.a.B(r,s.gt())
return r},
dr(a,b,c){return new A.bV(a,A.ip(a,!1,b,!1,c,""))},
iC(a,b,c){var s=J.bH(b)
if(!s.m())return a
if(c.length===0){do a+=A.w(s.gt())
while(s.m())}else{a+=A.w(s.gt())
while(s.m())a=a+c+A.w(s.gt())}return a},
kw(){return A.bk(new Error())},
cQ(a){if(typeof a=="number"||A.hV(a)||a==null)return J.C(a)
if(typeof a=="string")return JSON.stringify(a)
return A.ix(a)},
kb(a,b){A.i_(a,"error",t.K)
A.i_(b,"stackTrace",t.j)
A.ka(a,b)},
cK(a){return new A.cJ(a)},
cH(a,b){return new A.aE(!1,null,b,a)},
cI(a,b,c){return new A.aE(!0,a,b,c)},
kr(a,b){return new A.cb(null,null,!0,a,b,"Value not in range")},
cc(a,b,c,d,e){return new A.cb(b,c,!0,a,d,"Invalid value")},
kt(a,b,c){if(0>a||a>c)throw A.k(A.cc(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.k(A.cc(b,a,c,"end",null))
return b}return c},
ks(a,b){if(a<0)throw A.k(A.cc(a,0,null,b,null))
return a},
im(a,b,c,d){return new A.d2(b,!0,a,d,"Index out of range")},
dH(a){return new A.cj(a)},
hM(a){return new A.dF(a)},
aV(a){return new A.b9(a)},
ah(a){return new A.cO(a)},
ik(a,b){return new A.ep(a,b)},
ki(a,b,c){var s,r
if(A.i4(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.m([],t.s)
B.a.B($.aq,a)
try{A.lB(a,s)}finally{if(0>=$.aq.length)return A.D($.aq,-1)
$.aq.pop()}r=A.iC(b,t.V.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
hB(a,b,c){var s,r
if(A.i4(a))return b+"..."+c
s=new A.bx(b)
B.a.B($.aq,a)
try{r=s
r.a=A.iC(r.a,a,", ")}finally{if(0>=$.aq.length)return A.D($.aq,-1)
$.aq.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
lB(a,b){var s,r,q,p,o,n,m,l=a.gu(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.m())return
s=A.w(l.gt())
B.a.B(b,s)
k+=s.length+2;++j}if(!l.m()){if(j<=5)return
if(0>=b.length)return A.D(b,-1)
r=b.pop()
if(0>=b.length)return A.D(b,-1)
q=b.pop()}else{p=l.gt();++j
if(!l.m()){if(j<=4){B.a.B(b,A.w(p))
return}r=A.w(p)
if(0>=b.length)return A.D(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gt();++j
for(;l.m();p=o,o=n){n=l.gt();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.D(b,-1)
k-=b.pop().length+2;--j}B.a.B(b,"...")
return}}q=A.w(p)
r=A.w(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.D(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.B(b,m)
B.a.B(b,q)
B.a.B(b,r)},
iv(a,b,c,d){var s
if(B.I===c){s=B.r.gD(a)
b=J.ay(b)
return A.hL(A.aW(A.aW($.hw(),s),b))}if(B.I===d){s=B.r.gD(a)
b=J.ay(b)
c=J.ay(c)
return A.hL(A.aW(A.aW(A.aW($.hw(),s),b),c))}s=B.r.gD(a)
b=J.ay(b)
c=J.ay(c)
d=J.ay(d)
d=A.hL(A.aW(A.aW(A.aW(A.aW($.hw(),s),b),c),d))
return d},
fs:function fs(){},
I:function I(){},
cJ:function cJ(a){this.a=a},
aK:function aK(){},
aE:function aE(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cb:function cb(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
d2:function d2(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
cj:function cj(a){this.a=a},
dF:function dF(a){this.a=a},
b9:function b9(a){this.a=a},
cO:function cO(a){this.a=a},
dm:function dm(){},
ch:function ch(){},
fv:function fv(a){this.a=a},
ep:function ep(a,b){this.a=a
this.b=b},
h:function h(){},
y:function y(a,b,c){this.a=a
this.b=b
this.$ti=c},
a5:function a5(){},
o:function o(){},
dX:function dX(){},
bx:function bx(a){this.a=a},
cR:function cR(a,b){this.a=a
this.$ti=b},
e2:function e2(){},
iG(a){var s,r,q,p,o,n=null,m=A.R(A.d(v.G.document).activeElement)
if(m==null||!A.dY(a.contains(m)))return n
s=A.t(m.tagName).toLowerCase()
if(s==="input"){r=A.t(m.value)
q=A.t(m.id).length===0?n:A.t(m.id)
p=A.t(m.name).length===0?n:A.t(m.name)
o=A.t(m.type).length===0?n:A.t(m.type)
return new A.dJ("input",r,q,p,o,A.iF(a,m),A.hS(m.selectionStart),A.hS(m.selectionEnd))}if(s==="textarea"){r=A.t(m.value)
q=A.t(m.id).length===0?n:A.t(m.id)
p=A.t(m.name).length===0?n:A.t(m.name)
return new A.dJ("textarea",r,q,p,n,A.iF(a,m),A.H(m.selectionStart),A.H(m.selectionEnd))}return n},
iF(a,b){var s,r,q,p,o,n=A.m([],t.dC),m=n.$flags|0,l=b
for(;;){s=l!==a
if(!s)break
r=A.R(l.parentNode)
if(r==null)return null
q=A.d(r.childNodes)
o=0
for(;;){if(!(o<A.H(q.length))){p=-1
break}if(A.R(q.item(o))===l){p=o
break}++o}if(p===-1)return null
m&1&&A.dZ(n,"insert",2)
n.splice(0,0,p)
l=r}if(s)return null
return n},
ec:function ec(a,b,c){var _=this
_.a=a
_.c=_.b=null
_.d=b
_.e=c
_.r=_.f=!1},
em:function em(a){this.a=a},
eg:function eg(a,b){this.a=a
this.b=b},
el:function el(a,b){this.a=a
this.b=b},
ei:function ei(a){this.a=a},
ej:function ej(a){this.a=a},
ed:function ed(a,b){this.a=a
this.b=b},
ek:function ek(a,b){this.a=a
this.b=b},
ee:function ee(){},
ef:function ef(){},
eh:function eh(a,b){this.a=a
this.b=b},
cm:function cm(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.d=c
_.f=_.e=!1},
dJ:function dJ(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
S:function S(){},
V:function V(){},
aD(a,b,c,d,e){var s,r,q,p,o,n,m,l="className",k=null,j="style",i=a.k(0,l),h=i==null?k:J.C(i),g=a.k(0,j)
i=c==null
s=i?k:c.R()
if(s==null)s=B.b
A:{if(t.G.b(g)){r=g
break A}if(typeof g=="string"){r=A.aH(["_cssText",g],t.N,t.X)
break A}r=B.b
break A}q=A.jg(d,B.b,s,e,r)
r=t.N
s=t.X
p=A.b8(a,r,s)
p.Z(0,j)
if(i)o=k
else o=c.a9!=null||c.aa!=null||c.ab!=null||c.ac!=null||c.a8!=null||c.au!=null||c.av!=null||c.aw!=null||c.az!=null||c.aA!=null
if(o===!0){c.toString
n="flint-s-"+B.r.dE(A.lQ(A.lL(c)),36)}else n=k
m=A.ml(A.m([h,b,n],t.d4))
s=A.b8(p,r,s)
if(m.length!==0)s.i(0,l,m)
if(n!=null){c.toString
s.i(0,"_flintStyleCss",A.lK(n,c))}if(q.a!==0){if(typeof g=="string"){i=i?k:c.R()
i=new A.ac(A.m([A.hr(A.jg(d,B.b,i==null?B.b:i,e,B.b)),g],t.s),t.h.a(new A.hn()),t.B).C(0,"; ")}else i=q
s.i(0,j,i)}return s},
jg(a,b,c,d,e){var s,r,q,p,o,n,m=A.a2(t.N,t.X)
for(s=[a,b,c,d,e],r=s.length,q=0;q<r;++q)for(p=s[q].gJ(),p=p.gu(p);p.m();){o=p.gt()
n=o.b
if(n!=null&&o.a!=="_cssText")m.i(0,o.a,n)}return m},
aY(a,b){var s,r,q=[]
if(a!=null)q.push(a)
B.a.G(q,b)
s=A.a0(q)
r=s.h("K<1,u>")
q=A.c3(new A.K(q,s.h("u(1)").a(A.i1()),r),r.h("aa.E"))
q.$flags=1
return q},
mu(a){var s
if(a instanceof A.u)return a
if(a instanceof A.S)return new A.b3(a)
if(t.V.b(a))return new A.b4(J.k1(a,A.i1(),t.w).c8(0,!1))
s=a==null?null:J.C(a)
return new A.aO(s==null?"":s)},
ml(a){var s=A.a0(a)
return new A.a_(new A.ac(a,s.h("N(1)").a(new A.hj()),s.h("ac<1>")),s.h("c(1)").a(new A.hk()),s.h("a_<1,c>")).C(0," ")},
hr(a){var s=A.p(a).h("G<1,2>")
return new A.a_(new A.ac(new A.G(a,s),s.h("N(h.E)").a(new A.hs()),s.h("ac<h.E>")),s.h("c(h.E)").a(new A.ht()),s.h("a_<h.E,c>")).C(0,"; ")},
lK(a,b){var s,r,q,p,o,n=A.m([],t.s)
for(s=b.gbh(),s=new A.G(s,A.p(s).h("G<1,2>")).gu(0),r="."+a;s.m();){q=s.d
p=A.hZ(q.b.R())
if(p.length===0)continue
B.a.B(n,r+q.a+" { "+p+"; }")}for(s=b.gc6(),s=new A.G(s,A.p(s).h("G<1,2>")).gu(0);s.m();){q=s.d
p=A.hZ(q.b.R())
if(p.length===0)continue
o=q.a.c
B.a.B(n,'[data-theme="'+o+'"] .'+a+", ."+a+'[data-theme="'+o+'"] { '+p+"; }")}for(s=b.gbP(),s=new A.G(s,A.p(s).h("G<1,2>")).gu(0);s.m();){q=s.d
p=A.hZ(q.b.R())
if(p.length===0)continue
B.a.B(n,"@media (min-width: "+q.a.c+"px) { ."+a+" { "+p+"; } }")}return B.a.C(n,"\n")},
lL(a){var s,r=a.gbh(),q=A.p(r).h("G<1,2>"),p=t.N
r=A.c3(A.eF(new A.G(r,q),q.h("c(h.E)").a(new A.fZ()),q.h("h.E"),p),p)
q=a.gc6()
s=A.p(q).h("G<1,2>")
B.a.G(r,A.eF(new A.G(q,s),s.h("c(h.E)").a(new A.h_()),s.h("h.E"),p))
s=a.gbP()
q=A.p(s).h("G<1,2>")
B.a.G(r,A.eF(new A.G(s,q),q.h("c(h.E)").a(new A.h0()),q.h("h.E"),p))
return B.a.C(r,"|")},
hZ(a){var s=A.p(a).h("G<1,2>")
return new A.a_(new A.ac(new A.G(a,s),s.h("N(h.E)").a(new A.h1()),s.h("ac<h.E>")),s.h("c(h.E)").a(new A.h2()),s.h("a_<h.E,c>")).C(0,"; ")},
lQ(a){var s,r,q,p
for(s=new A.bK(a),r=t.E,s=new A.aI(s,s.gp(0),r.h("aI<z.E>")),r=r.h("z.E"),q=2166136261;s.m();){p=s.d
q=((q^(p==null?r.a(p):p))>>>0)*16777619>>>0}return q},
hn:function hn(){},
hj:function hj(){},
hk:function hk(){},
hs:function hs(){},
ht:function ht(){},
fZ:function fZ(){},
h_:function h_(){},
h0:function h0(){},
h1:function h1(){},
h2:function h2(){},
u:function u(){},
aO:function aO(a){this.a=a},
b4:function b4(a){this.a=a},
ag:function ag(a,b,c){this.a=a
this.b=b
this.c=c},
b3:function b3(a){this.a=a},
ij(a){var s,r,q=a.k(0,"component")
q=q==null?null:J.C(q)
if(q==null)q=""
s=A.l7(a.k(0,"props"))
r=a.k(0,"url")
if(r!=null)J.C(r)
r=a.k(0,"version")
if(r!=null)J.C(r)
return new A.bR(q,s)},
m7(a,b,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="from",d="to",c={}
c.a=s
c.a=null
r=v.G
q=A.R(A.d(r.document).querySelector(a))
if(q==null)throw A.k(A.aV('No element found for selector "'+a+'".'))
p=A.at(q.getAttribute("data-flint-flavor"))
if(p==null){p=A.R(A.d(r.document).querySelector('meta[name="flint-flavor"]'))
p=p==null?f:A.at(p.getAttribute("content"))
o=p}else o=p
if(o==null)o=""
if(o.length!==0)B.c.I(o.toLowerCase())
n=A.lk(a0,f,f)
p=n!=null
if(p&&A.at(q.getAttribute("data-theme"))==null)q.setAttribute("data-theme",n.c)
if(p){p=$.hx()
p.b=B.D
p.c="flint.theme.mode"
p.d=q
m=p.a
l=p.d2()
if(l==null)l=p.d3()
if(l==null)l=n
m.a=m.$ti.c.a(l)
m.c4()
p.bn(m.a)}p=t.p
A.i6(A.iz(f,f,f,A.m([new A.aJ("flint-spin",A.m([new A.Z(e,A.a(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.ao("rotate("+A.i(0,!1)+")"),f,f,f,f,f,f,f,f)),new A.Z(d,A.a(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.ao("rotate("+A.i("360deg",!1)+")"),f,f,f,f,f,f,f,f))],p)),new A.aJ("flint-fade-in",A.m([new A.Z(e,B.bi),new A.Z(d,B.bB)],p)),new A.aJ("flint-slide-up",A.m([new A.Z(e,B.bA),new A.Z(d,B.a7)],p)),new A.aJ("flint-slide-down",A.m([new A.Z(e,B.bO),new A.Z(d,B.a7)],p)),new A.aJ("flint-scale-in",A.m([new A.Z(e,B.bK),new A.Z(d,B.bt)],p))],t.O),f,"flint-animations",f,f))
k=A.l2(f,f,f)
if(k!=null)A.i6(k)
A.i6(a0)
for(j=0;!1;++j)A.mp(B.dc[j])
i=A.at(q.getAttribute("data-flint-page"))
if(i==null||B.c.I(i).length===0)A.bo(A.aV("Missing data-flint-page payload on Flint app root."))
h=B.C.b3(i,f)
if(!t.P.b(h))A.bo(A.aV("Invalid Flint page payload."))
g=A.ij(h)
p=t.N
c.b=0
p=new A.h8(c,q,B.dd,b,f,f,new A.ec(q,A.a2(p,t.k),A.eC(p)))
m=new A.h7(c,a,q,p)
p.$2(g,0)
A.d(r.window).addEventListener("flint:navigate",A.fX(new A.h5(m)))
A.d(r.window).addEventListener("popstate",A.fX(new A.h6(m)))},
l2(a,b,c){return null},
lk(a,b,c){var s=a.c
s=s==null?null:s.c
return s},
l7(a){if(t.P.b(a))return a
if(t.I.b(a))return a.bb(0,new A.fQ(),t.N,t.z)
return B.al},
ld(a){var s,r=v.G,q=A.t(A.d(A.d(r.window).location).pathname),p=A.t(A.d(A.d(r.window).location).search),o=A.d(new r.XMLHttpRequest())
r=new A.P($.M,t.bJ)
s=new A.cl(r,t.cp)
o.open("GET",q+p,!0)
o.setRequestHeader("Accept","text/html")
p=t.bX
q=t.m
A.hN(o,"load",p.a(new A.fV(o,s,a)),!1,q)
A.hN(o,"error",p.a(new A.fW(s)),!1,q)
o.send()
return r},
lV(a){var s,r,q,p=A.dr("<title[^>]*>(.*?)</title>",!1,!0).dr(a)
if(p==null)return null
s=p.b
if(1>=s.length)return A.D(s,1)
r=s[1]
if(r==null)r=""
q=A.d(A.d(v.G.document).createElement("textarea"))
q.innerHTML=r
s=A.at(q.textContent)
return B.c.I(s==null?r:s)},
bR:function bR(a,b){this.a=a
this.b=b},
cU:function cU(){},
h8:function h8(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
h7:function h7(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
h5:function h5(a){this.a=a},
h6:function h6(a){this.a=a},
fQ:function fQ(){},
fV:function fV(a,b,c){this.a=a
this.b=b
this.c=c},
fW:function fW(a){this.a=a},
co:function co(a,b){this.a=a
this.b=b},
du:function du(a,b,c){this.a=a
this.b=b
this.$ti=c},
f9:function f9(a,b){this.a=a
this.b=b},
bw:function bw(a,b,c,d){var _=this
_.y=a
_.z=b
_.e=_.d=_.as=_.Q=null
_.f=!1
_.a=c
_.b=null
_.c=!1
_.$ti=d},
f8:function f8(a){this.a=a},
f7:function f7(){},
bI:function bI(){},
e6:function e6(){},
db:function db(){},
dI:function dI(){},
hy(a){return new A.f(a)},
aA(a,b,c,d){return new A.f("rgba("+a+", "+b+", "+c+", "+A.w(d)+")")},
a(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7){return new A.l(e4,d0,g3,c0,d6,d3,d5,d2,a3,b6,b,c4,c3,a5,a7,b0,a8,a9,a6,b8,b9,e5,f8,e8,o,c5,g7,e0,e2,e3,p,e9,f0,d,d7,f9,e,d1,b3,b4,b5,c9,c6,r,f4,f7,f5,f6,g2,g5,e1,s,e7,f,e6,l,h,n,m,i,k,j,d9,f2,d8,b7,g,g1,g0,c,g4,c1,b1,b2,a,a2,q,f1,a4,c2,c8,a1,f3,d4,c7,g6,a0)},
lN(a){return null},
lD(a){return null},
il(a,b){var s=A.a0(b)
return new A.cY("linear-gradient("+a+"deg, "+new A.K(b,s.h("c(1)").a(A.jl()),s.h("K<1,c>")).C(0,", ")+")")},
eq(a,b){var s=A.i(a,!1),r=A.a0(b)
return new A.cY("radial-gradient("+("circle at "+s)+", "+new A.K(b,r.h("c(1)").a(A.jl()),r.h("K<1,c>")).C(0,", ")+")")},
e4(a){var s
if(a.length===0)throw A.k(A.cI(a,"layers","Must not be empty."))
s=A.a0(a)
return new A.e3(new A.K(a,s.h("c(1)").a(A.ms()),s.h("K<1,c>")).C(0,", "))},
lj(a){A.ai(a)
if(a instanceof A.a9)return a.n()
return A.i(a,!1)},
li(a){var s
if(typeof a=="number"){B.r.cb(a,1)
s=B.r.dD(a)
return""+s+"%"}return A.i(a,!1)},
kA(a,b){return new A.b(a,b)},
a4(a,b){return new A.b("color."+a,b)},
hE(a){return new A.Z("from",a)},
hF(a){return new A.Z("to",a)},
c0(a,b){return new A.Z(a,b)},
dy(a,b){return new A.aJ(a,b)},
iz(a,b,c,d,e,f,g,h){return new A.f2(f,g,h,c,b,a,e,d)},
i7(a){var s=A.p(a).h("G<1,2>")
return new A.a_(new A.ac(new A.G(a,s),s.h("N(h.E)").a(new A.ho()),s.h("ac<h.E>")),s.h("c(h.E)").a(new A.hp()),s.h("a_<h.E,c>")).C(0,"; ")},
lM(a,b){if((b==null?null:B.c.I(J.C(b)).toLowerCase())!=="none")return""
return B.a.C(A.m([a+"::-webkit-scrollbar { width: 0; height: 0; display: none; }",a+"::-webkit-scrollbar-track { background: transparent; }",a+"::-webkit-scrollbar-thumb { background: transparent; }"],t.s),"\n")},
bs(a,b,c){return new A.r(c,null,a,b)},
bO(a){return new A.r(a,a,a,a)},
bP(a,b){return new A.r(b,a,b,a)},
iB(a){return new A.a7(""+a+"%")},
ae(a,b,c){return new A.ak(c,a,b)},
Y(a){return new A.ak(1,a,"solid")},
dA(a){return new A.ao("translate3d("+A.i(0,!1)+", "+A.i(a,!1)+", "+A.i(0,!1)+")")},
iD(a){return new A.ao("translateX("+A.i(a,!1)+")")},
dz(a){return new A.ao("rotate("+A.i(a,!1)+")")},
hJ(a){var s
if(a.length===0)throw A.k(A.cI(a,"transforms","Must not be empty."))
s=A.a0(a)
return new A.ao(new A.K(a,s.h("c(1)").a(new A.ff()),s.h("K<1,c>")).C(0," "))},
hK(a,b,c){return new A.aw(a+" "+b+"ms "+c.a)},
kz(a){var s
if(a.length===0)throw A.k(A.cI(a,"transitions","Must not be empty."))
s=A.a0(a)
return new A.aw(new A.K(a,s.h("c(1)").a(new A.fg()),s.h("K<1,c>")).C(0,", "))},
i(a,b){A.dY(b)
if(a==null)return""
if(a instanceof A.b)return a.n()
if(a instanceof A.a7)return a.a
if(a instanceof A.ak)return a.n()
if(a instanceof A.a3)return a.n()
if(typeof a=="number")return b?B.ah.j(a):A.w(a)+"px"
return J.C(a)},
lY(a){var s,r,q,p=A.a2(t.N,t.X)
for(s=new A.G(a,A.p(a).h("G<1,2>")).gu(0);s.m();){r=s.d
q=r.b
if(q!=null&&!J.W(q,""))p.i(0,r.a,q)}return p},
lI(a){var s,r=B.c.I(a),q=A.dr("[^a-zA-Z0-9_-]+",!0,!1)
r=A.cF(r,q,"-")
q=A.dr("^-+|-+$",!0,!1)
s=A.cF(r,q,"")
return s.length===0?"style":s},
f:function f(a){this.a=a},
l:function l(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h
_.x=i
_.y=j
_.z=k
_.Q=l
_.as=m
_.at=n
_.ax=o
_.ay=p
_.ch=q
_.CW=r
_.cx=s
_.cy=a0
_.db=a1
_.dx=a2
_.dy=a3
_.fr=a4
_.fx=a5
_.fy=a6
_.go=a7
_.id=a8
_.k1=a9
_.k2=b0
_.k3=b1
_.k4=b2
_.ok=b3
_.p1=b4
_.p2=b5
_.p3=b6
_.p4=b7
_.R8=b8
_.RG=b9
_.rx=c0
_.ry=c1
_.to=c2
_.x1=c3
_.x2=c4
_.xr=c5
_.y1=c6
_.y2=c7
_.bQ=c8
_.bR=c9
_.bS=d0
_.bT=d1
_.al=d2
_.bU=d3
_.am=d4
_.an=d5
_.dg=d6
_.ao=d7
_.b7=d8
_.dh=d9
_.b8=e0
_.di=e1
_.bV=e2
_.b9=e3
_.ap=e4
_.aq=e5
_.dj=e6
_.bW=e7
_.bX=e8
_.ar=e9
_.bY=f0
_.bZ=f1
_.a8=f2
_.au=f3
_.av=f4
_.aw=f5
_.dk=f6
_.dl=f7
_.dm=f8
_.dn=f9
_.dq=g0
_.az=g1
_.aA=g2
_.a9=g3
_.aa=g4
_.ab=g5
_.ac=g6
_.aB=g7},
cY:function cY(a){this.a=a},
e3:function e3(a){this.a=a},
cZ:function cZ(a){this.a=a},
a9:function a9(a,b){this.a=a
this.b=b},
az:function az(a,b,c){this.c=a
this.a=b
this.b=c},
dD:function dD(a){this.a=a},
al:function al(a,b,c){this.c=a
this.a=b
this.b=c},
b:function b(a,b){this.a=a
this.b=b},
cV:function cV(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=d},
eo:function eo(a,b,c){this.a=a
this.b=b
this.c=c},
Z:function Z(a,b){this.a=a
this.b=b},
aJ:function aJ(a,b){this.a=a
this.b=b},
fd:function fd(){},
fe:function fe(){},
f2:function f2(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.e=d
_.f=e
_.r=f
_.w=g
_.y=h},
f3:function f3(){},
ho:function ho(){},
hp:function hp(){},
r:function r(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ea:function ea(a){this.a=a},
a7:function a7(a){this.a=a},
ak:function ak(a,b,c){this.a=a
this.b=b
this.c=c},
a3:function a3(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=d},
ao:function ao(a){this.a=a},
ff:function ff(){},
fc:function fc(a){this.a=a},
cW:function cW(a){this.a=a},
e5:function e5(){},
f4:function f4(){},
e9:function e9(a){this.a=a},
f0:function f0(){},
fh:function fh(){},
eb:function eb(){},
fi:function fi(a){this.a=a},
aw:function aw(a){this.a=a},
fg:function fg(){},
hI:function hI(a){this.a=a},
b1:function b1(a,b,c){this.c=a
this.a=b
this.b=c},
cT:function cT(a,b,c){this.c=a
this.a=b
this.b=c},
e0:function e0(a,b){this.a=a
this.b=b},
c_:function c_(a,b,c){this.c=a
this.a=b
this.b=c},
ca:function ca(a,b,c){this.c=a
this.a=b
this.b=c},
b0(a,b,c,d,e,f,g){var s=A.b8(e,t.N,t.X),r=e.k(0,"type")
s.i(0,"type",r==null?"button":r)
s.i(0,"onClick",d)
s=A.aD(s,null,A.m2(!1,!1,B.bf,f,g).Y(c),B.b,B.b)
r=A.m([],t.Y)
B.a.G(r,A.aY(a==null?null:a,b))
return new A.bq("button",s,r)},
bq:function bq(a,b,c){this.a=a
this.b=b
this.c=c},
f6:function f6(a,b,c){this.a=a
this.b=b
this.c=c},
aQ(a,b,c){var s,r,q="currentColor",p=t.N,o=t.X,n=A.b8(B.b,p,o)
n.i(0,"xmlns","http://www.w3.org/2000/svg")
n.i(0,"viewBox","0 0 24 24")
n.i(0,"fill","none")
n.i(0,"stroke",q)
n.i(0,"stroke-width",2)
n.i(0,"stroke-linecap","round")
n.i(0,"stroke-linejoin","round")
n.i(0,"focusable","false")
n.i(0,"aria-hidden","true")
s=A.j_(c)
r=A.j_(c)
p=A.aD(n,null,null,A.aH(["display","inline-block","width",s,"height",r,"color",b==null?q:b,"vertical-align","middle","flex-shrink",0],p,o),B.b)
o=A.m([],t.Y)
n=a.c
s=A.a0(n)
B.a.G(o,new A.K(n,s.h("u(1)").a(new A.eu()),s.h("K<1,u>")))
return new A.d0("svg",p,o)},
j_(a){return""+a+"px"},
aF:function aF(a,b){this.a=a
this.c=b},
T:function T(a){this.b=a},
d0:function d0(a,b,c){this.a=a
this.b=b
this.c=c},
eu:function eu(){},
q(a,b){return new A.bN("div",A.aD(B.b,null,b,B.b,B.b),A.aY(null,a))},
bN:function bN(a,b,c){this.a=a
this.b=b
this.c=c},
d1:function d1(a,b,c){this.a=a
this.b=b
this.c=c},
aB(a,b,c,d,e){var s=A.b8(B.b,t.N,t.X)
s.i(0,"href",d)
if(e!=null)s.i(0,"target",e)
return new A.da("a",A.aD(s,null,c,B.b,B.b),A.aY(a,b))},
da:function da(a,b,c){this.a=a
this.b=b
this.c=c},
an(a,b){var s=null,r=b.x
if(r===B.i)r=B.f
else if(r==null)r=B.f
return new A.ds("div",A.aD(B.b,s,A.a(s,b.z,s,s,b.p4,b.am,s,b.ao,s,s,s,s,s,s,b.fx,s,s,b.x2,b.al,s,s,s,r,s,s,s,B.cc,s,s,b.ay,s,s,s,b.rx,b.ry,b.y,s,s,s,b.d,s,s,b.as,s,b.fy,s,b.ab,s,s,b.b,s,s,b.f,b.aa,b.r,b.e,s,b.aq,s,b.id,s,s,s,b.a,b.dx,b.an,s,b.fr,s,s,s,b.ap,b.a9,b.xr,s,s,s,b.dy,b.p3,b.ar,s,s,b.c,s,s,b.ac,b.go),B.dy,B.b),A.aY(s,a))},
ds:function ds(a,b,c){this.a=a
this.b=b
this.c=c},
m2(a,b,c,d,e){var s=null,r=$.jW().Y(A.m3(c)).Y(A.m4(e,d)),q=A.a(A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.ao("scale(0.98)"),s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"none",s,s,s,s,s,s,s,s,s,s,s,s,new A.a3(0,0,3,A.jm(d)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"none",s,s,s,s,s,s,s,s,s,s,s,s,new A.a3(0,0,3,A.jm(d)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return r.Y(q)},
m3(a){var s
switch(a.a){case 0:s=B.bG
break
case 1:s=B.bz
break
case 2:s=B.bN
break
case 3:s=B.bM
break
default:s=null}return s},
m4(a,b){var s,r=null
switch(a.a){case 0:s=A.a(r,r,r,r,r,A.jo(b),r,A.Y(A.jo(b)),r,r,r,r,r,r,r,r,r,A.mx(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 1:s=A.a(r,r,r,r,r,A.jn(b),r,A.Y(A.jn(b)),r,r,r,r,r,r,r,r,r,A.i8(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 2:s=A.a(r,r,r,r,r,B.k,r,A.Y(A.mw(b)),r,r,r,r,r,r,r,r,r,A.i8(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 3:s=A.a(r,r,r,r,r,B.k,r,B.aq,r,r,r,r,r,r,r,r,r,A.i8(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
default:s=r}return s},
jo(a){var s
switch(a.a){case 0:s=new A.b("color.neutralSolid","#111827").n()
break
case 1:s=new A.b("color.primarySolid","#155eef").n()
break
case 2:s=new A.b("color.successSolid","#079455").n()
break
case 3:s=new A.b("color.warningSolid","#dc6803").n()
break
case 4:s=new A.b("color.dangerSolid","#d92d20").n()
break
case 5:s=new A.b("color.infoSolid","#1570ef").n()
break
default:s=null}return s},
jn(a){var s
switch(a.a){case 0:s=new A.b("color.neutralSoft","#f3f4f6").n()
break
case 1:s=new A.b("color.primarySoft","#eff4ff").n()
break
case 2:s=new A.b("color.successSoft","#ecfdf3").n()
break
case 3:s=new A.b("color.warningSoft","#fffaeb").n()
break
case 4:s=new A.b("color.dangerSoft","#fef3f2").n()
break
case 5:s=new A.b("color.infoSoft","#eff8ff").n()
break
default:s=null}return s},
mw(a){var s
switch(a.a){case 0:s=new A.b("color.neutralBorder","#d1d5db").n()
break
case 1:s=new A.b("color.primaryBorder","#b2ccff").n()
break
case 2:s=new A.b("color.successBorder","#abefc6").n()
break
case 3:s=new A.b("color.warningBorder","#fedf89").n()
break
case 4:s=new A.b("color.dangerBorder","#fecdca").n()
break
case 5:s=new A.b("color.infoBorder","#b2ddff").n()
break
default:s=null}return s},
i8(a){var s
switch(a.a){case 0:s=new A.b("color.neutralText","#374151").n()
break
case 1:s=new A.b("color.primaryText","#1849a9").n()
break
case 2:s=new A.b("color.successText","#067647").n()
break
case 3:s=new A.b("color.warningText","#b54708").n()
break
case 4:s=new A.b("color.dangerText","#b42318").n()
break
case 5:s=new A.b("color.infoText","#175cd3").n()
break
default:s=null}return s},
mx(a){var s
switch(a.a){case 3:s=new A.b("color.warningOnSolid","#111827").n()
break
default:s=new A.b("color.onSolid","#ffffff").n()
break}return s},
jm(a){var s
switch(a.a){case 0:s=new A.b("color.neutralFocus","#9ca3af").n()
break
case 1:s=new A.b("color.primaryFocus","#155eef").n()
break
case 2:s=new A.b("color.successFocus","#079455").n()
break
case 3:s=new A.b("color.warningFocus","#dc6803").n()
break
case 4:s=new A.b("color.dangerFocus","#d92d20").n()
break
case 5:s=new A.b("color.infoFocus","#1570ef").n()
break
default:s=null}return s},
dE:function dE(a,b){this.a=a
this.b=b},
e7:function e7(a,b){this.a=a
this.b=b},
bJ:function bJ(a,b){this.a=a
this.b=b},
lU(a){var s
switch(a){case"light":s=B.B
break
case"dark":s=B.q
break
default:s=null
break}return s},
en:function en(a){var _=this
_.a=a
_.d=_.c=_.b=null},
cG:function cG(a,b,c){var _=this
_.y=a
_.z=b
_.e=_.d=null
_.f=!1
_.a=c
_.b=null
_.c=!1},
d_:function d_(a,b,c,d){var _=this
_.y=a
_.z=b
_.Q=c
_.e=_.d=null
_.f=!1
_.a=d
_.b=null
_.c=!1},
es:function es(a){this.a=a},
et:function et(a,b,c){this.a=a
this.b=b
this.c=c},
er:function er(a,b,c){this.a=a
this.b=b
this.c=c},
bz:function bz(a,b){var _=this
_.y=a
_.e=_.d=null
_.f=!1
_.a=b
_.b=null
_.c=!1},
cS:function cS(a,b){var _=this
_.d=a
_.a=b
_.b=null
_.c=!1},
cX:function cX(a){var _=this
_.e=_.d=null
_.f=!1
_.a=a
_.b=null
_.c=!1},
dl:function dl(a,b){var _=this
_.d=a
_.r=_.f=_.e=!1
_.a=b
_.b=null
_.c=!1},
eR:function eR(a){this.a=a},
eQ:function eQ(a){this.a=a},
eL:function eL(a){this.a=a},
eK:function eK(a){this.a=a},
eT:function eT(a){this.a=a},
eS:function eS(a){this.a=a},
eZ:function eZ(a){this.a=a},
eY:function eY(){},
eW:function eW(a){this.a=a},
eV:function eV(a){this.a=a},
eX:function eX(a){this.a=a},
eU:function eU(a){this.a=a},
eO:function eO(a){this.a=a},
eN:function eN(a){this.a=a},
eP:function eP(a){this.a=a},
eM:function eM(a){this.a=a},
eI:function eI(a){this.a=a},
eH:function eH(a){this.a=a},
eJ:function eJ(a){this.a=a},
eG:function eG(a){this.a=a},
cg:function cg(a,b,c){var _=this
_.y=a
_.z=b
_.e=_.d=null
_.f=!1
_.a=c
_.b=null
_.c=!1},
hN(a,b,c,d,e){var s=A.lZ(new A.fu(c),t.m)
s=s==null?null:A.fX(s)
if(s!=null)a.addEventListener(b,s,!1)
return new A.cn(a,b,s,!1,e.h("cn<0>"))},
lZ(a,b){var s=$.M
if(s===B.p)return a
return s.d7(a,b)},
hz:function hz(a,b){this.a=a
this.$ti=b},
ft:function ft(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
cn:function cn(a,b,c,d,e){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
fu:function fu(a){this.a=a},
mn(){A.m7("#app",A.aH(["WhatsNew",new A.hl()],t.N,t.ex),$.jX())},
hl:function hl(){},
jp(a){return v.mangledGlobalNames[a]},
mt(a){throw A.a1(new A.d9("Field '"+a+"' has been assigned during initialization."),new Error())},
fX(a){var s
if(typeof a=="function")throw A.k(A.cH("Attempting to rewrap a JS function.",null))
s=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.la,a)
s[$.i9()]=a
return s},
la(a,b,c){t.Z.a(a)
if(A.H(c)>=1)return a.$1(b)
return a.$0()},
he(a,b,c){var s=A.a0(b),r=s.h("K<1,u>")
s=A.c3(new A.K(b,s.h("u(1)").a(A.i1()),r),r.h("aa.E"))
s.$flags=1
return new A.ag(a,c,s)},
i6(a){var s,r,q,p,o=a.a
if($.j5.F(0,o))return
s=a.gaj()
if(B.c.I(s).length===0)return
r=v.G
q=A.R(A.d(r.document).querySelector("head"))
if(q==null)return
p=A.d(A.d(r.document).createElement("style"))
p.setAttribute("data-flint-root-design",o)
p.textContent=s
A.d(q.appendChild(p))
$.j5.B(0,o)},
mp(a){var s,r,q
if($.j6.F(0,a.gc3()))return
s=v.G
r=A.R(A.d(s.document).querySelector("head"))
if(r==null)return
q=A.d(A.d(s.document).createElement("style"))
q.setAttribute("data-flint-stylesheet",a.gc3())
q.textContent=a.gaj()
A.d(r.appendChild(q))
$.j6.B(0,a.gc3())},
dC(a,b){return A.fU("p",a,null,B.b,B.b,b)},
L(a,b){return A.fU("span",a,null,B.b,B.b,b)},
fU(a,b,c,d,e,f){return new A.ag(a,A.aD(d,c,f,B.b,e),A.aY(b,B.e))},
jc(a){var s=null,r=A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,a,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"contain",s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,a,s,s,s,s),q=A.b8(B.b,t.N,t.X)
q.i(0,"src","/logo-icon.png")
q.i(0,"alt","Flint Dart logo")
q.i(0,"width",A.i(a,!1))
q.i(0,"height",A.i(a,!1))
q.i(0,"loading","lazy")
q.i(0,"decoding","async")
return new A.d1("img",A.aD(q,s,r,B.du,B.b),B.ai)}},B={}
var w=[A,J,B]
var $={}
A.hC.prototype={}
J.d3.prototype={
E(a,b){return a===b},
gD(a){return A.dp(a)},
j(a){return"Instance of '"+A.dq(a)+"'"},
gH(a){return A.bj(A.hU(this))}}
J.d5.prototype={
j(a){return String(a)},
gD(a){return a?519018:218159},
gH(a){return A.bj(t.y)},
$iF:1,
$iN:1}
J.bT.prototype={
E(a,b){return null==b},
j(a){return"null"},
gD(a){return 0},
$iF:1}
J.bX.prototype={$iJ:1}
J.aS.prototype={
gD(a){return 0},
j(a){return String(a)}}
J.dn.prototype={}
J.ba.prototype={}
J.aR.prototype={
j(a){var s=a[$.jr()]
if(s==null)s=a[$.i9()]
if(s==null)return this.cg(a)
return"JavaScript function for "+J.C(s)},
$iaP:1}
J.bW.prototype={
gD(a){return 0},
j(a){return String(a)}}
J.bY.prototype={
gD(a){return 0},
j(a){return String(a)}}
J.A.prototype={
B(a,b){A.a0(a).c.a(b)
a.$flags&1&&A.dZ(a,29)
a.push(b)},
G(a,b){var s
A.a0(a).h("h<1>").a(b)
a.$flags&1&&A.dZ(a,"addAll",2)
if(Array.isArray(b)){this.ck(a,b)
return}for(s=J.bH(b);s.m();)a.push(s.gt())},
ck(a,b){var s,r
t.b.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.k(A.ah(a))
for(r=0;r<s;++r)a.push(b[r])},
d9(a){a.$flags&1&&A.dZ(a,"clear","clear")
a.length=0},
X(a,b,c){var s=A.a0(a)
return new A.K(a,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("K<1,2>"))},
C(a,b){var s,r=A.it(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.i(r,s,A.w(a[s]))
return r.join(b)},
O(a,b){if(!(b>=0&&b<a.length))return A.D(a,b)
return a[b]},
gc_(a){if(a.length>0)return a[0]
throw A.k(A.kh())},
ai(a,b){var s,r
A.a0(a).h("N(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.k(A.ah(a))}return!1},
df(a,b){var s,r
A.a0(a).h("N(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.k(A.ah(a))}return!0},
F(a,b){var s
for(s=0;s<a.length;++s)if(J.W(a[s],b))return!0
return!1},
gc2(a){return a.length!==0},
j(a){return A.hB(a,"[","]")},
gu(a){return new J.b_(a,a.length,A.a0(a).h("b_<1>"))},
gD(a){return A.dp(a)},
gp(a){return a.length},
k(a,b){if(!(b>=0&&b<a.length))throw A.k(A.h9(a,b))
return a[b]},
i(a,b,c){A.a0(a).c.a(c)
a.$flags&2&&A.dZ(a)
if(!(b>=0&&b<a.length))throw A.k(A.h9(a,b))
a[b]=c},
$in:1,
$ih:1,
$ix:1}
J.d4.prototype={
dG(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.dq(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.ev.prototype={}
J.b_.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.hu(q)
throw A.k(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iU:1}
J.bU.prototype={
dD(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.k(A.dH(""+a+".toInt()"))},
dE(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.k(A.cc(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.D(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.bo(A.dH("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.D(p,1)
s=p[1]
if(3>=r)return A.D(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.c.cc("0",o)},
j(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gD(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
cb(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
bJ(a,b){var s
if(a>0)s=this.d0(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
d0(a,b){return b>31?0:a>>>b},
gH(a){return A.bj(t.o)},
$iE:1,
$ibn:1}
J.bS.prototype={
gH(a){return A.bj(t.S)},
$iF:1,
$ie:1}
J.d6.prototype={
gH(a){return A.bj(t.i)},
$iF:1}
J.b5.prototype={
bO(a,b){return new A.dV(b,a,0)},
K(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
a_(a,b,c){return a.substring(b,A.kt(b,c,a.length))},
bi(a,b){return this.a_(a,b,null)},
I(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.D(p,0)
if(p.charCodeAt(0)===133){s=J.km(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.D(p,r)
q=p.charCodeAt(r)===133?J.kn(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
cc(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.k(B.aK)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
j(a){return a},
gD(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gH(a){return A.bj(t.N)},
gp(a){return a.length},
$iF:1,
$if1:1,
$ic:1}
A.d9.prototype={
j(a){return"LateInitializationError: "+this.a}}
A.bK.prototype={
gp(a){return this.a.length},
k(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.D(s,b)
return s.charCodeAt(b)}}
A.f5.prototype={}
A.n.prototype={}
A.aa.prototype={
gu(a){var s=this
return new A.aI(s,s.gp(s),A.p(s).h("aI<aa.E>"))},
gW(a){return this.gp(this)===0},
C(a,b){var s,r,q,p=this,o=p.gp(p)
if(b.length!==0){if(o===0)return""
s=A.w(p.O(0,0))
if(o!==p.gp(p))throw A.k(A.ah(p))
for(r=s,q=1;q<o;++q){r=r+b+A.w(p.O(0,q))
if(o!==p.gp(p))throw A.k(A.ah(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.w(p.O(0,q))
if(o!==p.gp(p))throw A.k(A.ah(p))}return r.charCodeAt(0)==0?r:r}},
bd(a,b){return this.bj(0,A.p(this).h("N(aa.E)").a(b))},
X(a,b,c){var s=A.p(this)
return new A.K(this,s.v(c).h("1(aa.E)").a(b),s.h("@<aa.E>").v(c).h("K<1,2>"))},
c8(a,b){var s=A.p(this).h("aa.E")
if(b)s=A.c3(this,s)
else{s=A.c3(this,s)
s.$flags=1
s=s}return s}}
A.aI.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s,r=this,q=r.a,p=J.hb(q),o=p.gp(q)
if(r.b!==o)throw A.k(A.ah(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.O(q,s);++r.c
return!0},
$iU:1}
A.a_.prototype={
gu(a){return new A.c4(J.bH(this.a),this.b,A.p(this).h("c4<1,2>"))},
gp(a){return J.e_(this.a)}}
A.b2.prototype={$in:1}
A.c4.prototype={
m(){var s=this,r=s.b
if(r.m()){s.a=s.c.$1(r.gt())
return!0}s.a=null
return!1},
gt(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iU:1}
A.K.prototype={
gp(a){return J.e_(this.a)},
O(a,b){return this.b.$1(J.k_(this.a,b))}}
A.ac.prototype={
gu(a){return new A.ck(J.bH(this.a),this.b,this.$ti.h("ck<1>"))},
X(a,b,c){var s=this.$ti
return new A.a_(this,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("a_<1,2>"))}}
A.ck.prototype={
m(){var s,r
for(s=this.a,r=this.b;s.m();)if(r.$1(s.gt()))return!0
return!1},
gt(){return this.a.gt()},
$iU:1}
A.af.prototype={}
A.ci.prototype={}
A.by.prototype={}
A.j.prototype={$r:"+(1,2)",$s:1}
A.Q.prototype={$r:"+body,title(1,2)",$s:2}
A.B.prototype={$r:"+(1,2,3)",$s:3}
A.bL.prototype={
gW(a){return this.gp(this)===0},
j(a){return A.hG(this)},
i(a,b,c){var s=A.p(this)
s.c.a(b)
s.y[1].a(c)
A.ii()},
Z(a,b){A.ii()},
gJ(){return new A.bB(this.de(),A.p(this).h("bB<y<1,2>>"))},
de(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gJ(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gM(),o=o.gu(o),n=A.p(s),m=n.y[1],n=n.h("y<1,2>")
case 2:if(!o.m()){r=3
break}l=o.gt()
k=s.k(0,l)
r=4
return a.b=new A.y(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
bb(a,b,c,d){var s=A.a2(c,d)
this.T(0,new A.e8(this,A.p(this).v(c).v(d).h("y<1,2>(3,4)").a(b),s))
return s},
$iab:1}
A.e8.prototype={
$2(a,b){var s=A.p(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.i(0,r.a,r.b)},
$S(){return A.p(this.a).h("~(1,2)")}}
A.v.prototype={
gp(a){return this.b.length},
gbu(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
A(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
k(a,b){if(!this.A(b))return null
return this.b[this.a[b]]},
T(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gbu()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gM(){return new A.cp(this.gbu(),this.$ti.h("cp<1>"))}}
A.cp.prototype={
gp(a){return this.a.length},
gu(a){var s=this.a
return new A.bd(s,s.length,this.$ti.h("bd<1>"))}}
A.bd.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iU:1}
A.bM.prototype={}
A.br.prototype={
gp(a){return this.b},
gu(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.bd(s,s.length,r.$ti.h("bd<1>"))},
F(a,b){if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.ce.prototype={}
A.fj.prototype={
P(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
if(p==null)return null
s=Object.create(null)
r=q.b
if(r!==-1)s.arguments=p[r+1]
r=q.c
if(r!==-1)s.argumentsExpr=p[r+1]
r=q.d
if(r!==-1)s.expr=p[r+1]
r=q.e
if(r!==-1)s.method=p[r+1]
r=q.f
if(r!==-1)s.receiver=p[r+1]
return s}}
A.c9.prototype={
j(a){return"Null check operator used on a null value"}}
A.d7.prototype={
j(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.dG.prototype={
j(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.f_.prototype={
j(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.bQ.prototype={}
A.cx.prototype={
j(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iaU:1}
A.aN.prototype={
j(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.jq(r==null?"unknown":r)+"'"},
$iaP:1,
gdJ(){return this},
$C:"$1",
$R:1,
$D:null}
A.cL.prototype={$C:"$0",$R:0}
A.cM.prototype={$C:"$2",$R:2}
A.dB.prototype={}
A.dv.prototype={
j(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.jq(s)+"'"}}
A.bp.prototype={
E(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bp))return!1
return this.$_target===b.$_target&&this.a===b.a},
gD(a){return(A.jh(this.a)^A.dp(this.$_target))>>>0},
j(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.dq(this.a)+"'")}}
A.dt.prototype={
j(a){return"RuntimeError: "+this.a}}
A.aG.prototype={
gp(a){return this.a},
gW(a){return this.a===0},
gM(){return new A.b6(this,A.p(this).h("b6<1>"))},
gJ(){return new A.G(this,A.p(this).h("G<1,2>"))},
A(a){var s=this.b
if(s==null)return!1
return s[a]!=null},
G(a,b){A.p(this).h("ab<1,2>").a(b).T(0,new A.ew(this))},
k(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.du(b)},
du(a){var s,r,q=this.d
if(q==null)return null
s=this.cH(q,a)
r=this.c1(s,a)
if(r<0)return null
return s[r].b},
i(a,b,c){var s,r,q=this,p=A.p(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.bk(s==null?q.b=q.aS():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.bk(r==null?q.c=q.aS():r,b,c)}else q.dv(b,c)},
dv(a,b){var s,r,q,p,o=this,n=A.p(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.aS()
r=o.c0(a)
q=s[r]
if(q==null)s[r]=[o.aF(a,b)]
else{p=o.c1(q,a)
if(p>=0)q[p].b=b
else q.push(o.aF(a,b))}},
Z(a,b){var s=this.cU(this.b,b)
return s},
T(a,b){var s,r,q=this
A.p(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.k(A.ah(q))
s=s.c}},
bk(a,b,c){var s,r=A.p(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.aF(b,c)
else s.b=c},
cU(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.d5(s)
delete a[b]
return s.b},
bl(){this.r=this.r+1&1073741823},
aF(a,b){var s=this,r=A.p(s),q=new A.eA(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.bl()
return q},
d5(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.bl()},
c0(a){return J.ay(a)&1073741823},
cH(a,b){return a[this.c0(b)]},
c1(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.W(a[r].a,b))return r
return-1},
j(a){return A.hG(this)},
aS(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$iir:1}
A.ew.prototype={
$2(a,b){var s=this.a,r=A.p(s)
s.i(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.p(this.a).h("~(1,2)")}}
A.eA.prototype={}
A.b6.prototype={
gp(a){return this.a.a},
gW(a){return this.a.a===0},
gu(a){var s=this.a
return new A.c2(s,s.r,s.e,this.$ti.h("c2<1>"))},
F(a,b){return this.a.A(b)}}
A.c2.prototype={
gt(){return this.d},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.ah(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iU:1}
A.eB.prototype={
gp(a){return this.a.a},
gu(a){var s=this.a
return new A.b7(s,s.r,s.e,this.$ti.h("b7<1>"))}}
A.b7.prototype={
gt(){return this.d},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.ah(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iU:1}
A.G.prototype={
gp(a){return this.a.a},
gu(a){var s=this.a
return new A.c1(s,s.r,s.e,this.$ti.h("c1<1,2>"))}}
A.c1.prototype={
gt(){var s=this.d
s.toString
return s},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.ah(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.y(s.a,s.b,r.$ti.h("y<1,2>"))
r.c=s.c
return!0}},
$iU:1}
A.hf.prototype={
$1(a){return this.a(a)},
$S:14}
A.hg.prototype={
$2(a,b){return this.a(a,b)},
$S:19}
A.hh.prototype={
$1(a){return this.a(A.t(a))},
$S:35}
A.aC.prototype={
j(a){return this.bM(!1)},
bM(a){var s,r,q,p,o,n=this.cE(),m=this.aP(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.D(m,q)
o=m[q]
l=a?l+A.ix(o):l+A.w(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
cE(){var s,r=this.$s
while($.fK.length<=r)B.a.B($.fK,null)
s=$.fK[r]
if(s==null){s=this.cv()
B.a.i($.fK,r,s)}return s},
cv(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.m(new Array(l),t.f)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.i(k,q,r[s])}}k=A.iu(k,!1,t.K)
k.$flags=3
return k}}
A.bg.prototype={
aP(){return[this.a,this.b]},
E(a,b){if(b==null)return!1
return b instanceof A.bg&&this.$s===b.$s&&J.W(this.a,b.a)&&J.W(this.b,b.b)},
gD(a){return A.iv(this.$s,this.a,this.b,B.I)}}
A.bA.prototype={
aP(){return[this.a,this.b,this.c]},
E(a,b){var s=this
if(b==null)return!1
return b instanceof A.bA&&s.$s===b.$s&&J.W(s.a,b.a)&&J.W(s.b,b.b)&&J.W(s.c,b.c)},
gD(a){var s=this
return A.iv(s.$s,s.a,s.b,s.c)}}
A.bV.prototype={
j(a){return"RegExp/"+this.a+"/"+this.b.flags},
gby(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.ip(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
dr(a){var s=this.b.exec(a)
if(s==null)return null
return new A.cr(s)},
bO(a,b){return new A.dK(this,b,0)},
cD(a,b){var s,r=this.gby()
if(r==null)r=A.ai(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.cr(s)},
$if1:1,
$iku:1}
A.cr.prototype={
gbg(){return this.b.index},
gb5(){var s=this.b
return s.index+s[0].length},
$ibt:1,
$icd:1}
A.dK.prototype={
gu(a){return new A.dL(this.a,this.b,this.c)}}
A.dL.prototype={
gt(){var s=this.d
return s==null?t.cz.a(s):s},
m(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.cD(l,s)
if(p!=null){m.d=p
o=p.gb5()
if(p.b.index===o){s=!1
if(q.b.unicode){q=m.c
n=q+1
if(n<r){if(!(q>=0&&q<r))return A.D(l,q)
q=l.charCodeAt(q)
if(q>=55296&&q<=56319){if(!(n>=0))return A.D(l,n)
s=l.charCodeAt(n)
s=s>=56320&&s<=57343}}}o=(s?o+1:o)+1}m.c=o
return!0}}m.b=m.d=null
return!1},
$iU:1}
A.dx.prototype={
gb5(){return this.a+this.c.length},
$ibt:1,
gbg(){return this.a}}
A.dV.prototype={
gu(a){return new A.dW(this.a,this.b,this.c)}}
A.dW.prototype={
m(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.dx(s,o)
q.c=r===q.c?r+1:r
return!0},
gt(){var s=this.d
s.toString
return s},
$iU:1}
A.bu.prototype={
gH(a){return B.h5},
$iF:1}
A.c7.prototype={}
A.dc.prototype={
gH(a){return B.h6},
$iF:1}
A.bv.prototype={
gp(a){return a.length},
$iam:1}
A.c5.prototype={
k(a,b){A.bh(b,a,a.length)
return a[b]},
$in:1,
$ih:1,
$ix:1}
A.c6.prototype={$in:1,$ih:1,$ix:1}
A.dd.prototype={
gH(a){return B.h7},
$iF:1}
A.de.prototype={
gH(a){return B.h8},
$iF:1}
A.df.prototype={
gH(a){return B.h9},
k(a,b){A.bh(b,a,a.length)
return a[b]},
$iF:1}
A.dg.prototype={
gH(a){return B.ha},
k(a,b){A.bh(b,a,a.length)
return a[b]},
$iF:1}
A.dh.prototype={
gH(a){return B.hb},
k(a,b){A.bh(b,a,a.length)
return a[b]},
$iF:1}
A.di.prototype={
gH(a){return B.hd},
k(a,b){A.bh(b,a,a.length)
return a[b]},
$iF:1}
A.dj.prototype={
gH(a){return B.he},
k(a,b){A.bh(b,a,a.length)
return a[b]},
$iF:1}
A.c8.prototype={
gH(a){return B.hf},
gp(a){return a.length},
k(a,b){A.bh(b,a,a.length)
return a[b]},
$iF:1}
A.dk.prototype={
gH(a){return B.hg},
gp(a){return a.length},
k(a,b){A.bh(b,a,a.length)
return a[b]},
$iF:1}
A.cs.prototype={}
A.ct.prototype={}
A.cu.prototype={}
A.cv.prototype={}
A.av.prototype={
h(a){return A.cC(v.typeUniverse,this,a)},
v(a){return A.iR(v.typeUniverse,this,a)}}
A.dQ.prototype={}
A.fN.prototype={
j(a){return A.ap(this.a,null)}}
A.dP.prototype={
j(a){return this.a}}
A.cy.prototype={$iaK:1}
A.fp.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:9}
A.fo.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:26}
A.fq.prototype={
$0(){this.a.$0()},
$S:10}
A.fr.prototype={
$0(){this.a.$0()},
$S:10}
A.fL.prototype={
ci(a,b){if(self.setTimeout!=null)self.setTimeout(A.h4(new A.fM(this,b),0),a)
else throw A.k(A.dH("`setTimeout()` not found."))}}
A.fM.prototype={
$0(){this.b.$0()},
$S:0}
A.dM.prototype={
b_(a){var s,r=this,q=r.$ti
q.h("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.bp(a)
else{s=r.a
if(q.h("au<1>").b(a))s.bs(a)
else s.bt(a)}},
b1(a,b){var s
if(b==null)b=A.e1(a)
s=this.a
if(this.b)s.aK(new A.ar(a,b))
else s.aH(new A.ar(a,b))}}
A.fR.prototype={
$1(a){return this.a.$2(0,a)},
$S:2}
A.fS.prototype={
$2(a,b){this.a.$2(1,new A.bQ(a,t.j.a(b)))},
$S:17}
A.h3.prototype={
$2(a,b){this.a(A.H(a),b)},
$S:16}
A.a8.prototype={
gt(){var s=this.b
return s==null?this.$ti.c.a(s):s},
cW(a,b){var s,r,q
a=A.H(a)
b=b
s=this.a
for(;;)try{r=s(this,a,b)
return r}catch(q){b=q
a=1}},
m(){var s,r,q,p,o=this,n=null,m=0
for(;;){s=o.d
if(s!=null)try{if(s.m()){o.b=s.gt()
return!0}else o.d=null}catch(r){n=r
m=1
o.d=null}q=o.cW(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.iL
return!1}if(0>=p.length)return A.D(p,-1)
o.a=p.pop()
m=0
n=null
continue}if(2===q){m=0
n=null
continue}if(3===q){n=o.c
o.c=null
p=o.e
if(p==null||p.length===0){o.b=null
o.a=A.iL
throw n
return!1}if(0>=p.length)return A.D(p,-1)
o.a=p.pop()
m=1
continue}throw A.k(A.aV("sync*"))}return!1},
dL(a){var s,r,q=this
if(a instanceof A.bB){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.B(r,q.a)
q.a=s
return 2}else{q.d=J.bH(a)
return 2}},
$iU:1}
A.bB.prototype={
gu(a){return new A.a8(this.a(),this.$ti.h("a8<1>"))}}
A.ar.prototype={
j(a){return A.w(this.a)},
$iI:1,
ga1(){return this.b}}
A.dO.prototype={
b1(a,b){var s=this.a
if((s.a&30)!==0)throw A.k(A.aV("Future already completed"))
s.aH(A.lp(a,b))},
b0(a){return this.b1(a,null)}}
A.cl.prototype={
b_(a){var s,r=this.$ti
r.h("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.k(A.aV("Future already completed"))
s.bp(r.h("1/").a(a))}}
A.bb.prototype={
dz(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.ag(s,t.al.a(this.d),a.a,t.y,t.K)},
dt(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.Q.b(q))p=l.cX(l,q,m,a.b,o,n,t.j)
else p=l.ag(l,t.v.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.eK.b(A.aM(s))){if((r.c&1)!==0)throw A.k(A.cH("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.k(A.cH("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.P.prototype={
c7(a,b,c){var s,r,q,p=this.$ti
p.v(c).h("1/(2)").a(a)
s=$.M
if(s===B.p){if(b!=null&&!t.Q.b(b)&&!t.v.b(b))throw A.k(A.cI(b,"onError",u.c))}else{r=p.c
a=s.aW(s,c.h("@<0/>").v(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.lG(b,s)}q=new A.P(s,c.h("P<0>"))
r=b==null?1:3
this.aG(new A.bb(q,r,a,b,p.h("@<1>").v(c).h("bb<1,2>")))
return q},
bL(a,b,c){var s,r=this.$ti
r.v(c).h("1/(2)").a(a)
s=new A.P($.M,c.h("P<0>"))
this.aG(new A.bb(s,19,a,b,r.h("@<1>").v(c).h("bb<1,2>")))
return s},
d_(a){this.a=this.a&1|16
this.c=a},
ad(a){this.a=a.a&30|this.a&1
this.c=a.c},
aG(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.aG(a)
return}r.ad(s)}q=r.b
q.a6(q,new A.fw(r,a))}},
bB(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.bB(a)
return}m.ad(n)}l.a=m.af(a)
s=m.b
s.a6(s,new A.fA(l,m))}},
a5(){var s=t.F.a(this.c)
this.c=null
return this.af(s)},
af(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
bt(a){var s,r=this
r.$ti.c.a(a)
s=r.a5()
r.a=8
r.c=a
A.bc(r,s)},
ct(a){var s=this.a5()
this.ad(a)
A.bc(this,s)},
aK(a){var s=this.a5()
this.d_(a)
A.bc(this,s)},
bp(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("au<1>").b(a)){this.bs(a)
return}this.cr(a)},
cr(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.a6(s,new A.fy(r,a))},
bs(a){A.hO(this.$ti.h("au<1>").a(a),this,!1)
return},
aH(a){var s
this.a^=2
s=this.b
s.a6(s,new A.fx(this,a))},
$iau:1}
A.fw.prototype={
$0(){A.bc(this.a,this.b)},
$S:0}
A.fA.prototype={
$0(){A.bc(this.b,this.a.a)},
$S:0}
A.fz.prototype={
$0(){A.hO(this.a.a,this.b,!0)},
$S:0}
A.fy.prototype={
$0(){this.a.bt(this.b)},
$S:0}
A.fx.prototype={
$0(){this.a.aK(this.b)},
$S:0}
A.fD.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.bI(p,t.fO.a(q.d),t.z)}catch(o){s=A.aM(o)
r=A.bk(o)
if(k.c&&t.n.a(k.b.a.c).a===s){q=k.a
q.c=t.n.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.e1(q)
n=k.a
n.c=new A.ar(q,p)
q=n}q.b=!0
return}if(j instanceof A.P&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.n.a(j.c)
q.b=!0}return}if(j instanceof A.P){m=k.b.a
l=new A.P(m.b,m.$ti)
j.c7(new A.fE(l,m),new A.fF(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.fE.prototype={
$1(a){this.a.ct(this.b)},
$S:9}
A.fF.prototype={
$2(a,b){A.ai(a)
t.j.a(b)
this.a.aK(new A.ar(a,b))},
$S:15}
A.fC.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.ag(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.aM(k)
r=A.bk(k)
q=s
p=r
if(p==null)p=A.e1(q)
o=this.a
o.c=new A.ar(q,p)
o.b=!0}},
$S:0}
A.fB.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.n.a(l.a.a.c)
p=l.b
if(p.a.dz(s)&&p.a.e!=null){p.c=p.a.dt(s)
p.b=!1}}catch(o){r=A.aM(o)
q=A.bk(o)
p=t.n.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.e1(p)
m=l.b
m.c=new A.ar(p,n)
p=m}p.b=!0}},
$S:0}
A.dN.prototype={}
A.dw.prototype={
gp(a){var s,r,q=this,p={},o=new A.P($.M,t.fJ)
p.a=0
s=q.$ti
r=s.h("~(1)?").a(new A.fa(p,q))
t.g5.a(new A.fb(p,o))
A.hN(q.a,q.b,r,!1,s.c)
return o}}
A.fa.prototype={
$1(a){this.b.$ti.c.a(a);++this.a.a},
$S(){return this.b.$ti.h("~(1)")}}
A.fb.prototype={
$0(){var s=this.b,r=s.$ti,q=r.h("1/").a(this.a.a),p=s.a5()
r.c.a(q)
s.a=8
s.c=q
A.bc(s,p)},
$S:0}
A.dU.prototype={}
A.fl.prototype={
dC(a,b,c){var s,r,q,p,o=this
c.h("~(0)").a(a)
c.a(b)
try{q=o.ag(o,a,b,t.H,c)
return q}catch(p){s=A.aM(p)
r=A.bk(p)
o.aQ(o,s,r)}},
d6(a,b){return new A.fm(this,this.bE(this,b.h("0()").a(a),b),b)},
d7(a,b){return new A.fn(this,this.aW(this,b.h("~(0)").a(a),t.H,b),b)},
aQ(a,b,c){var s,r,q,p,o,n,m,l
t.j.a(c)
s=null
if(s==null){A.lH(b,c)
return}r=s.gbf()
q=r.gdK()
p=$.M
try{$.M=q
s.ds(r,r.gaU(),a,b,c)
$.M=p}catch(m){o=A.aM(m)
n=A.bk(m)
$.M=p
l=b===o?c:n
q.aQ(r,o,l)}},
bI(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.M
if(r===a)return b.$0()
s=r
$.M=a
try{r=b.$0()
return r}finally{$.M=s}q=null.gbf()
return null.dN(q,q.gaU(),a,b)},
ag(a,b,c,d,e){var s,r,q
d.h("@<0>").v(e).h("1(2)").a(b)
e.a(c)
r=$.M
if(r===a)return b.$1(c)
s=r
$.M=a
try{r=b.$1(c)
return r}finally{$.M=s}q=null.gbf()
return null.ds(q,q.gaU(),a,b,c)},
cX(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").v(f).v(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.M
if(r===a)return b.$2(c,d)
s=r
$.M=a
try{r=b.$2(c,d)
return r}finally{$.M=s}q=null.gbf()
return null.dO(q,q.gaU(),a,b,c,d)},
bE(a,b,c){c.h("0()").a(b)
return b},
aW(a,b,c,d){c.h("@<0>").v(d).h("1(2)").a(b)
return b},
bD(a,b,c,d,e){c.h("@<0>").v(d).v(e).h("1(2,3)").a(b)
return b},
cC(a,b,c){return null},
a6(a,b){A.hX(a,t.M.a(b))
return}}
A.fm.prototype={
$0(){var s=this.a
return s.bI(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.fn.prototype={
$1(a){var s=this.c
return this.a.dC(this.b,s.a(a),s)},
$S(){return this.c.h("~(0)")}}
A.fY.prototype={
$0(){A.kb(this.a,this.b)},
$S:0}
A.be.prototype={
gu(a){var s=this,r=new A.cq(s,s.r,s.$ti.h("cq<1>"))
r.c=s.e
return r},
gp(a){return this.a},
F(a,b){var s,r
if(b!=="__proto__"){s=this.b
if(s==null)return!1
return t.e.a(s[b])!=null}else{r=this.cw(b)
return r}},
cw(a){var s=this.d
if(s==null)return!1
return this.aO(s[B.c.gD(a)&1073741823],a)>=0},
B(a,b){var s,r,q=this
q.$ti.c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.bm(s==null?q.b=A.hP():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.bm(r==null?q.c=A.hP():r,b)}else return q.cj(b)},
cj(a){var s,r,q,p=this
p.$ti.c.a(a)
s=p.d
if(s==null)s=p.d=A.hP()
r=J.ay(a)&1073741823
q=s[r]
if(q==null)s[r]=[p.aT(a)]
else{if(p.aO(q,a)>=0)return!1
q.push(p.aT(a))}return!0},
Z(a,b){var s=this.cT(b)
return s},
cT(a){var s,r,q,p,o=this.d
if(o==null)return!1
s=J.ay(a)&1073741823
r=o[s]
q=this.aO(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete o[s]
this.cs(p)
return!0},
bm(a,b){this.$ti.c.a(b)
if(t.e.a(a[b])!=null)return!1
a[b]=this.aT(b)
return!0},
bx(){this.r=this.r+1&1073741823},
aT(a){var s,r=this,q=new A.dT(r.$ti.c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.bx()
return q},
cs(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.bx()},
aO(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.W(a[r].a,b))return r
return-1},
$iis:1}
A.dT.prototype={}
A.cq.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.k(A.ah(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iU:1}
A.z.prototype={
gu(a){return new A.aI(a,this.gp(a),A.bl(a).h("aI<z.E>"))},
O(a,b){return this.k(a,b)},
gc2(a){return this.gp(a)!==0},
ai(a,b){var s,r
A.bl(a).h("N(z.E)").a(b)
s=this.gp(a)
for(r=0;r<s;++r){if(b.$1(this.k(a,r)))return!0
if(s!==this.gp(a))throw A.k(A.ah(a))}return!1},
X(a,b,c){var s=A.bl(a)
return new A.K(a,s.v(c).h("1(z.E)").a(b),s.h("@<z.E>").v(c).h("K<1,2>"))},
j(a){return A.hB(a,"[","]")},
$in:1,
$ih:1,
$ix:1}
A.O.prototype={
T(a,b){var s,r,q,p=A.p(this)
p.h("~(O.K,O.V)").a(b)
for(s=this.gM(),s=s.gu(s),p=p.h("O.V");s.m();){r=s.gt()
q=this.k(0,r)
b.$2(r,q==null?p.a(q):q)}},
gJ(){return this.gM().X(0,new A.eD(this),A.p(this).h("y<O.K,O.V>"))},
bb(a,b,c,d){var s,r,q,p,o,n=A.p(this)
n.v(c).v(d).h("y<1,2>(O.K,O.V)").a(b)
s=A.a2(c,d)
for(r=this.gM(),r=r.gu(r),n=n.h("O.V");r.m();){q=r.gt()
p=this.k(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.i(0,o.a,o.b)}return s},
A(a){return this.gM().F(0,a)},
gp(a){var s=this.gM()
return s.gp(s)},
gW(a){var s=this.gM()
return s.gW(s)},
j(a){return A.hG(this)},
$iab:1}
A.eD.prototype={
$1(a){var s=this.a,r=A.p(s)
r.h("O.K").a(a)
s=s.k(0,a)
if(s==null)s=r.h("O.V").a(s)
return new A.y(a,s,r.h("y<O.K,O.V>"))},
$S(){return A.p(this.a).h("y<O.K,O.V>(O.K)")}}
A.eE.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.w(a)
r.a=(r.a+=s)+": "
s=A.w(b)
r.a+=s},
$S:12}
A.aT.prototype={
X(a,b,c){var s=A.p(this)
return new A.b2(this,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("b2<1,2>"))},
j(a){return A.hB(this,"{","}")},
$in:1,
$ih:1,
$icf:1}
A.cw.prototype={}
A.dR.prototype={
k(a,b){var s,r=this.b
if(r==null)return this.c.k(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.cQ(b):s}},
gp(a){return this.b==null?this.c.a:this.a3().length},
gW(a){return this.gp(0)===0},
gM(){if(this.b==null){var s=this.c
return new A.b6(s,A.p(s).h("b6<1>"))}return new A.dS(this)},
i(a,b,c){var s,r,q=this
if(q.b==null)q.c.i(0,b,c)
else if(q.A(b)){s=q.b
s[b]=c
r=q.a
if(r==null?s!=null:r!==s)r[b]=null}else q.bN().i(0,b,c)},
A(a){if(this.b==null)return this.c.A(a)
return Object.prototype.hasOwnProperty.call(this.a,a)},
Z(a,b){if(this.b!=null&&!this.A(b))return null
return this.bN().Z(0,b)},
T(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.T(0,b)
s=o.a3()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.fT(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.k(A.ah(o))}},
a3(){var s=t.bM.a(this.c)
if(s==null)s=this.c=A.m(Object.keys(this.a),t.s)
return s},
bN(){var s,r,q,p,o,n=this
if(n.b==null)return n.c
s=A.a2(t.N,t.z)
r=n.a3()
for(q=0;p=r.length,q<p;++q){o=r[q]
s.i(0,o,n.k(0,o))}if(p===0)B.a.B(r,"")
else B.a.d9(r)
n.a=n.b=null
return n.c=s},
cQ(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.fT(this.a[a])
return this.b[a]=s}}
A.dS.prototype={
gp(a){return this.a.gp(0)},
O(a,b){var s=this.a
if(s.b==null)s=s.gM().O(0,b)
else{s=s.a3()
if(!(b>=0&&b<s.length))return A.D(s,b)
s=s[b]}return s},
gu(a){var s=this.a
if(s.b==null){s=s.gM()
s=s.gu(s)}else{s=s.a3()
s=new J.b_(s,s.length,A.a0(s).h("b_<1>"))}return s},
F(a,b){return this.a.A(b)}}
A.cN.prototype={}
A.cP.prototype={}
A.bZ.prototype={
j(a){var s=A.cQ(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.d8.prototype={
j(a){return"Cyclic error in JSON stringify"}}
A.ex.prototype={
b3(a,b){var s=A.lE(a,this.gda().a)
return s},
dc(a,b){var s=A.kK(a,this.gdd().b,null)
return s},
gdd(){return B.cT},
gda(){return B.cS}}
A.ez.prototype={}
A.ey.prototype={}
A.fI.prototype={
ca(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.c.a_(a,r,q)
r=q+1
o=A.a6(92)
s.a+=o
o=A.a6(117)
s.a+=o
o=A.a6(100)
s.a+=o
o=p>>>8&15
o=A.a6(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.a6(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.a6(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.c.a_(a,r,q)
r=q+1
o=A.a6(92)
s.a+=o
switch(p){case 8:o=A.a6(98)
s.a+=o
break
case 9:o=A.a6(116)
s.a+=o
break
case 10:o=A.a6(110)
s.a+=o
break
case 12:o=A.a6(102)
s.a+=o
break
case 13:o=A.a6(114)
s.a+=o
break
default:o=A.a6(117)
s.a+=o
o=A.a6(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.a6(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.a6(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.c.a_(a,r,q)
r=q+1
o=A.a6(92)
s.a+=o
o=A.a6(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.c.a_(a,r,m)},
aI(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.k(new A.d8(a,null))}B.a.B(s,a)},
aE(a){var s,r,q,p,o=this
if(o.c9(a))return
o.aI(a)
try{s=o.b.$1(a)
if(!o.c9(s)){q=A.iq(a,null,o.gbA())
throw A.k(q)}q=o.a
if(0>=q.length)return A.D(q,-1)
q.pop()}catch(p){r=A.aM(p)
q=A.iq(a,r,o.gbA())
throw A.k(q)}},
c9(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.ah.j(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.ca(a)
s.a+='"'
return!0}else if(t.c.b(a)){q.aI(a)
q.dH(a)
s=q.a
if(0>=s.length)return A.D(s,-1)
s.pop()
return!0}else if(t.I.b(a)){q.aI(a)
r=q.dI(a)
s=q.a
if(0>=s.length)return A.D(s,-1)
s.pop()
return r}else return!1},
dH(a){var s,r,q=this.c
q.a+="["
s=J.hb(a)
if(s.gc2(a)){this.aE(s.k(a,0))
for(r=1;r<s.gp(a);++r){q.a+=","
this.aE(s.k(a,r))}}q.a+="]"},
dI(a){var s,r,q,p,o,n,m=this,l={}
if(a.gW(a)){m.c.a+="{}"
return!0}s=a.gp(a)*2
r=A.it(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.T(0,new A.fJ(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.ca(A.t(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.D(r,n)
m.aE(r[n])}p.a+="}"
return!0}}
A.fJ.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.a.i(s,r.a++,a)
B.a.i(s,r.a++,b)},
$S:12}
A.fH.prototype={
gbA(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.fs.prototype={
j(a){return this.N()}}
A.I.prototype={
ga1(){return A.kq(this)}}
A.cJ.prototype={
j(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.cQ(s)
return"Assertion failed"}}
A.aK.prototype={}
A.aE.prototype={
gaN(){return"Invalid argument"+(!this.a?"(s)":"")},
gaM(){return""},
j(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.w(p),n=s.gaN()+q+o
if(!s.a)return n
return n+s.gaM()+": "+A.cQ(s.gba())},
gba(){return this.b}}
A.cb.prototype={
gba(){return A.iU(this.b)},
gaN(){return"RangeError"},
gaM(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.w(q):""
else if(q==null)s=": Not greater than or equal to "+A.w(r)
else if(q>r)s=": Not in inclusive range "+A.w(r)+".."+A.w(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.w(r)
return s}}
A.d2.prototype={
gba(){return A.H(this.b)},
gaN(){return"RangeError"},
gaM(){if(A.H(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gp(a){return this.f}}
A.cj.prototype={
j(a){return"Unsupported operation: "+this.a}}
A.dF.prototype={
j(a){return"UnimplementedError: "+this.a}}
A.b9.prototype={
j(a){return"Bad state: "+this.a}}
A.cO.prototype={
j(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cQ(s)+"."}}
A.dm.prototype={
j(a){return"Out of Memory"},
ga1(){return null},
$iI:1}
A.ch.prototype={
j(a){return"Stack Overflow"},
ga1(){return null},
$iI:1}
A.fv.prototype={
j(a){return"Exception: "+this.a}}
A.ep.prototype={
j(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.b
if(typeof q=="string"){if(q.length>78)q=B.c.a_(q,0,75)+"..."
return r+"\n"+q}else return r}}
A.h.prototype={
X(a,b,c){var s=A.p(this)
return A.eF(this,s.v(c).h("1(h.E)").a(b),s.h("h.E"),c)},
bd(a,b){var s=A.p(this)
return new A.ac(this,s.h("N(h.E)").a(b),s.h("ac<h.E>"))},
C(a,b){var s,r,q=this.gu(this)
if(!q.m())return""
s=J.C(q.gt())
if(!q.m())return s
if(b.length===0){r=s
do r+=J.C(q.gt())
while(q.m())}else{r=s
do r=r+b+J.C(q.gt())
while(q.m())}return r.charCodeAt(0)==0?r:r},
c8(a,b){var s=A.c3(this,A.p(this).h("h.E"))
s.$flags=1
return s},
gp(a){var s,r=this.gu(this)
for(s=0;r.m();)++s
return s},
O(a,b){var s,r
A.ks(b,"index")
s=this.gu(this)
for(r=b;s.m();){if(r===0)return s.gt();--r}throw A.k(A.im(b,b-r,this,"index"))},
j(a){return A.ki(this,"(",")")}}
A.y.prototype={
j(a){return"MapEntry("+A.w(this.a)+": "+A.w(this.b)+")"}}
A.a5.prototype={
gD(a){return A.o.prototype.gD.call(this,0)},
j(a){return"null"}}
A.o.prototype={$io:1,
E(a,b){return this===b},
gD(a){return A.dp(this)},
j(a){return"Instance of '"+A.dq(this)+"'"},
gH(a){return A.bF(this)},
toString(){return this.j(this)}}
A.dX.prototype={
j(a){return""},
$iaU:1}
A.bx.prototype={
gp(a){return this.a.length},
j(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$iky:1}
A.cR.prototype={
j(a){return"Expando:null"}}
A.e2.prototype={
gdF(){var s=A.at(A.d(A.d(v.G.window).localStorage).getItem("auth.token"))
if(s==null||s.length===0)return null
return s}}
A.ec.prototype={
cZ(){if(this.f)return
this.f=!0
A.hq(new A.em(this))},
cO(){var s,r,q,p,o,n,m,l,k,j=this,i=j.b
if(i==null)return
s=j.a
r=A.iG(s)
q=j.d
p=A.a2(t.N,t.k)
o=j.c
n=A.H(A.d(s.childNodes).length)>0?A.R(A.d(s.childNodes).item(0)):null
if(o!=null&&n!=null&&j.r){j.aV(n,i,p,o,s,"0",q)
while(A.H(A.d(s.childNodes).length)>1){m=A.R(A.d(s.childNodes).item(A.H(A.d(s.childNodes).length)-1))
if(m!=null)A.d(s.removeChild(m))
else break}}else{l=j.U(i,"0",q,p)
if(n!=null){A.d(s.replaceChild(l,n))
while(A.H(A.d(s.childNodes).length)>1){m=A.R(A.d(s.childNodes).item(A.H(A.d(s.childNodes).length)-1))
if(m!=null)A.d(s.removeChild(m))
else break}}else A.d(s.appendChild(l))}j.c=i
j.bG(r,s)
for(s=new A.G(q,A.p(q).h("G<1,2>")).gu(0);s.m();){k=s.d
if(!p.A(k.a))j.ah(k.b)}j.d=p
j.r=!0},
U(a,b,c,d){var s=this,r=t.A
r.a(c)
r.a(d)
A:{if(a instanceof A.aO){r=A.d(A.d(v.G.document).createTextNode(a.a))
break A}if(a instanceof A.b4){r=s.cB(a.a,b,c,d)
break A}if(a instanceof A.ag){r=s.cA(a.a,a.b,a.c,b,c,d)
break A}if(a instanceof A.S){r=s.ae(a,b,c,d)
break A}if(a instanceof A.b3){r=s.ae(a.a,b,c,d)
break A}r=A.bo(A.dH("Unsupported FlintNode type: "+A.bF(a).j(0)))}return r},
cB(a,b,c,d){var s,r,q
t.U.a(a)
s=t.A
s.a(c)
s.a(d)
r=A.d(A.d(v.G.document).createElement("flint-fragment"))
r.setAttribute("style","display: contents;")
for(s=b+".",q=0;q<a.length;++q)A.d(r.appendChild(this.U(a[q],s+q,c,d)))
return r},
cA(a,b,c,d,e,f){var s,r,q,p
t.G.a(b)
t.U.a(c)
s=t.A
s.a(e)
s.a(f)
r=this.cz(a)
if(a==="select"){s=b.k(0,"value")
q=s==null?null:J.C(s)}else q=null
this.cp(r,b)
for(s=d+".",p=0;p<c.length;++p)A.d(r.appendChild(this.U(c[p],s+p,e,f)))
if(q!=null)r.value=q
return r},
cz(a){if(B.fY.F(0,a))return A.d(A.d(v.G.document).createElementNS("http://www.w3.org/2000/svg",a))
return A.d(A.d(v.G.document).createElement(a))},
cu(a,b){return b},
ae(a,b,c,d){var s,r,q,p,o,n,m=this
t.dH.a(a)
s=t.A
s.a(c)
s.a(d)
r=m.cu(a,b)
q=c.k(0,r)
s=q!=null
if(s){p=q.a
if(p instanceof A.V)if(a instanceof A.V)if(A.bF(p)===A.bF(a))t.eh.a(q.a).ga0()}o=s&&A.bF(q.a)===A.bF(a)&&q.a.gaC()&&a.gaC()
n=o?q:new A.cm(a,A.d(A.d(v.G.document).createElement("flint-component")),A.a2(t.N,t.k))
if(s&&!o)m.ah(q)
d.i(0,r,n)
if(o)n.a.aD(a)
n.a.aZ(new A.eg(m,n))
m.bF(n)
s=m.r&&o
p=n.a
if(s)p.ak()
else A.hq(p.gb4())
return n.b},
cY(a){if(a.e)return
a.e=!0
A.hq(new A.el(this,a))},
bF(a){var s,r,q,p,o,n=this,m=a.d,l=A.a2(t.N,t.k),k=a.b,j=A.iG(k)
a.a.b6()
k.setAttribute("style","display: contents;")
s=n.bz(a.a.S())
r=a.c
q=A.H(A.d(k.childNodes).length)>0?A.R(A.d(k.childNodes).item(0)):null
if(r!=null&&q!=null&&a.f){n.aV(q,s,l,r,k,"c",m)
while(A.H(A.d(k.childNodes).length)>1){p=A.R(A.d(k.childNodes).item(A.H(A.d(k.childNodes).length)-1))
if(p!=null)A.d(k.removeChild(p))
else break}}else{k.textContent=""
A.d(k.appendChild(n.U(s,"c",m,l)))}a.c=s
n.bG(j,k)
for(k=new A.G(m,A.p(m).h("G<1,2>")).gu(0);k.m();){o=k.d
if(!l.A(o.a))n.ah(o.b)}a.sd8(l)
a.f=!0},
aV(a,b,c,d,e,f,g){var s,r,q,p,o,n,m=this,l=t.A
l.a(g)
l.a(c)
if(d instanceof A.aO&&b instanceof A.aO){l=b.a
if(d.a!==l)a.textContent=l
return a}if(d instanceof A.b4&&b instanceof A.b4){l=A.t(a.tagName)
if(l.toLowerCase()==="flint-fragment"){m.bC(a,d.a,b.a,f,g,c)
return a}}if(d instanceof A.ag&&b instanceof A.ag){l=A.t(a.tagName)
s=b.a
if(l.toLowerCase()===s.toLowerCase()){l=b.b
m.cP(a,d.b,l)
m.bC(a,d.c,b.c,f,g,c)
if(s==="select"){l=l.k(0,"value")
r=l==null?null:J.C(l)
if(r!=null&&A.t(a.value)!==r)a.value=r}return a}}q=m.a4(d)
p=m.a4(b)
if(q!=null&&p!=null){o=m.ae(p,f,g,c)
if(o!==a)A.d(e.replaceChild(o,a))
return o}n=m.U(b,f,g,c)
A.d(e.replaceChild(n,a))
return n},
a4(a){if(a instanceof A.S)return a
if(a instanceof A.b3)return a.a
return null},
bC(a,b,c,d,e,f){var s,r,q,p,o,n,m,l=this,k=t.U
k.a(b)
k.a(c)
k=t.A
k.a(e)
k.a(f)
if(B.a.ai(b,new A.ei(l))||B.a.ai(c,new A.ej(l))){l.cR(a,b,c,d,e,f)
return}s=Math.min(b.length,c.length)
r=A.H(A.d(a.childNodes).length)
for(k=d+".",q=0;q<s;++q){p=k+q
if(q<r){o=A.R(A.d(a.childNodes).item(q))
if(o!=null){if(!(q<b.length))return A.D(b,q)
n=b[q]
if(!(q<c.length))return A.D(c,q)
l.aV(o,c[q],f,n,a,p,e)}}else{if(!(q<c.length))return A.D(c,q)
A.d(a.appendChild(l.U(c[q],p,e,f)))}}n=c.length
q=b.length
if(n>q)for(;q<c.length;++q)A.d(a.appendChild(l.U(c[q],k+q,e,f)))
else if(q>n)while(A.H(A.d(a.childNodes).length)>c.length){m=A.R(A.d(a.childNodes).item(A.H(A.d(a.childNodes).length)-1))
if(m!=null)A.d(a.removeChild(m))
else break}},
cR(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k=t.U
k.a(b)
k.a(c)
k=t.A
k.a(e)
k.a(f)
s=A.m([],t.eO)
for(k=d+".",r=0;r<c.length;++r){q=k+r
p=c[r]
o=this.a4(p)
if(o!=null)B.a.B(s,this.ae(o,q,e,f))
else B.a.B(s,this.U(p,q,e,f))}for(r=0;r<s.length;++r){n=s[r]
m=r<A.H(A.d(a.childNodes).length)?A.R(A.d(a.childNodes).item(r)):null
if(m!==n)if(m!=null)A.d(a.insertBefore(n,m))
else A.d(a.appendChild(n))}while(A.H(A.d(a.childNodes).length)>s.length){l=A.R(A.d(a.childNodes).item(A.H(A.d(a.childNodes).length)-1))
if(l!=null)A.d(a.removeChild(l))
else break}},
cP(a,b,c){var s,r,q,p,o=t.G
o.a(b)
o.a(c)
for(o=b.gJ(),o=o.gu(o);o.m();){s=o.gt()
r=s.a
q=s.b
if(q==null||J.W(q,!1))continue
if(!c.A(r)||c.k(0,r)==null||J.W(c.k(0,r),!1))this.cV(a,r,q)}for(o=c.gJ(),o=o.gu(o);o.m();){s=o.gt()
r=s.a
p=s.b
if(p==null||J.W(p,!1))continue
if(!J.W(b.k(0,r),p))this.bo(a,r,p)}},
cV(a,b,c){var s
if(b==="_flintStyleCss"||b==="_flintMediaController"||b==="_flintCanvasController"||b==="_flintThreeSceneController")return
if(b==="className"){a.className=""
return}if(b==="style"){a.removeAttribute("style")
return}if(B.c.K(b,"on")){s=$.hv()
A.hA(a)
s=s.a.get(a)
if(s!=null)J.k2(s,B.c.bi(b,2).toLowerCase())
return}if(b==="value"){a.value=""
a.value=""
a.value=""
return}if(b==="checked"){a.checked=!1
a.removeAttribute("checked")
return}a.removeAttribute(b)},
bo(a,b,c){var s,r=this
if(b==="_flintStyleCss"){r.cS(J.C(c))
return}if(b==="_flintMediaController")return
if(b==="_flintCanvasController")return
if(b==="_flintThreeSceneController")return
if(b==="className"){a.className=J.C(c)
return}if(b==="style"){r.cq(a,c)
return}if(r.cn(a,b,c))return
if(r.co(a,b,c))return
if(B.c.K(b,"on")&&t.Z.b(c)){r.cL(a,B.c.bi(b,2).toLowerCase(),c)
return}s=J.aj(c)
if(s.E(c,!0)){a.setAttribute(b,"")
return}a.setAttribute(b,s.j(c))},
cp(a,b){t.G.a(b).T(0,new A.ed(this,a))},
bG(a,b){if(a==null)return
if(!a.c5(b))A.hq(new A.ek(a,b))},
ah(a){var s
for(s=a.d,s=new A.b7(s,s.r,s.e,A.p(s).h("b7<2>"));s.m();)this.ah(s.d)
a.a.be()},
cn(a,b,c){var s,r
if(b==="value"){s=J.C(c)
if(A.t(a.value)!==s)a.value=s
return!0}if(b==="checked"){r=J.aj(c)
a.checked=r.E(c,!0)
if(r.E(c,!0))a.setAttribute(b,"")
return!0}return!1},
co(a,b,c){var s
if(b==="muted"){s=J.aj(c)
a.muted=s.E(c,!0)
if(s.E(c,!0))a.setAttribute(b,"")
return!0}if(b==="controls"){s=J.aj(c)
a.controls=s.E(c,!0)
if(s.E(c,!0))a.setAttribute(b,"")
return!0}if(b==="autoplay"){s=J.aj(c)
a.autoplay=s.E(c,!0)
if(s.E(c,!0))a.setAttribute(b,"")
return!0}if(b==="loop"){s=J.aj(c)
a.loop=s.E(c,!0)
if(s.E(c,!0))a.setAttribute(b,"")
return!0}if(b==="playsinline"){s=J.aj(c)
a.playsInline=s.E(c,!0)
if(s.E(c,!0))a.setAttribute(b,"")
return!0}return!1},
cS(a){var s,r,q,p
if(B.c.I(a).length===0)return
s="flint-style-"+B.c.gD(a)
r=this.e
if(r.F(0,s))return
r.B(0,s)
r=v.G
q=A.R(A.d(r.document).querySelector("head"))
if(q==null)return
p=A.d(A.d(r.document).createElement("style"))
p.setAttribute("data-flint-style-id",s)
p.textContent=a
A.d(q.appendChild(p))},
cq(a,b){var s,r
if(typeof b=="string"){a.setAttribute("style",b)
return}if(t.G.b(b)){s=b.gJ().bd(0,new A.ee())
r=s.$ti
a.setAttribute("style",new A.a_(s,r.h("c(1)").a(new A.ef()),r.h("a_<1,c>")).C(0,"; "))}},
cL(a,b,c){var s,r,q,p=$.hv()
A.hA(a)
s=p.a
r=s.get(a)
if(r==null){r=A.a2(t.N,t.Z)
p.$ti.h("1?").a(r)
s.set(a,r)}q=r.A(b)
r.i(0,b,c)
if(!q)a.addEventListener(b,A.fX(new A.eh(a,b)))},
bz(a){var s
if(a instanceof A.u)return a
if(a instanceof A.S)return new A.b3(a)
s=a==null?null:J.C(a)
return new A.aO(s==null?"":s)}}
A.em.prototype={
$0(){var s=this.a
s.f=!1
s.cO()},
$S:0}
A.eg.prototype={
$0(){return this.a.cY(this.b)},
$S:0}
A.el.prototype={
$0(){var s=this.b
s.e=!1
this.a.bF(s)
if(s.f)s.a.ak()},
$S:0}
A.ei.prototype={
$1(a){this.a.a4(t.w.a(a))
return!1},
$S:13}
A.ej.prototype={
$1(a){this.a.a4(t.w.a(a))
return!1},
$S:13}
A.ed.prototype={
$2(a,b){A.t(a)
if(b==null||J.W(b,!1))return
this.a.bo(this.b,a,b)},
$S:32}
A.ek.prototype={
$0(){return this.a.c5(this.b)},
$S:0}
A.ee.prototype={
$1(a){return t.d.a(a).b!=null},
$S:5}
A.ef.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.w(a.b)},
$S:4}
A.eh.prototype={
$1(a){var s,r,q
A.d(a)
s=$.hv()
r=this.a
A.hA(r)
r=s.a.get(r)
q=r==null?null:J.jY(r,this.b)
if(q!=null)if(t.M.b(q))q.$0()
else q.$1(a)},
$S:8}
A.cm.prototype={
sd8(a){this.d=t.A.a(a)}}
A.dJ.prototype={
c5(a){var s,r,q=this,p=q.cF(a)
if(p==null)return!1
s=A.t(p.tagName).toLowerCase()
if(s==="input"){r=q.b
if(A.t(p.value)!==r)p.value=r
p.focus()
q.bH(p)
return!0}if(s==="textarea"){r=q.b
if(A.t(p.value)!==r)p.value=r
p.focus()
q.bH(p)
return!0}return!1},
cF(a){var s,r,q,p,o,n=this,m=n.cG(a)
if(m!=null)return m
s=n.c
if(s!=null){r=A.R(A.d(v.G.document).getElementById(s))
if(r!=null&&A.dY(a.contains(r))&&n.bv(r))return r}q=A.d(a.querySelectorAll(n.a))
for(s=t.m,p=0;p<A.H(q.length);++p){o=A.R(q.item(p))
if(s.b(o)&&n.bv(o))return o}return null},
cG(a){var s,r,q,p,o,n,m=null,l=this.f
if(l==null||l.length===0)return m
for(s=l.length,r=a,q=0;q<l.length;l.length===s||(0,A.hu)(l),++q,r=n){p=l[q]
o=A.d(r.childNodes)
if(p<0||p>=A.H(o.length))return m
n=A.R(o.item(p))
if(n==null)return m}s=this.bw(r,!0)
if(s)return r
return m},
bw(a,b){var s,r,q,p=this,o=A.t(a.tagName).toLowerCase()
if(o!==p.a)return!1
if(o==="input"){s=p.e
if(s!=null&&A.t(a.type)!==s)return!1
s=p.d
r=s==null
if(!r&&A.t(a.name)===s)return!0
s=p.c
q=s==null
if(!q&&A.t(a.id)===s)return!0
return b&&r&&q}if(o==="textarea"){s=p.d
r=s==null
if(!r&&A.t(a.name)===s)return!0
s=p.c
q=s==null
if(!q&&A.t(a.id)===s)return!0
return b&&r&&q}return!1},
bv(a){return this.bw(a,!1)},
bH(a){var s,r,q=this.r,p=this.w
if(q==null||p==null)return
try{s=A.t(a.tagName).toLowerCase()
if(J.W(s,"input"))a.setSelectionRange(q,p)
else if(J.W(s,"textarea"))a.setSelectionRange(q,p)}catch(r){}}}
A.S.prototype={
gaC(){return!1},
L(a){var s
t.M.a(a).$0()
s=this.b
if(s!=null)s.$0()},
b6(){if(this.c)return
this.c=!0},
a7(){},
ak(){},
aD(a){},
be(){},
aZ(a){this.b=t.M.a(a)}}
A.V.prototype={
ga0(){if(!this.f)this.f=!0
return this.e},
gaC(){return!0},
aZ(a){this.ce(t.M.a(a))
this.ga0()},
b6(){this.ga0()
this.cf()},
S(){this.ga0()
throw A.k(A.hM(A.bF(this).j(0)+" must override either build() or createState()."))},
a7(){this.ga0()},
ak(){this.ga0()},
be(){},
aD(a){this.d=A.p(this).h("V<V.0>").a(a).d}}
A.hn.prototype={
$1(a){return B.c.I(A.t(a)).length!==0},
$S:3}
A.hj.prototype={
$1(a){A.at(a)
return a!=null&&B.c.I(a).length!==0},
$S:18}
A.hk.prototype={
$1(a){A.at(a)
a.toString
return B.c.I(a)},
$S:38}
A.hs.prototype={
$1(a){t.d.a(a)
return a.b!=null&&a.a!=="_cssText"},
$S:5}
A.ht.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.w(a.b)},
$S:4}
A.fZ.prototype={
$1(a){t.dv.a(a)
return a.a+":"+A.hr(a.b.R())},
$S:20}
A.h_.prototype={
$1(a){t.ce.a(a)
return a.a.c+":"+A.hr(a.b.R())},
$S:21}
A.h0.prototype={
$1(a){t.ah.a(a)
return a.a.b+":"+A.hr(a.b.R())},
$S:22}
A.h1.prototype={
$1(a){t.d.a(a)
return a.b!=null&&a.a!=="_cssText"},
$S:5}
A.h2.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.w(a.b)+" !important"},
$S:4}
A.u.prototype={}
A.aO.prototype={}
A.b4.prototype={}
A.ag.prototype={}
A.b3.prototype={}
A.bR.prototype={}
A.cU.prototype={}
A.h8.prototype={
$2(a,b){var s=0,r=A.j4(t.H),q,p=this,o,n,m,l,k,j
var $async$$2=A.j9(function(c,d){if(c===1)return A.iV(d,r)
for(;;)switch(s){case 0:j=new A.cU()
for(o=p.c,n=0;!1;++n)o[n].$1(j)
o=p.a
m=o.a
m=m==null?null:m.dP(a.a,m.gdM())
if(m==null){m=p.d.k(0,a.a)
l=m}else l=m
s=l==null?3:4
break
case 3:m=new A.P($.M,t.fl)
m.a=8
s=5
return A.hT(m,$async$$2)
case 5:l=d
case 4:if(b!==o.b){s=1
break}if(l==null)throw A.k(A.aV('Flint page "'+a.a+'" was not registered.'))
k=l.$1(a.b)
if(k==null)k=p.f.$1(a.a)
o=p.r
o.b=o.bz(k)
o.cZ()
case 1:return A.iW(q,r)}})
return A.iX($async$$2,r)},
$S:23}
A.h7.prototype={
$0(){var s=0,r=A.j4(t.H),q,p=2,o=[],n=this,m,l,k,j,i,h
var $async$$0=A.j9(function(a,b){if(a===1){o.push(b)
s=p}for(;;)switch(s){case 0:j=n.a
i=++j.b
p=4
s=7
return A.hT(A.ld(n.b),$async$$0)
case 7:m=b
if(!J.W(i,j.b)){s=1
break}n.c.setAttribute("data-flint-page",B.C.dc(m.a,null))
if(m.b!=null&&m.b.length!==0){j=A.d(v.G.document)
l=m.b
l.toString
j.title=l}s=8
return A.hT(n.d.$2(A.ij(m.a),i),$async$$0)
case 8:p=2
s=6
break
case 4:p=3
h=o.pop()
j=v.G
A.d(A.d(j.window).location).assign(A.t(A.d(A.d(j.window).location).pathname)+A.t(A.d(A.d(j.window).location).search))
s=6
break
case 3:s=2
break
case 6:case 1:return A.iW(q,r)
case 2:return A.iV(o.at(-1),r)}})
return A.iX($async$$0,r)},
$S:24}
A.h5.prototype={
$1(a){A.d(a)
this.a.$0()},
$S:8}
A.h6.prototype={
$1(a){A.d(a)
this.a.$0()},
$S:8}
A.fQ.prototype={
$2(a,b){return new A.y(J.C(a),b,t.t)},
$S:11}
A.fV.prototype={
$1(a){var s,r,q,p,o,n,m,l=this,k=l.a
if(A.H(k.status)<200||A.H(k.status)>=300){l.b.b0(new A.b9("HTTP "+A.H(k.status)))
return}try{r=A.t(k.responseText)
q=A.d(A.d(v.G.document).createElement("div"))
q.innerHTML=r
p=A.R(q.querySelector(l.c))
if(p==null)p=A.R(q.querySelector("[data-flint-page]"))
o=p==null?null:A.at(p.getAttribute("data-flint-page"))
if(o==null||B.c.I(o).length===0)A.bo(A.aV("Missing data-flint-page payload in fetched page."))
n=B.C.b3(o,null)
if(!t.P.b(n))A.bo(A.aV("Invalid fetched Flint page payload."))
l.b.b_(new A.co(n,A.lV(r)))}catch(m){s=A.aM(m)
l.b.b0(s)}},
$S:7}
A.fW.prototype={
$1(a){this.a.b0(new A.b9("Navigation request failed."))},
$S:7}
A.co.prototype={}
A.du.prototype={
dw(a){this.$ti.h("~(1)").a(a)
this.b.B(0,a)
return new A.f9(this,a)},
c4(){var s,r,q
for(s=A.iu(this.b,!0,this.$ti.h("~(1)")),r=s.length,q=0;q<r;++q)s[q].$1(this.a)}}
A.f9.prototype={
$0(){return this.a.b.Z(0,this.b)},
$S:0}
A.bw.prototype={
gaC(){return!0},
S(){var s=this.y.a
return this.z.$1(s)},
a7(){this.bq()},
ak(){this.bq()},
aD(a){var s=this.$ti
s.a(a)
this.y=a.y
this.z=s.h("o?(1)").a(a.z)},
be(){var s=this.as
if(s!=null)s.$0()
this.Q=this.as=null},
bq(){var s,r=this
if(r.Q===r.y)return
s=r.as
if(s!=null)s.$0()
s=r.y
r.Q=s
r.as=s.dw(new A.f8(r))}}
A.f8.prototype={
$1(a){var s=this.a
s.$ti.c.a(a)
s.L(new A.f7())},
$S(){return this.a.$ti.h("~(1)")}}
A.f7.prototype={
$0(){},
$S:0}
A.bI.prototype={
dB(a){var s=A.at(A.d(A.d(v.G.window).localStorage).getItem(a))
if(s==null||s.length===0)return null
return B.C.b3(s,null)},
bc(a){var s=this.dB(a)
if(t.P.b(s))return s
if(t.I.b(s))return s.bb(0,new A.e6(),t.N,t.z)
return B.al}}
A.e6.prototype={
$2(a,b){return new A.y(J.C(a),b,t.t)},
$S:11}
A.db.prototype={}
A.dI.prototype={}
A.f.prototype={
j(a){return this.a}}
A.l.prototype={
R(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5=this,e6=null,e7=e5.a
e7=e7==null?e6:e7.n()
s=e5.b
s=s==null?e6:s.n()
r=A.i(e5.c,!1)
q=A.i(e5.d,!1)
p=A.i(e5.e,!1)
o=A.i(e5.f,!1)
n=A.i(e5.r,!1)
m=A.i(e5.w,!1)
l=e5.x
l=l==null?e6:l.c
k=A.i(e5.y,!1)
j=e5.z==null?e6:"center"
i=A.i(e5.Q,!0)
h=e5.as
h=h==null?e6:h.c
g=A.i(e5.at,!0)
f=e5.ax
f=f==null?e6:f.c
e=A.i(e5.ay,!0)
d=A.i(e5.ch,!0)
c=A.i(e5.CW,!0)
b=A.i(e5.cx,!1)
a=A.i(e5.cy,!0)
a0=A.i(e5.db,!0)
a1=e5.dx
a1=a1==null?e6:a1.c
a2=A.i(e5.dy,!1)
a3=A.i(e5.fr,!1)
a4=A.i(e5.fx,!1)
a5=A.i(e5.fy,!1)
a6=A.i(e5.id,!0)
a7=A.i(e5.k1,!0)
a8=A.i(e5.k2,!0)
a9=A.i(e5.k3,!0)
b0=A.i(e5.k4,!0)
b1=e5.ok
b2=A.i(b1,!0)
b3=A.lN(b1)
b1=A.lD(b1)
b4=A.i(e5.p1,!0)
b5=A.i(e5.p2,!0)
b6=A.i(e5.p3,!0)
b7=A.i(e5.p4,!0)
b8=A.i(e5.R8,!0)
b9=A.i(e5.RG,!0)
c0=A.i(e5.rx,!1)
c1=A.i(e5.ry,!0)
c2=A.i(e5.to,!0)
c3=A.i(e5.x1,!1)
c4=A.i(e5.x2,!1)
c5=A.i(e5.y1,!0)
c6=A.i(e5.y2,!0)
c7=A.i(e5.bQ,!0)
c8=A.i(e5.bR,!0)
c9=A.i(e5.bS,!0)
d0=A.i(e5.bT,!0)
d1=A.i(e5.al,!0)
d2=A.i(e5.bU,!0)
d3=A.i(e5.am,!1)
d4=A.i(e5.bW,!0)
d5=A.i(e5.bX,!0)
d6=A.i(e5.an,!1)
d7=e5.ao
if(d7!=null)d7=d7.n()
else d7=e6
d8=e5.b7
d8=d8==null?e6:d8.n()
if(d8==null)d8=e6
d9=e5.b8
d9=d9==null?e6:d9.n()
if(d9==null)d9=e6
e0=A.i(e5.bV,!0)
e1=A.i(e5.b9,!0)
e2=e5.ap
e2=e2 instanceof A.a3?e2.n():A.i(e2,!1)
e3=t.N
e4=t.X
e4=A.b8(A.lY(A.aH(["padding",e7,"margin",s,"width",r,"height",q,"min-width",p,"max-width",o,"min-height",n,"max-height",m,"display",l,"gap",k,"align-items",j,"justify-items",i,"justify-content",h,"flex",g,"flex-direction",f,"flex-wrap",e,"flex-grow",d,"flex-shrink",c,"flex-basis",b,"grid-template-columns",a,"grid-template-rows",a0,"position",a1,"top",a2,"right",a3,"bottom",a4,"left",a5,"z-index",e5.go,"overflow",a6,"overflow-x",a7,"overflow-y",a8,"box-sizing",a9,"scroll-behavior",b0,"scrollbar-display",b2,"scrollbar-width",b3,"-ms-overflow-style",b1,"aspect-ratio",b4,"object-fit",b5,"transform",b6,"backdrop-filter",b7,"mask-image",b8,"font-family",b9,"font-size",c0,"font-weight",c1,"line-height",c2,"letter-spacing",c3,"color",c4,"text-align",null,"text-transform",c5,"text-decoration",c6,"text-overflow",c7,"white-space",c8,"word-break",c9,"overflow-wrap",d0,"cursor",d1,"resize",d2,"background",d3,"background-clip",d4,"-webkit-background-clip",d5,"border-radius",d6,"border",d7,"border-top",d8,"border-right",null,"border-bottom",d9,"border-left",null,"border-collapse",e0,"outline",e1,"box-shadow",e2,"opacity",e5.aq,"transition",A.i(e5.ar,!0),"animation",A.i(e5.bY,!0),"will-change",A.i(e5.bZ,!0)],e3,e4)),e3,e4)
e3=e5.aB
if(e3!=null)e4.G(0,e3)
return e4},
gbP(){var s=this,r=A.a2(t.q,t.x),q=s.a9
if(q!=null)r.i(0,B.az,q)
q=s.aa
if(q!=null)r.i(0,B.aA,q)
q=s.ab
if(q!=null)r.i(0,B.ax,q)
q=s.ac
if(q!=null)r.i(0,B.ay,q)
return r},
gbh(){var s=this,r=A.a2(t.N,t.x),q=s.a8
if(q!=null)r.i(0,":hover",q)
q=s.au
if(q!=null)r.i(0,":focus",q)
q=s.av
if(q!=null)r.i(0,":focus-visible",q)
q=s.aw
if(q!=null)r.i(0,":active",q)
return r},
gc6(){var s=A.a2(t.W,t.x),r=this.az
if(r!=null)s.i(0,B.B,r)
r=this.aA
if(r!=null)s.i(0,B.q,r)
return s},
Y(d8){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7=this
if(d8==null)return d7
s=d8.a
if(s==null)s=d7.a
r=d8.b
if(r==null)r=d7.b
q=d8.c
if(q==null)q=d7.c
p=d8.d
if(p==null)p=d7.d
o=d8.e
if(o==null)o=d7.e
n=d8.f
if(n==null)n=d7.f
m=d8.r
if(m==null)m=d7.r
l=d8.w
if(l==null)l=d7.w
k=d8.x
if(k==null)k=d7.x
j=d8.y
if(j==null)j=d7.y
i=d8.z
if(i==null)i=d7.z
h=d8.as
if(h==null)h=d7.as
g=d8.ax
if(g==null)g=d7.ax
f=d8.ay
if(f==null)f=d7.ay
e=d8.dx
if(e==null)e=d7.dx
d=d8.dy
if(d==null)d=d7.dy
c=d8.fr
if(c==null)c=d7.fr
b=d8.fx
if(b==null)b=d7.fx
a=d8.fy
if(a==null)a=d7.fy
a0=d8.go
if(a0==null)a0=d7.go
a1=d8.id
if(a1==null)a1=d7.id
a2=d8.k3
if(a2==null)a2=d7.k3
a3=d8.k4
if(a3==null)a3=d7.k4
a4=d8.p2
if(a4==null)a4=d7.p2
a5=d8.p3
if(a5==null)a5=d7.p3
a6=d8.p4
if(a6==null)a6=d7.p4
a7=d8.RG
if(a7==null)a7=d7.RG
a8=d8.rx
if(a8==null)a8=d7.rx
a9=d8.ry
if(a9==null)a9=d7.ry
b0=d8.to
if(b0==null)b0=d7.to
b1=d8.x1
if(b1==null)b1=d7.x1
b2=d8.x2
if(b2==null)b2=d7.x2
b3=d8.y2
if(b3==null)b3=d7.y2
b4=d8.al
if(b4==null)b4=d7.al
b5=d8.am
if(b5==null)b5=d7.am
b6=d8.an
if(b6==null)b6=d7.an
b7=d8.ao
if(b7==null)b7=d7.ao
b8=d8.b7
if(b8==null)b8=d7.b7
b9=d8.b8
if(b9==null)b9=d7.b8
c0=d8.b9
if(c0==null)c0=d7.b9
c1=d8.ap
if(c1==null)c1=d7.ap
c2=d8.aq
if(c2==null)c2=d7.aq
c3=d8.ar
if(c3==null)c3=d7.ar
c4=d8.a8
if(c4!=null){c5=d7.a8
if(c5!=null)c4=c5.Y(c4)}else c4=d7.a8
c5=d8.au
if(c5==null)c5=d7.au
c6=d8.av
if(c6==null)c6=d7.av
c7=d8.aw
if(c7==null)c7=d7.aw
c8=d8.az
if(c8==null)c8=d7.az
c9=d8.aA
if(c9==null)c9=d7.aA
d0=d8.a9
if(d0==null)d0=d7.a9
d1=d8.aa
if(d1==null)d1=d7.aa
d2=d8.ab
if(d2==null)d2=d7.ab
d3=d8.ac
if(d3==null)d3=d7.ac
d4=d7.aB
d5=d4==null
if(d5&&d8.aB==null)d4=null
else{d6=t.N
d6=A.a2(d6,d6)
if(!d5)d6.G(0,d4)
d4=d8.aB
if(d4!=null)d6.G(0,d4)
d4=d6}return A.a(c7,i,d7.bY,d7.p1,a6,b5,d7.bW,b7,b9,d7.bV,d7.di,d7.dg,d7.dh,b8,b,a2,d7.dl,b2,b4,d4,c9,d7.dk,k,d7.dn,d7.at,d7.cx,g,d7.ch,d7.CW,f,c5,c6,a7,a8,a9,j,d7.dj,d7.cy,d7.db,p,c4,d7.dq,h,d7.Q,a,b1,d2,c8,b0,r,d7.R8,l,n,d1,m,o,a4,c2,c0,a1,d7.bT,d7.k1,d7.k2,s,e,b6,d7.bU,c,a3,d7.ok,d7.dm,c1,d0,d7.xr,b3,d7.bQ,d7.y1,d,a5,c3,d7.bX,d7.bR,q,d7.bZ,d7.bS,d3,a0)}}
A.cY.prototype={
j(a){return this.a}}
A.e3.prototype={
j(a){return this.a}}
A.cZ.prototype={
j(a){return this.a}}
A.a9.prototype={
n(){var s=A.i(this.a,!1),r=this.b
if(r==null)return s
return s+" "+A.li(r)}}
A.az.prototype={
N(){return"Breakpoint."+this.b}}
A.dD.prototype={
gb2(){var s,r,q,p,o,n=A.a2(t.N,t.X)
for(s=this.a.gJ(),s=s.gu(s);s.m();){r=s.gt()
q=r.a
q=B.c.I(A.cF(q,".","-"))
p=A.dr("[^a-zA-Z0-9_-]+",!0,!1)
q=A.cF(q,p,"-")
p=A.dr("^-+|-+$",!0,!1)
o=A.cF(q,p,"")
q=o.length===0?"style":o
n.i(0,"--"+q,r.b)}return n}}
A.al.prototype={
N(){return"FlintThemeMode."+this.b}}
A.b.prototype={
n(){var s="var(--"+A.lI(A.cF(this.a,".","-")),r=this.b
if(r==null)return s+")"
return s+", "+A.i(r,!1)+")"},
j(a){return this.n()}}
A.cV.prototype={
gaY(){var s,r,q,p,o,n=this,m="surface",l="flint-color.surface",k="surfaceMuted",j="flint-color.surfaceMuted",i="surfaceBorder",h="flint-color.surfaceBorder",g="text",f="flint-color.text",e="muted",d="color.mutedText",c="color.navText",b="color.docsText",a="color.surfaceInverse",a0="color.textInverse",a1=t.N,a2=t.X,a3=A.a2(a1,a2)
for(s=n.b,r=s.gJ(),q=r.$ti,r=new A.a8(r.a(),q.h("a8<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.i(0,"color."+p.a,p.b)}for(r=n.c.gJ(),q=r.$ti,r=new A.a8(r.a(),q.h("a8<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.i(0,"space."+p.a,p.b)}for(r=n.d.gJ(),q=r.$ti,r=new A.a8(r.a(),q.h("a8<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.i(0,"radius."+p.a,p.b)}for(r=n.e.gJ(),q=r.$ti,r=new A.a8(r.a(),q.h("a8<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.i(0,"shadow."+p.a,p.b)}for(r=B.dv.gJ(),q=r.$ti,r=new A.a8(r.a(),q.h("a8<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.i(0,"font."+p.a,p.b)}a3.G(0,B.b)
o=A.a2(a1,a2)
if(s.A(m)&&!a3.A(l)){o.i(0,l,s.k(0,m))
o.i(0,"flint-color.panel",s.k(0,m))}if(s.A(k)&&!a3.A(j)){o.i(0,j,s.k(0,k))
o.i(0,"flint-color.panelMuted",s.k(0,k))}if(s.A(i)&&!a3.A(h)){o.i(0,h,s.k(0,i))
o.i(0,"flint-color.line",s.k(0,i))}if(s.A(g)&&!a3.A(f)){o.i(0,f,s.k(0,g))
o.i(0,"flint-color.ink",s.k(0,g))}if(s.A(e)){if(!a3.A(d))o.i(0,d,s.k(0,e))
if(!a3.A(c))o.i(0,c,s.k(0,e))}if(s.A(g)&&!a3.A(b))o.i(0,b,s.k(0,g))
if(s.A(g)&&!a3.A(a)){o.i(0,a,s.k(0,g))
o.i(0,"color.tooltipBackground",s.k(0,g))}if(s.A(m)&&!a3.A(a0)){o.i(0,a0,s.k(0,m))
o.i(0,"color.tooltipText",s.k(0,m))}a1=A.b8(a3,a1,a2)
a1.G(0,o)
return new A.dD(a1)}}
A.eo.prototype={}
A.Z.prototype={
gcd(){var s=this.a
if(typeof s=="number")return A.w(s)+"%"
return J.C(s)}}
A.aJ.prototype={
gaj(){var s=this.b,r=A.a0(s),q=r.h("K<1,c>"),p=new A.K(s,r.h("c(1)").a(new A.fd()),q).bj(0,q.h("N(aa.E)").a(new A.fe())).C(0,"\n")
if(p.length===0)return""
return"@keyframes "+this.a+" {\n"+p+"\n}"}}
A.fd.prototype={
$1(a){var s
t.fo.a(a)
s=A.i7(a.b.R())
if(s.length===0)return""
return"  "+a.gcd()+" { "+s+"; }"},
$S:27}
A.fe.prototype={
$1(a){return A.t(a).length!==0},
$S:3}
A.f2.prototype={
gaj(){var s,r,q,p,o=this,n=o.b,m=o.c
if(m==null)n=null
else{s=m.c===B.q?m.b:m.a
n=s}s=A.m([],t.s)
if(n!=null)s.push(o.aJ(":root",n.gaY().gb2()))
r=m!=null
if(r)s.push(o.aJ(':root[data-theme="light"], [data-theme="light"]',m.a.gaY().gb2()))
if(r)s.push(o.aJ(':root[data-theme="dark"], [data-theme="dark"]',m.b.gaY().gb2()))
m=o.r
if(m!=null)s.push(o.a2("*",m))
m=o.e
if(m!=null)s.push(o.a2("html",m))
m=o.f
if(m!=null)s.push(o.a2("body",m))
m=o.w
if(m!=null)s.push(o.a2("a",m))
for(m=B.dP.gJ(),r=m.$ti,m=new A.a8(m.a(),r.h("a8<1>")),r=r.c;m.m();){q=m.b
if(q==null)q=r.a(q)
s.push(o.a2(q.a,q.b))}for(m=o.y,r=m.length,p=0;p<m.length;m.length===r||(0,A.hu)(m),++p)s.push(m[p].gaj())
return new A.ac(s,t.h.a(new A.f3()),t.B).C(0,"\n")},
a2(a,b){var s,r=b.R(),q=A.i7(t.G.a(r)),p=A.lM(a,r.k(0,"scrollbar-display"))
if(B.c.I(q).length===0)return p
s=A.m([a+" { "+q+"; }"],t.s)
if(p.length!==0)s.push(p)
return B.a.C(s,"\n")},
aJ(a,b){var s=A.i7(t.G.a(b))
if(B.c.I(s).length===0)return""
return a+" { "+s+"; }"}}
A.f3.prototype={
$1(a){return B.c.I(A.t(a)).length!==0},
$S:3}
A.ho.prototype={
$1(a){var s
t.d.a(a)
if(a.b!=null){s=a.a
s=s!=="_cssText"&&s!=="scrollbar-display"}else s=!1
return s},
$S:5}
A.hp.prototype={
$1(a){var s
t.d.a(a)
s=a.a
return s+": "+A.i(a.b,B.fX.F(0,s))},
$S:4}
A.r.prototype={
n(){var s,r,q,p,o=this,n=o.a
n=A.i(n==null?0:n,!1)
s=o.b
s=A.i(s==null?0:s,!1)
r=o.c
r=A.i(r==null?0:r,!1)
q=o.d
p=A.m([n,s,r,A.i(q==null?0:q,!1)],t.s)
if(B.a.df(p,new A.ea(p)))return B.a.gc_(p)
n=p[0]
s=p[2]
if(n===s&&p[1]===p[3])return n+" "+p[1]
r=p[1]
if(r===p[3])return n+" "+r+" "+s
return B.a.C(p," ")}}
A.ea.prototype={
$1(a){return A.t(a)===B.a.gc_(this.a)},
$S:3}
A.a7.prototype={
j(a){return this.a}}
A.ak.prototype={
n(){var s=this.c
if(s==="none")return"none"
return A.i(this.a,!1)+" "+s+" "+A.i(this.b,!1)},
j(a){return this.n()}}
A.a3.prototype={
n(){var s,r=this
if(r===B.fZ)return"none"
s=A.m([],t.s)
s.push(A.i(0,!1))
s.push(A.i(r.b,!1))
s.push(A.i(r.c,!1))
s.push(A.i(r.d,!1))
s.push(A.i(r.e,!1))
return B.a.C(s," ")}}
A.ao.prototype={
j(a){return this.a}}
A.ff.prototype={
$1(a){return t.dl.a(a).a},
$S:28}
A.fc.prototype={
j(a){return this.a}}
A.cW.prototype={
j(a){return this.a}}
A.e5.prototype={
j(a){return"border-box"}}
A.f4.prototype={
j(a){return"smooth"}}
A.e9.prototype={
j(a){return this.a}}
A.f0.prototype={
j(a){return"auto"}}
A.fh.prototype={
j(a){return"none"}}
A.eb.prototype={
j(a){return"wrap"}}
A.fi.prototype={
j(a){return this.a}}
A.aw.prototype={
j(a){return this.a}}
A.fg.prototype={
$1(a){return t.bc.a(a).a},
$S:29}
A.hI.prototype={
j(a){return this.a}}
A.b1.prototype={
N(){return"Display."+this.b}}
A.cT.prototype={
N(){return"FlexDirection."+this.b}}
A.e0.prototype={
N(){return"AlignItems."+this.b}}
A.c_.prototype={
N(){return"JustifyContent."+this.b}}
A.ca.prototype={
N(){return"Position."+this.b}}
A.bq.prototype={}
A.f6.prototype={}
A.aF.prototype={}
A.T.prototype={}
A.d0.prototype={}
A.eu.prototype={
$1(a){return new A.ag("path",t.fd.a(a).b,B.ai)},
$S:30}
A.bN.prototype={}
A.d1.prototype={}
A.da.prototype={}
A.ds.prototype={}
A.dE.prototype={
N(){return"Tone."+this.b}}
A.e7.prototype={
N(){return"ComponentSize."+this.b}}
A.bJ.prototype={
N(){return"ButtonVariant."+this.b}}
A.en.prototype={
d2(){var s=this.c
if(this.b==null||s==null||s.length===0)return null
return A.lU(A.at(A.d(A.d(v.G.window).localStorage).getItem(s)))},
d3(){var s,r
try{s=A.dY(A.d(A.d(v.G.window).matchMedia("(prefers-color-scheme: dark)")).matches)?B.q:B.B
return s}catch(r){return null}},
bn(a){var s,r=A.R(A.d(v.G.document).documentElement)
if(r!=null)r.setAttribute("data-theme",a.c)
s=this.d
if(s!=null)s.setAttribute("data-theme",a.c)}}
A.cG.prototype={
S(){var s,r,q,p,o,n,m,l=null,k="color.muted",j=[]
for(s=this.y,r=l,q=0;q<20;++q){p=B.d9[q]
o=p.a
n=p.c
if(n!==r){j.push(new A.ag("p",A.aD(B.b,l,new A.l(B.a9,B.bS,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,10,700,l,l,new A.b(k,l),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),B.b,B.b),A.aY(n,B.e)))
r=n}m=o===s?new A.l(new A.r(8,12,8,12),l,l,l,l,l,l,l,B.j,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,13,600,l,l,new A.b("color.primary",l),l,l,l,l,l,l,l,l,l,new A.f("rgba(5, 150, 105, 0.08)"),8,l,new A.ak(1,new A.f("rgba(5, 150, 105, 0.2)"),"solid"),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.a8,l,l,l,l,l):new A.l(B.z,l,l,l,l,l,l,l,B.j,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,13,l,l,l,new A.b(k,l),l,l,l,l,l,l,l,l,l,l,8,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
j.push(A.aB(p.b,B.e,m,"/fullstack/api/"+o,l))}s=A.a(l,l,l,l,l,new A.b("color.panel",l),l,A.ae(new A.b("color.line",l),"solid",1),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,2,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,0,l,l,l,l,l,l,l,B.aa,l,12,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.a7("100%"),l,l,l,l)
p=A.a(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.i,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
return A.q(j,s.Y(p))}}
A.d_.prototype={
S(){var s,r=null,q=A.a(r,r,r,r,r,new A.b("color.panel",r),r,A.ae(new A.b("color.line",r),"solid",1),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,2,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,0,r,r,r,r,r,r,r,B.aa,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new A.a7("100%"),r,r,r,r),p=A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.i,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
q=q.Y(p)
p=[]
for(s=0;s<10;++s)p.push(this.d1(B.cY[s]))
return A.q(p,q)},
d1(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="/fullstack/guides/",b="color.primary",a="rgba(5, 150, 105, 0.08)",a0="color.muted"
t.g4.a(a1)
s=a1.a
r=a1.b
q=a1.c
if(q==null){p=s===e.y?A.a(d,d,d,d,d,new A.f(a),d,A.ae(new A.f("rgba(5, 150, 105, 0.2)"),"solid",1),d,d,d,d,d,d,d,d,d,new A.b(b,d),d,d,B.a8,d,B.j,d,d,d,d,d,d,d,d,d,d,13,600,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.r(8,12,8,12),d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d):A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.b(a0,d),d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,13,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.z,d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
return A.aB(r,B.e,p,c+s,d)}o=e.Q.k(0,s)===!0
p=J.hc(q)
n=p.ai(q,new A.es(e))
m=A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.i,d,d,d,d,d,d,d,d,d,d,d,d,2,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
l=n?600:500
k=n?new A.b(b,d):new A.b(a0,d)
l=A.a(d,B.d,d,d,d,new A.f("rgba(0, 0, 0, 0)"),d,B.at,d,d,d,d,d,d,d,d,d,k,d,d,d,d,B.f,d,d,d,d,d,d,d,d,d,d,13,l,6,d,d,d,d,d,d,B.cU,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.z,d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.a7("100%"),d,d,d,d)
k=A.L(r,A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d))
l=[A.b0(d,[k,A.aQ(B.cx,n?new A.b(b,d):new A.b(a0,d),14)],l,new A.et(e,o,s),B.b,B.t,B.aB)]
if(o){k=A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.i,d,d,d,d,d,d,d,d,d,d,d,d,1,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.r(d,d,d,12),d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
j=[]
for(p=p.gu(q),i=e.y;p.m();){h=p.gt()
g=h.a
f=g===i?new A.l(new A.r(6,12,6,12),d,d,d,d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,12,600,d,d,new A.b(b,d),d,d,d,d,d,d,d,d,d,new A.f(a),6,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.bE,d,d,d,d,d):new A.l(B.c4,d,d,d,d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,12,d,d,d,new A.b(a0,d),d,d,d,d,d,d,d,d,d,d,6,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
j.push(A.aB(h.b,B.e,f,c+g,d))}l.push(A.q(j,k))}return A.q(l,m)}}
A.es.prototype={
$1(a){return t.fz.a(a).a===this.a.y},
$S:31}
A.et.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.L(new A.er(s,this.b,this.c))},
$S:1}
A.er.prototype={
$0(){var s=!this.b
this.a.Q.i(0,this.c,s)
return s},
$S:0}
A.bz.prototype={
S(){var s,r,q,p,o=null,n=$.jQ(),m=$.jC()
m=A.q([A.L("Product Updates",$.jE())],m)
s=$.jD()
n=A.q([A.an([m,A.q([A.L("What's New",$.jF())],s)],B.a6),A.fU("h1","What's New in Flint Dart",o,B.b,B.b,$.jP()),A.dC("Highlights from the latest Flint Dart and Flint UI releases.",$.jT())],n)
s=this.cI()
m=$.jK()
r=A.fU("h3","Next",o,B.b,B.b,$.jN())
q=A.dC("Follow the changelog for complete release history and migration notes.",$.jJ())
p=$.jL()
return new A.cg(this.y,A.q([A.q([n,s,A.q([r,q,A.aB(o,[A.L("Open Changelog",$.jM())],p,"/changelog",o)],m)],B.bn)],B.bu),o)},
cI(){var s,r,q,p,o,n,m,l=null,k=[]
for(s=0;s<19;++s){r=B.cX[s]
q=$.jG()
p=A.aD(B.b,l,$.jI(),B.b,B.b)
o=A.aY(r.b,B.e)
n=A.aD(B.b,l,$.jH(),B.b,B.b)
m=A.aY(r.a,B.e)
k.push(new A.bN("div",A.aD(B.b,l,q,B.b,B.b),A.aY(l,[new A.ag("h2",p,o),new A.ag("p",n,m)])))}return A.q(k,B.br)}}
A.cS.prototype={
gaX(){var s=this.d.k(0,"flashSuccess")
s=s==null?null:J.C(s)
return s==null?"":s},
gaL(){var s=this.d.k(0,"flashError")
s=s==null?null:J.C(s)
return s==null?"":s},
S(){var s,r,q,p=this
if(p.gaX().length===0&&p.gaL().length===0)return A.he("span",[],A.a2(t.N,t.X))
s=$.jV()
r=[]
if(p.gaX().length!==0){q=$.jU()
r.push(A.q([A.dC(p.gaX(),$.ib())],q))}if(p.gaL().length!==0){q=$.jO()
r.push(A.q([A.dC(p.gaL(),$.ib())],q))}return A.q(r,s)}}
A.cX.prototype={
S(){var s=null,r="100%",q="color.line",p="color.muted",o=A.a(s,s,s,s,s,new A.b("color.panel",s),s,s,s,s,s,s,s,A.ae(new A.b(q,s),"solid",1),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.c2,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.a7(r),s,s,s,s),n=A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.f,s,s,s,B.L,s,s,s,s,s,s,s,s,36,s,s,s,s,s,s,s,s,s,s,s,s,s,B.ac,s,s,1152,s,s,s,s,s,s,s,s,s,s,B.ca,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.a7(r),s,s,s,s),m=A.a(s,B.d,s,s,s,new A.f("rgba(16, 185, 129, 0.12)"),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.f,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.o,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,8,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s),l=t.L
l=A.an([A.q([A.an([A.q([A.jc(26)],m),A.q([A.L("Flint Dart",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,16,900,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.L("Full-Stack Dart Framework & Ecosystem",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,11,700,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],B.bQ)],B.by),A.dC("Build production backends, reactive Web UI, typed Dart/Flutter clients, AI agents, and native MCP servers in one unified Dart stack.",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,13,s,s,s,s,s,s,s,s,s,s,s,s,s,s,1.6,B.n,s,s,380,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],B.bP),this.aR("Flint Packages",A.m([B.eh,B.eA,B.ea,B.ef,B.eF,B.eJ,B.f4],l)),this.aR("Updates & Resources",A.m([B.ej,B.ez,B.fp,B.eU,B.fg],l)),this.aR("Community",A.m([B.eS,B.fn,B.eI,B.ev,B.eK],l))],B.bF)
m=A.a(s,B.d,s,s,s,s,s,s,s,s,s,s,s,A.ae(new A.b(q,s),"solid",1),s,s,s,s,s,s,s,s,B.f,s,s,s,s,s,s,B.H,s,s,s,s,s,14,s,s,s,s,s,s,B.w,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.c_,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.a7(r),s,s,s,s)
return A.q([A.q([l,A.q([A.L("Copyright 2026 Flint Dart. Maintained by Eulogia Technologies.",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.an([A.L("v1.6.8",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,600,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.L("\u2022",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,10,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.L("MIT License",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,600,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.L("\u2022",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,10,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.L("Built with Dart",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,600,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],B.a6)],m)],n)],o)},
aR(a,b){var s,r,q,p,o=null
t.gk.a(b)
s=[A.L(a,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b("color.text",o),o,o,o,o,B.j,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.v,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))]
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.hu)(b),++q){p=b[q]
s.push(A.aB(p.b,B.e,new A.l(o,o,o,o,o,o,o,o,B.j,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,13,o,o,o,new A.b("color.muted",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),p.a,o))}return A.q(s,B.bs)}}
A.dl.prototype={
gbr(){var s,r,q
if(!J.W(this.d.k(0,"canWriteBlog"),!0)){s=t.cq.a(A.kp(["admin","contributor"],t.N))
r=B.D.bc("auth.user").k(0,"role")
q=r==null?null:J.C(r)
s=q!=null&&s.F(0,q)}else s=!0
return s},
S(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="/",c="flintDartVersion",b="Fullstack",a="/fullstack",a0="/mcp",a1="/client",a2="/hardware",a3="Overview",a4="Features",a5="pub.dev \u2197",a6="Flint Dart \u2197",a7="color.line",a8="color.panel",a9="color.text",b0="color.muted",b1=A.ae(new A.b(a7,e),"solid",1),b2=A.i(18,!1),b3=A.a(e,e,e,e,e,new A.f("rgba(255, 255, 255, 0.9)"),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),b4=t.f
b3=A.a(e,e,e,e,new A.fc("blur("+b2+")"),new A.b(a8,e),e,e,b1,e,e,e,e,e,e,e,e,e,e,e,A.a(e,e,e,e,e,A.e4(A.m([A.il(90,B.d6),B.X],b4)),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,b3,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.e1,e,e,e,e,e,e,e,e,e,e,e,e,0,e,e,e,e,e,e,e,e,50)
s=f.gV()
r=s!=="ecosystem"
b1=f.d
b2=b1.k(0,c)
q="v"+A.w(b2==null?"1.6.8":b2)
if(s==="fullstack"){b2=b1.k(0,c)
q="v"+A.w(b2==null?"1.6.8":b2)
p=a
o=b
n=B.y}else if(s==="mcp"){b2=b1.k(0,"flintMcpVersion")
q="v"+A.w(b2==null?"0.3.0":b2)
p=a0
o="MCP Server"
n=B.a4}else if(s==="client"){b2=b1.k(0,"flintClientVersion")
q="v"+A.w(b2==null?"0.1.0":b2)
p=a1
o="Client SDK"
n=B.K}else{m="v0.1.0"
if(s==="ai"){q=m
o="AI Engine"
p="/ai"
n=B.a1}else if(s==="hardware"){q=m
p=a2
o="Hardware (R&D)"
n=B.Y}else{p=d
o="Dart Framework"
n=B.y}}b2=A.a(e,B.d,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.f,e,e,e,e,e,e,e,e,e,e,e,e,10,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,0,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)
l=A.a(e,B.d,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.f,e,e,e,e,e,e,e,e,e,e,e,e,12,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)
k=A.Y(new A.f("rgba(56, 189, 248, 0.34)"))
k=A.a(e,B.d,e,e,e,A.e4(A.m([A.il(135,B.dk),new A.b(a8,e)],b4)),e,k,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.f,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,38,e,e,B.o,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new A.b("radius.md",e),e,e,e,e,e,new A.b("shadow.glow",e),e,e,e,e,e,e,e,e,e,e,38,e,e,e,e)
k=A.q([A.jc(30)],k)
b4=A.a(e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.i,e,e,e,e,e,e,e,e,e,e,e,e,2,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)
j=A.a(e,B.d,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.f,e,e,e,e,e,e,e,e,e,e,e,e,6,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)
i=A.L("Flint",A.a(e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new A.b(a9,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,15,800,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e))
h=A.a(e,e,e,e,e,new A.f("rgba(52, 211, 153, 0.12)"),e,A.Y(new A.f("rgba(52, 211, 153, 0.3)")),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.bZ,e,999,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)
j=A.an([i,A.q([A.L(q,B.bC)],h)],j)
b4=[A.aB(e,[k,A.q([j,A.L(o,A.a(e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,r?n:new A.b(b0,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,11,800,e,e,e,e,e,e,e,e,e,e,0.3,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e))],b4)],l,p,e)]
if(r){l=A.a(e,B.d,e,e,e,new A.f("rgba(255, 255, 255, 0.05)"),e,A.Y(new A.b(a7,e)),e,e,e,e,e,e,e,e,e,new A.b(b0,e),e,e,e,e,B.m,e,e,e,e,e,e,e,e,e,e,11,700,4,e,e,e,e,A.a(e,e,e,e,e,new A.f("rgba(255, 255, 255, 0.1)"),e,e,e,e,e,e,e,e,e,e,e,new A.b(a9,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.c3,e,999,e,e,e,e,e,e,A.a(e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.l,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e)
b4.push(A.aB(e,[A.aQ(B.cy,e,12),A.L("Flint Dart",e)],l,d,e))}if(J.W(b1.k(0,"showGuideMenu"),!0))b4.push(f.cK())
if(J.W(b1.k(0,"showApiMenu"),!0))b4.push(f.cm())
b1=A.an(b4,b2)
s=f.gV()
if(s==="fullstack")g=A.m([f.q(a,a3),f.q("/fullstack#features",a4),f.q("/fullstack/guides","Guides"),f.q("/fullstack/api","API"),f.q("/fullstack/whats-new","What's New"),f.q("/fullstack/changelog","Changelog"),f.q(a0,"Flint MCP"),f.q(d,"Home \u2197")],t.Y)
else if(s==="mcp")g=A.m([f.q(a0,a3),f.q("/mcp#quickstart","Quick Start"),f.q("/mcp#oauth","OAuth 2.1"),f.q("/mcp#tools","Tools & OpenAPI"),f.q("https://pub.dev/packages/flint_mcp",a5),f.q(d,a6)],t.Y)
else if(s==="client")g=A.m([f.q(a1,a3),f.q("/client#features",a4),f.q("/client#caching","Caching"),f.q("/client#channels","Real-Time"),f.q("https://pub.dev/packages/flint_client",a5),f.q(d,a6)],t.Y)
else if(s==="ai")g=A.m([f.q("/ai",a3),f.q("/ai#agents","Agents"),f.q("/ai#tools","Tool Policies"),f.q("/ai#chat","Streaming"),f.q("https://pub.dev/packages/flint_ai",a5),f.q(d,a6)],t.Y)
else{b2=t.Y
g=s==="hardware"?A.m([f.q(a2,a3),f.q("/hardware#sensors","Sensors"),f.q("/hardware#statemachine","State Machine"),f.q("/hardware#wokwi","Wokwi Simulator"),f.q("https://pub.dev/packages/flint_hardware",a5),f.q(d,a6)],b2):A.m([f.q(a,b),f.q("/guides","Guides"),f.q("/api","API"),f.q(a0,"MCP"),f.q(a1,"Client"),f.q("/ai","AI"),f.q("/examples","Examples"),f.q("/blog","Blog")],b2)}b1=[A.q([b1,A.an(g,A.a(e,B.d,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.m,e,e,e,e,e,e,e,e,e,e,e,e,6,e,e,e,e,e,e,e,e,e,e,A.a(e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.f,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)),f.cM()],B.bh)]
if(f.e)b1.push(f.cN())
if(f.f)b1.push(f.cJ())
if(f.r)b1.push(f.cl())
return A.q(b1,b3)},
gV(){var s,r="ecosystem",q=this.d,p=q.k(0,"activePillar"),o=p==null?null:J.C(p)
if(o!=null&&o.length!==0)return o
q=q.k(0,"currentPath")
s=q==null?null:J.C(q)
if(s==null)s=""
if(s==="/examples"||B.c.K(s,"/examples/"))return r
if(B.c.K(s,"/fullstack")||B.c.K(s,"/guides")||B.c.K(s,"/api")||B.c.K(s,"/whats-new")||B.c.K(s,"/changelog")||B.c.K(s,"/ui"))return"fullstack"
if(B.c.K(s,"/client"))return"client"
if(B.c.K(s,"/mcp"))return"mcp"
if(B.c.K(s,"/ai"))return"ai"
if(B.c.K(s,"/hardware"))return"hardware"
return r},
cK(){var s=null,r=A.aH(["aria-label",this.f?"Close guide navigation":"Open guide navigation"],t.N,t.X),q=A.Y(new A.f("rgba(52, 211, 153, 0.34)")),p=this.f,o=p?new A.f("rgba(52, 211, 153, 0.16)"):new A.b("color.panel",s)
q=A.a(s,B.d,s,s,s,o,s,q,s,s,s,s,s,s,s,s,s,new A.b("color.primary",s),s,s,B.bL,s,B.l,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.o,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.m,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,B.n,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s)
return A.b0(A.aQ(p?B.G:B.ag,s,17),B.e,q,new A.eR(this),r,B.t,B.u)},
cm(){var s=null,r=A.aH(["aria-label",this.r?"Close API navigation":"Open API navigation"],t.N,t.X),q=A.Y(new A.f("rgba(56, 189, 248, 0.34)")),p=this.r,o=p?new A.f("rgba(14, 165, 233, 0.18)"):new A.b("color.panel",s)
q=A.a(s,B.d,s,s,s,o,s,q,s,s,s,s,s,s,s,s,s,new A.b("color.accent",s),s,s,B.bI,s,B.l,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.o,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.m,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,B.n,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s)
return A.b0(A.aQ(p?B.G:B.af,s,17),B.e,q,new A.eL(this),r,B.t,B.u)},
q(a,b){var s=null,r=A.a(s,s,s,s,s,new A.f("rgba(255, 255, 255, 0.06)"),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return A.aB(b,B.e,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.a3(0,0,3,new A.f("rgba(56, 189, 248, 0.28)")),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,13,700,s,s,s,s,s,r,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.c6,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,new A.aw("all 160ms ease"),s,s,s,s,s,s,s),a,s)},
cM(){var s,r,q,p=this,o=null,n="radius.md",m="rgba(52, 211, 153, 0.34)",l="rgba(52, 211, 153, 0.1)",k="color.primary",j="auth.user",i=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.f,o,o,o,o,o,o,o,o,o,o,o,o,10,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),h=[]
if(p.gbr())h.push(A.aB("Write",B.e,A.a(o,o,o,o,o,new A.f(l),o,A.Y(new A.f(m)),o,o,o,o,o,o,o,o,o,new A.b(k,o),o,o,o,o,B.m,o,o,o,o,o,o,o,o,o,o,13,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.l,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,B.z,o,new A.b(n,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),"/blog/write",o))
h.push(p.d4())
s=p.d
if(J.W(s.k(0,"isAuthenticated"),!0)||B.aC.gdF()!=null){r=A.a(o,B.d,o,o,o,new A.f(l),o,A.Y(new A.f(m)),o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.m,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.f,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,B.ab,o,new A.b("radius.pill",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
q=A.q(B.e,A.a(o,o,o,o,o,new A.f("#6ee7b7"),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,9999,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o))
s=s.k(0,"currentUserLabel")
s=s==null?o:J.C(s)
if(s==null){s=B.D.bc(j).k(0,"name")
s=s==null?o:J.C(s)}if(s==null){s=B.D.bc(j).k(0,"email")
s=s==null?o:J.C(s)}if(s==null)s="Signed in"
h.push(A.q([q,A.L(s,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b(k,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))],r))}h.push(A.aB("GitHub",B.e,A.a(o,o,o,o,o,new A.f("rgba(2, 132, 199, 0.08)"),o,A.Y(new A.f("rgba(2, 132, 199, 0.28)")),o,o,o,o,o,o,o,o,o,new A.b("color.accent",o),o,o,B.bJ,o,o,o,o,o,o,o,o,o,o,o,o,13,800,o,o,o,o,o,A.a(o,o,o,o,o,new A.f("rgba(2, 132, 199, 0.14)"),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.z,o,new A.b(n,o),o,o,o,o,o,o,o,o,o,o,o,o,o,new A.aw("all 160ms ease"),o,o,o,o,o,o,o),"https://github.com/flint-dart/flint_dart","_blank"))
h.push(A.b0("Menu",B.e,A.a(o,o,o,o,o,new A.b("color.panel",o),o,A.Y(new A.f("rgba(51, 65, 85, 0.95)")),o,o,o,o,o,o,o,o,o,new A.b("color.muted",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.m,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,56,o,o,o,o,o,o,o,B.ab,o,new A.b(n,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),new A.eT(p),B.b,B.t,B.u))
return A.an(h,i)},
bK(a){return new A.bw($.hx().a,new A.eZ(a),null,t.ch)},
d4(){return this.bK(!1)},
cN(){var s,r,q,p=this,o=null,n="/fullstack",m="Overview",l="Features",k="Examples",j="/",i="Flint Dart Home",h="/mcp",g="Flint MCP",f="/client",e="Client SDK",d="/ai",c="AI Engine",b="/questions",a="Questions",a0="pub.dev Package",a1="Fullstack Framework",a2="radius.md",a3="color.panel",a4="color.muted",a5="color.line",a6=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.P,o,o,0,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,100),a7=A.he("button",B.e,A.aH(["type","button","aria-label","Close navigation","onClick",new A.eW(p),"style",B.M],t.N,t.X)),a8=A.Y(new A.f("rgba(71, 85, 105, 0.8)")),a9=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.a3(18,44,-28,new A.f("rgba(15, 23, 42, 0.22)")),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
a9=A.a(o,o,o,o,o,new A.b(a3,o),o,a8,o,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.a3(18,54,-24,new A.f("rgba(0, 0, 0, 0.58)")),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,a9,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bX,B.O,new A.b(a2,o),o,12,o,o,o,o,o,o,o,o,o,12,o,o,o,o,new A.a7("min(360px, calc(100% - 24px))"),o,o,o,o)
a8=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.f,o,o,o,o,o,o,o,o,o,o,o,o,12,o,o,o,o,o,o,B.w,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
s=A.L("Navigation",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b("color.text",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,14,900,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))
r=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.f,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
a8=A.an([s,A.an([p.bK(!0),A.b0("Close",B.e,A.a(o,o,o,o,o,new A.b(a3,o),o,A.Y(new A.f("rgba(51, 65, 85, 0.95)")),o,o,o,o,o,o,o,o,o,new A.b(a4,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,58,o,o,o,o,o,o,o,B.c5,o,new A.b(a2,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),new A.eX(p),B.b,B.t,B.u)],r)],a8)
r=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.i,o,o,o,o,o,o,o,o,o,o,o,o,6,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bY,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
s=[]
if(p.gV()==="fullstack")B.a.G(s,[A.L("FLINT FULLSTACK",B.bx),p.l(n,m),p.l("/fullstack#features",l),p.l("/fullstack/guides","Guides"),p.l("/fullstack/api","API Reference"),p.l("/fullstack/whats-new","What's New"),p.l("/fullstack/changelog","Changelog"),p.l("/fullstack/examples",k),A.q(B.e,A.a(o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.A,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),A.L("PACKAGES",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b(a4,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,11,800,o,o,o,o,o,o,o,o,o,o,0.5,o,o,o,B.v,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(j,i),p.l(h,g),p.l(f,e),p.l(d,c),p.l("/blog","Blog"),p.l(b,a)])
else if(p.gV()==="mcp")B.a.G(s,[A.L("FLINT MCP SERVER",B.bD),p.l(h,m),p.l("/mcp#quickstart","Quick Start"),p.l("/mcp#oauth","OAuth 2.1 & PKCE"),p.l("/mcp#tools","Tools & OpenAPI Actions"),p.l("https://pub.dev/packages/flint_mcp",a0),A.q(B.e,A.a(o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.A,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(j,i),p.l(n,a1),p.l(f,e),p.l(d,c)])
else if(p.gV()==="client")B.a.G(s,[A.L("FLINT CLIENT SDK",B.bp),p.l(f,m),p.l("/client#features",l),p.l("/client#caching","Caching"),p.l("/client#channels","Real-Time Channels"),p.l("https://pub.dev/packages/flint_client",a0),A.q(B.e,A.a(o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.A,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(j,i),p.l(n,a1),p.l(h,g),p.l(d,c)])
else if(p.gV()==="ai")B.a.G(s,[A.L("FLINT AI ENGINE",B.bw),p.l(d,m),p.l("/ai#agents","Agents & Workflows"),p.l("/ai#tools","Tool Policies"),p.l("/ai#chat","Streaming Chat"),p.l("https://pub.dev/packages/flint_ai",a0),A.q(B.e,A.a(o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.A,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(j,i),p.l(n,a1),p.l(h,g),p.l(f,e)])
else if(p.gV()==="hardware")B.a.G(s,[A.L("FLINT HARDWARE (R&D)",B.bv),p.l("/hardware",m),p.l("/hardware#sensors","Sensors & IMU"),p.l("/hardware#statemachine","State Machine"),p.l("/hardware#wokwi","Wokwi Simulator"),p.l("https://pub.dev/packages/flint_hardware",a0),A.q(B.e,A.a(o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.A,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(j,i),p.l(n,a1),p.l(h,g),p.l(f,e),p.l(d,c)])
else{q=[p.l(j,"Flint Dart"),p.l(n,"Fullstack"),p.l("/guides","Guides"),p.l("/api","API"),p.l(h,"MCP"),p.l(f,"Client"),p.l(d,"AI"),p.l("/examples",k),p.l("/blog","Blog"),p.l(b,a)]
if(p.gbr())q.push(p.l("/blog/write","Write Blog Post"))
B.a.G(s,q)}return A.q([a7,A.q([a8,A.q(s,r)],a9)],a6)},
cJ(){var s,r,q=null,p="radius.md",o="color.panel",n=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.m,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,B.P,q,q,0,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,100),m=t.N,l=A.he("button",B.e,A.aH(["type","button","aria-label","Close guide navigation","onClick",new A.eO(this),"style",B.M],m,t.X)),k=A.Y(new A.f("rgba(71, 85, 105, 0.8)")),j=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a3(18,44,-28,new A.f("rgba(15, 23, 42, 0.22)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
j=A.a(q,q,q,q,q,new A.b(o,q),q,k,q,q,q,q,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a3(18,54,-24,new A.f("rgba(0, 0, 0, 0.58)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,q,q,j,q,q,q,new A.a7("calc(100vh - 104px)"),q,q,q,q,q,q,q,B.V,q,q,q,B.n,B.O,new A.b(p,q),q,16,q,q,q,q,q,q,q,q,q,82,q,q,q,q,q,q,q,q,q)
k=A.a(q,B.d,q,q,q,q,q,q,A.ae(new A.f("rgba(30, 41, 59, 1)"),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,B.f,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,B.w,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.r(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a(q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.f,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.an([A.aQ(B.ag,B.F,16),A.L("Guides",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,14,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],s)
r=A.a(q,B.d,q,q,q,new A.b(o,q),q,A.Y(new A.f("rgba(51, 65, 85, 0.95)")),q,q,q,q,q,q,q,q,q,new A.b("color.muted",q),q,q,q,q,B.l,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,B.o,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.n,q,new A.b(p,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,q,q)
k=A.an([s,A.b0(A.aQ(B.G,q,16),B.e,r,new A.eP(this),B.dT,B.t,B.u)],k)
r=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.r(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=this.d.k(0,"initialSection")
s=s==null?q:J.C(s)
if(s==null)s="introduction"
m=A.a2(m,t.y)
if(B.a.F(B.dg,s))m.i(0,"start",!0)
if(B.a.F(B.dn,s))m.i(0,"routing",!0)
if(B.a.F(B.dj,s))m.i(0,"middleware",!0)
if(B.a.F(B.d7,s))m.i(0,"auth",!0)
if(B.a.F(B.cV,s))m.i(0,"data",!0)
if(B.a.F(B.d8,s))m.i(0,"ui",!0)
if(B.a.F(B.cW,s))m.i(0,"background",!0)
if(B.a.F(B.d1,s))m.i(0,"reference",!0)
return A.q([l,A.q([k,A.q([new A.d_(s,!0,m,q)],r)],j)],n)},
cl(){var s,r,q=null,p="radius.md",o="color.panel",n=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.m,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,B.P,q,q,0,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,100),m=A.he("button",B.e,A.aH(["type","button","aria-label","Close API navigation","onClick",new A.eI(this),"style",B.M],t.N,t.X)),l=A.Y(new A.f("rgba(71, 85, 105, 0.8)")),k=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a3(18,44,-28,new A.f("rgba(15, 23, 42, 0.22)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
k=A.a(q,q,q,q,q,new A.b(o,q),q,l,q,q,q,q,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a3(18,54,-24,new A.f("rgba(0, 0, 0, 0.58)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,q,q,k,q,q,q,new A.a7("calc(100vh - 104px)"),q,q,q,q,q,q,q,B.V,q,q,q,B.n,B.O,new A.b(p,q),q,16,q,q,q,q,q,q,q,q,q,82,q,q,q,q,q,q,q,q,q)
l=A.a(q,B.d,q,q,q,q,q,q,A.ae(new A.f("rgba(30, 41, 59, 1)"),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,B.f,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,B.w,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.r(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a(q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.f,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.an([A.aQ(B.af,B.J,16),A.L("API",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,14,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],s)
r=A.a(q,B.d,q,q,q,new A.b(o,q),q,A.Y(new A.f("rgba(51, 65, 85, 0.95)")),q,q,q,q,q,q,q,q,q,new A.b("color.muted",q),q,q,q,q,B.l,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,B.o,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.n,q,new A.b(p,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,q,q)
l=A.an([s,A.b0(A.aQ(B.G,q,16),B.e,r,new A.eJ(this),B.dS,B.t,B.u)],l)
r=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.r(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=this.d.k(0,"initialSection")
s=s==null?q:J.C(s)
return A.q([m,A.q([l,A.q([new A.cG(s==null?"flint-class":s,!0,q)],r)],k)],n)},
l(a,b){var s=null
return A.aB(b,B.e,A.a(s,s,s,s,s,new A.b("color.panel",s),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,B.j,s,s,s,s,s,s,s,s,s,s,14,800,s,s,s,s,s,A.a(s,s,s,s,s,new A.f("rgba(255, 255, 255, 0.07)"),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.bR,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),a,s)}}
A.eR.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.L(new A.eQ(s))},
$S:1}
A.eQ.prototype={
$0(){var s=this.a
s.e=!1
s.f=!s.f},
$S:0}
A.eL.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.L(new A.eK(s))},
$S:1}
A.eK.prototype={
$0(){var s=this.a
s.f=s.e=!1
s.r=!s.r},
$S:0}
A.eT.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.L(new A.eS(s))},
$S:1}
A.eS.prototype={
$0(){var s=this.a
s.r=s.f=!1
s.e=!0},
$S:0}
A.eZ.prototype={
$1(a){var s=null,r=t.W.a(a)===B.q,q=r?"Switch to light mode":"Switch to dark mode",p=A.aH(["aria-label",q,"title",q],t.N,t.X),o=this.a,n=o?B.Q:38,m=o?B.a9:B.n,l=A.Y(new A.b("color.line",s)),k=o?8:s
n=A.a(s,B.d,s,s,s,new A.b("color.panel",s),s,l,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,B.l,s,s,s,s,s,s,s,s,s,s,s,s,k,s,s,s,38,A.a(s,s,s,s,s,new A.b("color.panelStrong",s),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.primary",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,B.o,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,m,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,new A.aw("all 160ms ease"),s,s,n,s,s,s,s)
m=[A.aQ(r?B.cv:B.cw,s,17)]
if(o){o=r?"Light mode":"Dark mode"
m.push(A.L(o,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)))}return A.b0(s,m,n,new A.eY(),p,B.t,B.u)},
$S:33}
A.eY.prototype={
$1(a){var s,r,q,p
A.ai(a)
s=$.hx()
r=s.a
q=r.a===B.q?B.B:B.q
r.a=r.$ti.c.a(q)
r.c4()
p=s.c
if(s.b!=null&&p!=null&&p.length!==0)A.d(A.d(v.G.window).localStorage).setItem(p,q.c)
s.bn(q)
return q},
$S:1}
A.eW.prototype={
$1(a){var s=this.a
return s.L(new A.eV(s))},
$S:2}
A.eV.prototype={
$0(){return this.a.e=!1},
$S:0}
A.eX.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.L(new A.eU(s))},
$S:1}
A.eU.prototype={
$0(){return this.a.e=!1},
$S:0}
A.eO.prototype={
$1(a){var s=this.a
return s.L(new A.eN(s))},
$S:2}
A.eN.prototype={
$0(){return this.a.f=!1},
$S:0}
A.eP.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.L(new A.eM(s))},
$S:1}
A.eM.prototype={
$0(){return this.a.f=!1},
$S:0}
A.eI.prototype={
$1(a){var s=this.a
return s.L(new A.eH(s))},
$S:2}
A.eH.prototype={
$0(){return this.a.r=!1},
$S:0}
A.eJ.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.L(new A.eG(s))},
$S:1}
A.eG.prototype={
$0(){return this.a.r=!1},
$S:0}
A.cg.prototype={
aD(a){t.D.a(a)
this.sdA(a.y)
this.z=a.z},
S(){var s=$.jS(),r=this.y
return A.q([new A.dl(r,null),new A.cS(r,null),A.q([this.z],B.bk),new A.cX(null)],s)},
sdA(a){this.y=t.P.a(a)}}
A.hz.prototype={}
A.ft.prototype={}
A.cn.prototype={$ikx:1}
A.fu.prototype={
$1(a){return this.a.$1(A.d(a))},
$S:7}
A.hl.prototype={
$1(a){return new A.bz(t.P.a(a),null)},
$S:34};(function aliases(){var s=J.aS.prototype
s.cg=s.j
s=A.h.prototype
s.bj=s.bd
s=A.S.prototype
s.cf=s.b6
s.ce=s.aZ})();(function installTearOffs(){var s=hunkHelpers._static_1,r=hunkHelpers._static_0,q=hunkHelpers._instance_0u,p=hunkHelpers.installStaticTearOff
s(A,"m_","kG",6)
s(A,"m0","kH",6)
s(A,"m1","kI",6)
r(A,"jb","lR",0)
s(A,"m6","lb",14)
q(A.S.prototype,"gb4","a7",0)
q(A.V.prototype,"gb4","a7",0)
s(A,"i1","mu",36)
q(A.bw.prototype,"gb4","a7",0)
s(A,"jl","lj",37)
p(A,"ms",1,null,["$2$unitlessNumber","$1"],["i",function(a){return A.i(a,!1)}],25,0)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.o,null)
q(A.o,[A.hC,J.d3,A.ce,J.b_,A.I,A.z,A.f5,A.h,A.aI,A.c4,A.ck,A.af,A.ci,A.aC,A.bL,A.aN,A.bd,A.aT,A.fj,A.f_,A.bQ,A.cx,A.O,A.eA,A.c2,A.b7,A.c1,A.bV,A.cr,A.dL,A.dx,A.dW,A.av,A.dQ,A.fN,A.fL,A.dM,A.a8,A.ar,A.dO,A.bb,A.P,A.dN,A.dw,A.dU,A.fl,A.dT,A.cq,A.cN,A.cP,A.fI,A.fs,A.dm,A.ch,A.fv,A.ep,A.y,A.a5,A.dX,A.bx,A.cR,A.e2,A.ec,A.cm,A.dJ,A.u,A.bR,A.cU,A.co,A.du,A.bI,A.f,A.l,A.cY,A.e3,A.cZ,A.a9,A.dD,A.b,A.cV,A.eo,A.Z,A.aJ,A.f2,A.r,A.a7,A.ak,A.a3,A.ao,A.fc,A.cW,A.e5,A.f4,A.e9,A.f0,A.fh,A.eb,A.fi,A.aw,A.hI,A.aF,A.T,A.en,A.hz,A.cn])
q(J.d3,[J.d5,J.bT,J.bX,J.bW,J.bY,J.bU,J.b5])
q(J.bX,[J.aS,J.A,A.bu,A.c7])
q(J.aS,[J.dn,J.ba,J.aR])
r(J.d4,A.ce)
r(J.ev,J.A)
q(J.bU,[J.bS,J.d6])
q(A.I,[A.d9,A.aK,A.d7,A.dG,A.dt,A.dP,A.bZ,A.cJ,A.aE,A.cj,A.dF,A.b9,A.cO])
r(A.by,A.z)
r(A.bK,A.by)
q(A.h,[A.n,A.a_,A.ac,A.cp,A.dK,A.dV,A.bB])
q(A.n,[A.aa,A.b6,A.eB,A.G])
r(A.b2,A.a_)
q(A.aa,[A.K,A.dS])
q(A.aC,[A.bg,A.bA])
q(A.bg,[A.j,A.Q])
r(A.B,A.bA)
q(A.aN,[A.cM,A.cL,A.dB,A.hf,A.hh,A.fp,A.fo,A.fR,A.fE,A.fa,A.fn,A.eD,A.ei,A.ej,A.ee,A.ef,A.eh,A.hn,A.hj,A.hk,A.hs,A.ht,A.fZ,A.h_,A.h0,A.h1,A.h2,A.h5,A.h6,A.fV,A.fW,A.f8,A.fd,A.fe,A.f3,A.ho,A.hp,A.ea,A.ff,A.fg,A.eu,A.es,A.et,A.eR,A.eL,A.eT,A.eZ,A.eY,A.eW,A.eX,A.eO,A.eP,A.eI,A.eJ,A.fu,A.hl])
q(A.cM,[A.e8,A.ew,A.hg,A.fS,A.h3,A.fF,A.eE,A.fJ,A.ed,A.h8,A.fQ,A.e6])
r(A.v,A.bL)
q(A.aT,[A.bM,A.cw])
r(A.br,A.bM)
r(A.c9,A.aK)
q(A.dB,[A.dv,A.bp])
q(A.O,[A.aG,A.dR])
q(A.c7,[A.dc,A.bv])
q(A.bv,[A.cs,A.cu])
r(A.ct,A.cs)
r(A.c5,A.ct)
r(A.cv,A.cu)
r(A.c6,A.cv)
q(A.c5,[A.dd,A.de])
q(A.c6,[A.df,A.dg,A.dh,A.di,A.dj,A.c8,A.dk])
r(A.cy,A.dP)
q(A.cL,[A.fq,A.fr,A.fM,A.fw,A.fA,A.fz,A.fy,A.fx,A.fD,A.fC,A.fB,A.fb,A.fm,A.fY,A.em,A.eg,A.el,A.ek,A.h7,A.f9,A.f7,A.er,A.eQ,A.eK,A.eS,A.eV,A.eU,A.eN,A.eM,A.eH,A.eG])
r(A.cl,A.dO)
r(A.be,A.cw)
r(A.d8,A.bZ)
r(A.ex,A.cN)
q(A.cP,[A.ez,A.ey])
r(A.fH,A.fI)
q(A.aE,[A.cb,A.d2])
q(A.u,[A.S,A.aO,A.b4,A.ag,A.b3])
q(A.S,[A.V,A.cS,A.dl])
q(A.V,[A.bw,A.cG,A.d_,A.bz,A.cX,A.cg])
r(A.dI,A.bI)
r(A.db,A.dI)
q(A.fs,[A.az,A.al,A.b1,A.cT,A.e0,A.c_,A.ca,A.dE,A.e7,A.bJ])
q(A.ag,[A.bq,A.f6,A.d0,A.bN,A.d1,A.da,A.ds])
r(A.ft,A.dw)
s(A.by,A.ci)
s(A.cs,A.z)
s(A.ct,A.af)
s(A.cu,A.z)
s(A.cv,A.af)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{e:"int",E:"double",bn:"num",c:"String",N:"bool",a5:"Null",x:"List",o:"Object",ab:"Map",J:"JSObject"},mangledNames:{},types:["~()","~(o)","~(@)","N(c)","c(y<c,o?>)","N(y<c,o?>)","~(~())","~(J)","a5(J)","a5(@)","a5()","y<c,@>(@,@)","~(o?,o?)","N(u)","@(@)","a5(o,aU)","~(e,@)","a5(@,aU)","N(c?)","@(@,c)","c(y<c,l>)","c(y<al,l>)","c(y<az,l>)","au<~>(bR,e)","au<~>()","c(o?{unitlessNumber:N})","a5(~())","c(Z)","c(ao)","c(aw)","ag(T)","N(+(c,c))","~(c,o?)","bq(al)","bz(ab<c,@>)","@(c)","u(o?)","c(o)","c(c?)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.j&&a.b(c.a)&&b.b(c.b),"2;body,title":(a,b)=>c=>c instanceof A.Q&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.B&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.l_(v.typeUniverse,JSON.parse('{"dn":"aS","ba":"aS","aR":"aS","mC":"bu","d5":{"N":[],"F":[]},"bT":{"F":[]},"bX":{"J":[]},"aS":{"J":[]},"A":{"x":["1"],"n":["1"],"J":[],"h":["1"]},"d4":{"ce":[]},"ev":{"A":["1"],"x":["1"],"n":["1"],"J":[],"h":["1"]},"b_":{"U":["1"]},"bU":{"E":[],"bn":[]},"bS":{"E":[],"e":[],"bn":[],"F":[]},"d6":{"E":[],"bn":[],"F":[]},"b5":{"c":[],"f1":[],"F":[]},"d9":{"I":[]},"bK":{"z":["e"],"ci":["e"],"x":["e"],"n":["e"],"h":["e"],"z.E":"e"},"n":{"h":["1"]},"aa":{"n":["1"],"h":["1"]},"aI":{"U":["1"]},"a_":{"h":["2"],"h.E":"2"},"b2":{"a_":["1","2"],"n":["2"],"h":["2"],"h.E":"2"},"c4":{"U":["2"]},"K":{"aa":["2"],"n":["2"],"h":["2"],"h.E":"2","aa.E":"2"},"ac":{"h":["1"],"h.E":"1"},"ck":{"U":["1"]},"by":{"z":["1"],"ci":["1"],"x":["1"],"n":["1"],"h":["1"]},"j":{"bg":[],"aC":[]},"Q":{"bg":[],"aC":[]},"B":{"bA":[],"aC":[]},"bL":{"ab":["1","2"]},"v":{"bL":["1","2"],"ab":["1","2"]},"cp":{"h":["1"],"h.E":"1"},"bd":{"U":["1"]},"bM":{"aT":["1"],"cf":["1"],"n":["1"],"h":["1"]},"br":{"bM":["1"],"aT":["1"],"cf":["1"],"n":["1"],"h":["1"]},"c9":{"aK":[],"I":[]},"d7":{"I":[]},"dG":{"I":[]},"cx":{"aU":[]},"aN":{"aP":[]},"cL":{"aP":[]},"cM":{"aP":[]},"dB":{"aP":[]},"dv":{"aP":[]},"bp":{"aP":[]},"dt":{"I":[]},"aG":{"O":["1","2"],"ir":["1","2"],"ab":["1","2"],"O.K":"1","O.V":"2"},"b6":{"n":["1"],"h":["1"],"h.E":"1"},"c2":{"U":["1"]},"eB":{"n":["1"],"h":["1"],"h.E":"1"},"b7":{"U":["1"]},"G":{"n":["y<1,2>"],"h":["y<1,2>"],"h.E":"y<1,2>"},"c1":{"U":["y<1,2>"]},"bg":{"aC":[]},"bA":{"aC":[]},"bV":{"ku":[],"f1":[]},"cr":{"cd":[],"bt":[]},"dK":{"h":["cd"],"h.E":"cd"},"dL":{"U":["cd"]},"dx":{"bt":[]},"dV":{"h":["bt"],"h.E":"bt"},"dW":{"U":["bt"]},"bu":{"J":[],"F":[]},"c7":{"J":[]},"dc":{"J":[],"F":[]},"bv":{"am":["1"],"J":[]},"c5":{"z":["E"],"x":["E"],"am":["E"],"n":["E"],"J":[],"h":["E"],"af":["E"]},"c6":{"z":["e"],"x":["e"],"am":["e"],"n":["e"],"J":[],"h":["e"],"af":["e"]},"dd":{"z":["E"],"x":["E"],"am":["E"],"n":["E"],"J":[],"h":["E"],"af":["E"],"F":[],"z.E":"E"},"de":{"z":["E"],"x":["E"],"am":["E"],"n":["E"],"J":[],"h":["E"],"af":["E"],"F":[],"z.E":"E"},"df":{"z":["e"],"x":["e"],"am":["e"],"n":["e"],"J":[],"h":["e"],"af":["e"],"F":[],"z.E":"e"},"dg":{"z":["e"],"x":["e"],"am":["e"],"n":["e"],"J":[],"h":["e"],"af":["e"],"F":[],"z.E":"e"},"dh":{"z":["e"],"x":["e"],"am":["e"],"n":["e"],"J":[],"h":["e"],"af":["e"],"F":[],"z.E":"e"},"di":{"z":["e"],"x":["e"],"am":["e"],"n":["e"],"J":[],"h":["e"],"af":["e"],"F":[],"z.E":"e"},"dj":{"z":["e"],"x":["e"],"am":["e"],"n":["e"],"J":[],"h":["e"],"af":["e"],"F":[],"z.E":"e"},"c8":{"z":["e"],"x":["e"],"am":["e"],"n":["e"],"J":[],"h":["e"],"af":["e"],"F":[],"z.E":"e"},"dk":{"z":["e"],"x":["e"],"am":["e"],"n":["e"],"J":[],"h":["e"],"af":["e"],"F":[],"z.E":"e"},"dP":{"I":[]},"cy":{"aK":[],"I":[]},"a8":{"U":["1"]},"bB":{"h":["1"],"h.E":"1"},"ar":{"I":[]},"cl":{"dO":["1"]},"P":{"au":["1"]},"be":{"aT":["1"],"is":["1"],"cf":["1"],"n":["1"],"h":["1"]},"cq":{"U":["1"]},"z":{"x":["1"],"n":["1"],"h":["1"]},"O":{"ab":["1","2"]},"aT":{"cf":["1"],"n":["1"],"h":["1"]},"cw":{"aT":["1"],"cf":["1"],"n":["1"],"h":["1"]},"dR":{"O":["c","@"],"ab":["c","@"],"O.K":"c","O.V":"@"},"dS":{"aa":["c"],"n":["c"],"h":["c"],"h.E":"c","aa.E":"c"},"bZ":{"I":[]},"d8":{"I":[]},"E":{"bn":[]},"e":{"bn":[]},"x":{"n":["1"],"h":["1"]},"cd":{"bt":[]},"c":{"f1":[]},"cJ":{"I":[]},"aK":{"I":[]},"aE":{"I":[]},"cb":{"I":[]},"d2":{"I":[]},"cj":{"I":[]},"dF":{"I":[]},"b9":{"I":[]},"cO":{"I":[]},"dm":{"I":[]},"ch":{"I":[]},"dX":{"aU":[]},"bx":{"ky":[]},"S":{"u":[]},"V":{"S":[],"u":[]},"ag":{"u":[]},"aO":{"u":[]},"b4":{"u":[]},"b3":{"u":[]},"bw":{"V":["@"],"S":[],"u":[],"V.0":"@"},"db":{"bI":[]},"dI":{"bI":[]},"bq":{"u":[]},"f6":{"u":[]},"d0":{"u":[]},"bN":{"u":[]},"d1":{"u":[]},"da":{"u":[]},"ds":{"u":[]},"cG":{"V":["@"],"S":[],"u":[],"V.0":"@"},"d_":{"V":["@"],"S":[],"u":[],"V.0":"@"},"bz":{"V":["@"],"S":[],"u":[],"V.0":"@"},"cS":{"S":[],"u":[]},"cX":{"V":["@"],"S":[],"u":[],"V.0":"@"},"dl":{"S":[],"u":[]},"cg":{"V":["@"],"S":[],"u":[],"V.0":"@"},"ft":{"dw":["1"]},"cn":{"kx":["1"]},"kg":{"x":["e"],"n":["e"],"h":["e"]},"kE":{"x":["e"],"n":["e"],"h":["e"]},"kD":{"x":["e"],"n":["e"],"h":["e"]},"ke":{"x":["e"],"n":["e"],"h":["e"]},"kB":{"x":["e"],"n":["e"],"h":["e"]},"kf":{"x":["e"],"n":["e"],"h":["e"]},"kC":{"x":["e"],"n":["e"],"h":["e"]},"kc":{"x":["E"],"n":["E"],"h":["E"]},"kd":{"x":["E"],"n":["E"],"h":["E"]}}'))
A.kZ(v.typeUniverse,JSON.parse('{"n":1,"by":1,"bv":1,"cw":1,"cN":2,"cP":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.ad
return{n:s("ar"),q:s("az"),E:s("bK"),J:s("v<c,o?>"),R:s("br<c>"),x:s("l"),r:s("n<@>"),C:s("I"),dH:s("S"),ex:s("S(ab<c,@>)"),w:s("u"),W:s("al"),Z:s("aP"),fd:s("T"),V:s("h<@>"),Y:s("A<u>"),l:s("A<T>"),eO:s("A<J>"),p:s("A<Z>"),f:s("A<o>"),L:s("A<+(c,c)>"),s:s("A<c>"),O:s("A<aJ>"),b:s("A<@>"),dC:s("A<e>"),d4:s("A<c?>"),T:s("bT"),m:s("J"),g:s("aR"),aU:s("am<@>"),fo:s("Z"),U:s("x<u>"),gk:s("x<+(c,c)>"),c:s("x<@>"),ah:s("y<az,l>"),ce:s("y<al,l>"),dv:s("y<c,l>"),t:s("y<c,@>"),d:s("y<c,o?>"),A:s("ab<c,cm>"),P:s("ab<c,@>"),I:s("ab<@,@>"),G:s("ab<c,o?>"),a:s("a5"),K:s("o"),gT:s("mD"),bQ:s("+()"),fz:s("+(c,c)"),g4:s("+(c,c,x<+(c,c)>?)"),cz:s("cd"),cq:s("cf<c>"),D:s("cg"),j:s("aU"),ch:s("bw<al>"),eh:s("V<@>"),N:s("c"),dl:s("ao"),bc:s("aw"),dm:s("F"),eK:s("aK"),ak:s("ba"),B:s("ac<c>"),cp:s("cl<co>"),k:s("cm"),bJ:s("P<co>"),_:s("P<@>"),fJ:s("P<e>"),fl:s("P<S(ab<c,@>)?>"),y:s("N"),al:s("N(o)"),h:s("N(c)"),i:s("E"),z:s("@"),fO:s("@()"),v:s("@(o)"),Q:s("@(o,aU)"),S:s("e"),eH:s("au<a5>?"),an:s("J?"),bM:s("x<@>?"),X:s("o?"),dk:s("c?"),F:s("bb<@,@>?"),e:s("dT?"),u:s("N?"),cD:s("E?"),h6:s("e?"),cg:s("bn?"),g5:s("~()?"),bX:s("~(J)?"),o:s("bn"),H:s("~"),M:s("~()"),cA:s("~(c,@)"),as:s("~(e,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.cP=J.d3.prototype
B.a=J.A.prototype
B.r=J.bS.prototype
B.ah=J.bU.prototype
B.c=J.b5.prototype
B.cQ=J.aR.prototype
B.cR=J.bX.prototype
B.ap=J.dn.prototype
B.S=J.ba.prototype
B.d=new A.e0(2,"center")
B.k=new A.f("transparent")
B.aq=new A.ak(1,B.k,"solid")
B.aN=new A.f("rgba(0, 0, 0, 0)")
B.at=new A.ak(0,B.aN,"solid")
B.ax=new A.az(1024,2,"lg")
B.ay=new A.az(1280,3,"xl")
B.az=new A.az(640,0,"sm")
B.aA=new A.az(768,1,"md")
B.hh=new A.bJ(0,"solid")
B.u=new A.bJ(2,"outline")
B.aB=new A.bJ(3,"ghost")
B.D=new A.db()
B.aC=new A.e2()
B.aD=new A.e5()
B.H=new A.eb()
B.T=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.aE=function() {
  var toStringFunction = Object.prototype.toString;
  function getTag(o) {
    var s = toStringFunction.call(o);
    return s.substring(8, s.length - 1);
  }
  function getUnknownTag(object, tag) {
    if (/^HTML[A-Z].*Element$/.test(tag)) {
      var name = toStringFunction.call(object);
      if (name == "[object Object]") return null;
      return "HTMLElement";
    }
  }
  function getUnknownTagGenericBrowser(object, tag) {
    if (object instanceof HTMLElement) return "HTMLElement";
    return getUnknownTag(object, tag);
  }
  function prototypeForTag(tag) {
    if (typeof window == "undefined") return null;
    if (typeof window[tag] == "undefined") return null;
    var constructor = window[tag];
    if (typeof constructor != "function") return null;
    return constructor.prototype;
  }
  function discriminator(tag) { return null; }
  var isBrowser = typeof HTMLElement == "function";
  return {
    getTag: getTag,
    getUnknownTag: isBrowser ? getUnknownTagGenericBrowser : getUnknownTag,
    prototypeForTag: prototypeForTag,
    discriminator: discriminator };
}
B.aJ=function(getTagFallback) {
  return function(hooks) {
    if (typeof navigator != "object") return hooks;
    var userAgent = navigator.userAgent;
    if (typeof userAgent != "string") return hooks;
    if (userAgent.indexOf("DumpRenderTree") >= 0) return hooks;
    if (userAgent.indexOf("Chrome") >= 0) {
      function confirm(p) {
        return typeof window == "object" && window[p] && window[p].name == p;
      }
      if (confirm("Window") && confirm("HTMLElement")) return hooks;
    }
    hooks.getTag = getTagFallback;
  };
}
B.aF=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.aI=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Firefox") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "GeoGeolocation": "Geolocation",
    "Location": "!Location",
    "WorkerMessageEvent": "MessageEvent",
    "XMLDocument": "!Document"};
  function getTagFirefox(o) {
    var tag = getTag(o);
    return quickMap[tag] || tag;
  }
  hooks.getTag = getTagFirefox;
}
B.aH=function(hooks) {
  if (typeof navigator != "object") return hooks;
  var userAgent = navigator.userAgent;
  if (typeof userAgent != "string") return hooks;
  if (userAgent.indexOf("Trident/") == -1) return hooks;
  var getTag = hooks.getTag;
  var quickMap = {
    "BeforeUnloadEvent": "Event",
    "DataTransfer": "Clipboard",
    "HTMLDDElement": "HTMLElement",
    "HTMLDTElement": "HTMLElement",
    "HTMLPhraseElement": "HTMLElement",
    "Position": "Geoposition"
  };
  function getTagIE(o) {
    var tag = getTag(o);
    var newTag = quickMap[tag];
    if (newTag) return newTag;
    if (tag == "Object") {
      if (window.DataView && (o instanceof window.DataView)) return "DataView";
    }
    return tag;
  }
  function prototypeForTagIE(tag) {
    var constructor = window[tag];
    if (constructor == null) return null;
    return constructor.prototype;
  }
  hooks.getTag = getTagIE;
  hooks.prototypeForTag = prototypeForTagIE;
}
B.aG=function(hooks) {
  var getTag = hooks.getTag;
  var prototypeForTag = hooks.prototypeForTag;
  function getTagFixed(o) {
    var tag = getTag(o);
    if (tag == "Document") {
      if (!!o.xmlVersion) return "!Document";
      return "!HTMLDocument";
    }
    return tag;
  }
  function prototypeForTagFixed(tag) {
    if (tag == "Document") return null;
    return prototypeForTag(tag);
  }
  hooks.getTag = getTagFixed;
  hooks.prototypeForTag = prototypeForTagFixed;
}
B.U=function(hooks) { return hooks; }

B.C=new A.ex()
B.aK=new A.dm()
B.V=new A.f0()
B.aL=new A.f4()
B.I=new A.f5()
B.W=new A.fh()
B.p=new A.fl()
B.E=new A.dX()
B.y=new A.f("#34d399")
B.X=new A.f("rgba(5, 7, 13, 0.94)")
B.Y=new A.f("#f97316")
B.F=new A.f("#a7f3d0")
B.J=new A.f("#bae6fd")
B.a1=new A.f("#a78bfa")
B.K=new A.f("#38bdf8")
B.a4=new A.f("#10b981")
B.bf=new A.e7(2,"md")
B.bg=new A.e9("pointer")
B.bT=new A.r(14,20,14,20)
B.x=new A.a7("100%")
B.f=new A.b1("flex",3,"flex")
B.w=new A.c_("space-between",5,"between")
B.bU=new A.r(14,36,14,36)
B.bH=new A.l(B.bU,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bV=new A.r(14,56,14,56)
B.bq=new A.l(B.bV,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bW=new A.r(14,80,14,80)
B.bo=new A.l(B.bW,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bh=new A.l(B.bT,null,B.x,null,null,B.x,null,null,B.f,16,B.d,null,B.w,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.bH,B.bq,B.bo,null)
B.bi=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.a2=new A.f("rgba(52, 211, 153, 0.1)")
B.aU=new A.f("rgba(52, 211, 153, 0.4)")
B.av=new A.ak(1,B.aU,"solid")
B.bj=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.a2,null,null,B.av,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.L=new A.cT("column",2,"column")
B.bk=new A.l(null,null,B.x,null,null,null,null,null,B.f,null,B.d,null,null,null,B.L,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.a3=new A.f("rgba(56, 189, 248, 0.1)")
B.aY=new A.f("rgba(56, 189, 248, 0.3)")
B.ar=new A.ak(1,B.aY,"solid")
B.bm=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,null,null,B.ar,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aZ=new A.f("rgba(56, 189, 248, 0.4)")
B.as=new A.ak(1,B.aZ,"solid")
B.bl=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.a3,null,null,B.as,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.c1=new A.r(48,16,48,16)
B.Q=new A.a7("auto")
B.ac=new A.r(null,B.Q,null,B.Q)
B.bn=new A.l(B.c1,B.ac,B.x,null,null,1152,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.v=new A.r(null,null,4,null)
B.bp=new A.l(null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.K,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.c0=new A.r(32,null,null,null)
B.i=new A.b1("grid",5,"grid")
B.br=new A.l(null,B.c0,null,null,null,null,null,null,B.i,16,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bs=new A.l(null,null,null,null,150,null,null,null,B.i,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bt=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"scale(1)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.o=new A.c_("center",2,"center")
B.bu=new A.l(null,null,B.x,null,null,null,null,null,B.f,null,null,null,B.o,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bv=new A.l(null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.Y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bw=new A.l(null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.a1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bx=new A.l(null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.by=new A.l(null,null,null,null,null,null,null,null,B.f,12,B.d,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.c7=new A.r(null,12,null,12)
B.bz=new A.l(B.c7,null,null,null,null,null,34,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bA=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(16px)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bB=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bC=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,10,800,null,null,B.y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.a6=new A.l(null,null,null,null,null,null,null,null,B.f,12,B.d,null,null,null,null,B.H,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bD=new A.l(null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.a4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.a5=new A.f("rgba(52, 211, 153, 0.08)")
B.bE=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,B.a5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bF=new A.l(null,null,null,null,null,null,null,null,B.f,36,null,null,B.w,null,null,B.H,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cb=new A.r(null,8,null,8)
B.bG=new A.l(B.cb,null,null,null,null,null,28,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.a7=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(0)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.Z=new A.f("rgba(15, 23, 42, 0.72)")
B.bI=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.J,null,null,null,null,null,null,null,null,null,B.Z,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aV=new A.f("rgba(52, 211, 153, 0.2)")
B.aw=new A.ak(1,B.aV,"solid")
B.a8=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,B.a2,null,null,B.aw,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.b_=new A.f("rgba(14, 165, 233, 0.1)")
B.b4=new A.f("rgba(56, 189, 248, 0.32)")
B.au=new A.ak(1,B.b4,"solid")
B.bJ=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.J,null,null,null,null,null,null,null,null,null,B.b_,null,null,B.au,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bK=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"scale(0.95)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bL=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.F,null,null,null,null,null,null,null,null,null,B.Z,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.c9=new A.r(null,18,null,18)
B.bM=new A.l(B.c9,null,null,null,null,null,46,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.c8=new A.r(null,14,null,14)
B.bN=new A.l(B.c8,null,null,null,null,null,40,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bO=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(-16px)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bP=new A.l(null,null,null,null,260,380,null,null,B.i,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bQ=new A.l(null,null,null,null,null,null,null,null,B.i,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.j=new A.b1("block",0,"block")
B.l=new A.b1("inline-flex",4,"inlineFlex")
B.m=new A.b1("none",6,"none")
B.n=new A.r(0,0,0,0)
B.a9=new A.r(0,12,0,12)
B.bR=new A.r(11,12,11,12)
B.bS=new A.r(12,null,4,null)
B.aa=new A.r(16,16,16,16)
B.bX=new A.r(18,18,18,18)
B.bY=new A.r(18,null,null,null)
B.bZ=new A.r(1,5,1,5)
B.c_=new A.r(20,null,20,null)
B.c2=new A.r(48,null,0,null)
B.c3=new A.r(4,8,4,8)
B.c4=new A.r(6,12,6,12)
B.c5=new A.r(6,8,6,8)
B.ab=new A.r(7,10,7,10)
B.c6=new A.r(8,10,8,10)
B.z=new A.r(8,12,8,12)
B.A=new A.r(8,null,8,null)
B.ca=new A.r(null,20,null,20)
B.cc=new A.cT("row",0,"row")
B.q=new A.al("dark",1,"dark")
B.B=new A.al("light",0,"light")
B.am={bg:0,text:1,muted:2,panel:3,panelStrong:4,line:5,primary:6,accent:7,warning:8}
B.b9=new A.f("#f8fafc")
B.a_=new A.f("#0f172a")
B.aX=new A.f("#475569")
B.a0=new A.f("#ffffff")
B.b2=new A.f("#f1f5f9")
B.b3=new A.f("rgba(148, 163, 184, 0.42)")
B.aQ=new A.f("#059669")
B.bb=new A.f("#0284c7")
B.aM=new A.f("#b45309")
B.dR=new A.v(B.am,[B.b9,B.a_,B.aX,B.a0,B.b2,B.b3,B.aQ,B.bb,B.aM],t.J)
B.dY={pageX:0,sectionY:1}
B.h4=new A.a7("min(1152px, calc(100% - 32px))")
B.ak=new A.v(B.dY,[B.h4,64],t.J)
B.dX={md:0,pill:1}
B.aj=new A.v(B.dX,[8,9999],t.J)
B.ao={sm:0,glow:1}
B.aP=new A.f("rgba(15, 23, 42, 0.18)")
B.h2=new A.a3(14,34,-24,B.aP)
B.b1=new A.f("rgba(2, 132, 199, 0.2)")
B.h0=new A.a3(18,54,-30,B.b1)
B.dx=new A.v(B.ao,[B.h2,B.h0],t.J)
B.e_={sans:0,mono:1}
B.cg=new A.cW('Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif')
B.ch=new A.cW('ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace')
B.dv=new A.v(B.e_,[B.cg,B.ch],t.J)
B.N={}
B.b=new A.v(B.N,[],t.J)
B.hj=new A.dD(B.b)
B.cf=new A.cV(B.dR,B.ak,B.aj,B.dx)
B.aW=new A.f("#05070d")
B.ba=new A.f("#a8b3c5")
B.bc=new A.f("#111827")
B.aO=new A.f("rgba(51, 65, 85, 0.82)")
B.aS=new A.f("#f59e0b")
B.dQ=new A.v(B.am,[B.aW,B.a0,B.ba,B.a_,B.bc,B.aO,B.y,B.K,B.aS],t.J)
B.aR=new A.f("rgba(2, 6, 23, 0.42)")
B.h_=new A.a3(14,34,-24,B.aR)
B.b5=new A.f("rgba(56, 189, 248, 0.42)")
B.h1=new A.a3(18,54,-30,B.b5)
B.dw=new A.v(B.ao,[B.h_,B.h1],t.J)
B.ce=new A.cV(B.dQ,B.ak,B.aj,B.dw)
B.cd=new A.eo(B.cf,B.ce,B.q)
B.ad=new A.cZ("88% 8%")
B.ae=new A.cZ("18% 0%")
B.h={d:0}
B.dH=new A.v(B.h,["M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z"],t.J)
B.cH=new A.T(B.dH)
B.dL=new A.v(B.h,["M12 2V3.5M12 20.5V22M19.0708 19.0713L18.0101 18.0106M5.98926 5.98926L4.9286 4.9286M22 12H20.5M3.5 12H2M19.0713 4.92871L18.0106 5.98937M5.98975 18.0107L4.92909 19.0714"],t.J)
B.cL=new A.T(B.dL)
B.dl=s([B.cH,B.cL],t.l)
B.cv=new A.aF("sun03",B.dl)
B.dD=new A.v(B.h,["M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"],t.J)
B.cD=new A.T(B.dD)
B.dF=new A.v(B.h,["M12 22C15.3137 22 18 17.5228 18 12C18 6.47715 15.3137 2 12 2"],t.J)
B.cF=new A.T(B.dF)
B.dK=new A.v(B.h,["M10 14.5C10 15.3284 9.32843 16 8.5 16C7.67157 16 7 15.3284 7 14.5C7 13.6716 7.67157 13 8.5 13C9.32843 13 10 13.6716 10 14.5Z"],t.J)
B.cK=new A.T(B.dK)
B.dM=new A.v(B.h,["M11.125 7H11M11.25 7C11.25 7.13807 11.1381 7.25 11 7.25C10.8619 7.25 10.75 7.13807 10.75 7C10.75 6.86193 10.8619 6.75 11 6.75C11.1381 6.75 11.25 6.86193 11.25 7Z"],t.J)
B.cM=new A.T(B.dM)
B.dp=s([B.cD,B.cF,B.cK,B.cM],t.l)
B.cw=new A.aF("moon",B.dp)
B.dI=new A.v(B.h,["M8 17H16"],t.J)
B.cI=new A.T(B.dI)
B.dN=new A.v(B.h,["M8 13H12"],t.J)
B.cN=new A.T(B.dN)
B.dJ=new A.v(B.h,["M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z"],t.J)
B.cJ=new A.T(B.dJ)
B.df=s([B.cI,B.cN,B.cJ],t.l)
B.af=new A.aF("file02",B.df)
B.dO=new A.v(B.h,["M15.5 7H8.5M12.499 11H8.49902"],t.J)
B.cO=new A.T(B.dO)
B.dE=new A.v(B.h,["M20 22H6C4.89543 22 4 21.1046 4 20M4 20C4 18.8954 4.89543 18 6 18H20V6C20 4.11438 20 3.17157 19.4142 2.58579C18.8284 2 17.8856 2 16 2H10C7.17157 2 5.75736 2 4.87868 2.87868C4 3.75736 4 5.17157 4 8V20Z"],t.J)
B.cE=new A.T(B.dE)
B.dG=new A.v(B.h,["M19.5 18C19.5 18 18.5 18.7628 18.5 20C18.5 21.2372 19.5 22 19.5 22"],t.J)
B.cG=new A.T(B.dG)
B.d2=s([B.cO,B.cE,B.cG],t.l)
B.ag=new A.aF("book02",B.d2)
B.dC=new A.v(B.h,["M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9"],t.J)
B.cC=new A.T(B.dC)
B.d0=s([B.cC],t.l)
B.cx=new A.aF("chevronDown",B.d0)
B.dz=new A.v(B.h,["M18 6L12 12M12 12L6 18M12 12L18 18M12 12L6 6"],t.J)
B.cz=new A.T(B.dz)
B.d_=s([B.cz],t.l)
B.G=new A.aF("x",B.d_)
B.dA=new A.v(B.h,["M5.5 12.002H19"],t.J)
B.cA=new A.T(B.dA)
B.dB=new A.v(B.h,["M10.9999 18.002C10.9999 18.002 4.99998 13.583 4.99997 12.0019C4.99996 10.4208 11 6.00195 11 6.00195"],t.J)
B.cB=new A.T(B.dB)
B.dt=s([B.cA,B.cB],t.l)
B.cy=new A.aF("arrowLeft02",B.dt)
B.cS=new A.ey(null)
B.cT=new A.ez(null)
B.cU=new A.c_("flex-start",0,"start")
B.cV=s(["models","models-and-database","database","database-api","orm","orm-query","orm-relations","table-sync","seeders","cache","storage"],t.s)
B.cW=s(["websockets","jobs-and-workers","isolate","isolate-tasks","logging"],t.s)
B.ec=new A.Q("Flint Dart now sanitizes res.page() props before embedding them in the browser payload, including DateTime, Uri, enum values, models, maps, iterables, and objects with toJson() or toMap().","JSON-Safe Flint Page Props")
B.ep=new A.Q("Flint UI now replaces child components by default during parent rebuilds, so constructor-provided values stay current without requiring updateFrom for ordinary display components.","Fresh Child Component Values")
B.eo=new A.Q("StatefulComponent and StatelessComponent make lifecycle intent clear. Component remains backwards-compatible, while components that must survive parent rebuilds can opt in with preserveState.","Explicit Component Lifecycle Bases")
B.eu=new A.Q("The docs app now targets hosted pub.dev versions of flint_dart and flint_ui, keeping deployment independent of GitHub package overrides.","Hosted Package Deployment")
B.eq=new A.Q("Flint UI now lets docs pages and app screens be built with Dart components, state, events, and inline DartStyle without leaving the Dart ecosystem.","Flint UI Components")
B.f9=new A.Q("Docs now show a cleaner project shape with controllers, models, routes, UI pages, shared layouts, and reusable components organized in predictable folders.","Clear App Folder Structure")
B.eX=new A.Q("Column(renamedFrom: ...) lets migrations rename existing columns without dropping user data, with warnings for risky case-only renames.","Safer Column Renames")
B.eY=new A.Q("Schema columns now support comment metadata and MySQL-only after placement for cleaner migrated tables.","Column Comments & Placement")
B.eQ=new A.Q("app.controller(...) gives route groups a concise, request-scoped controller API while still creating a fresh controller for every request.","Cleaner Controller Routes")
B.es=new A.Q("Auth.verifyPasswordResetCode(...) lets apps validate reset codes before changing a password, and resetPasswordWithCode(...) now shares the same verification logic.","Password Reset Code Checks")
B.fm=new A.Q("AuthVerification.verifyPasswordResetCode(...) keeps extension-based auth flows aligned with the new core reset-code verifier.","Auth Verification Wrapper")
B.e5=new A.Q("Exception middleware regression coverage now includes awaited async handlers that throw AuthException.","Async Auth Errors Covered")
B.eg=new A.Q("validate(), input(), allInput(), and rawBody() now cover JSON, forms, multipart fields, files, query params, and route params through one request API.","Unified Request Input")
B.ek=new A.Q("WebSocket rooms are now isolated by path, with explicit cross-namespace helpers like emitToRoomIn(...) and emitToNamespace(...).","WebSocket Namespaces")
B.eD=new A.Q("emit(...) and sendJson(...) now normalize values like DateTime, collections, exceptions, and objects with toMap() or toJson() before encoding.","Safer WebSocket Payloads")
B.fk=new A.Q("Generated docs now include app.websocket(...) handshake routes with 101 Switching Protocols and Flint-specific metadata.","Swagger Knows WebSockets")
B.eE=new A.Q("The docs now emphasize lib/config/seeder_registry.dart as the canonical entry point for flint --db-seed.","Seeder Registry First")
B.e6=new A.Q("orWhere(...) now compiles consistently across select, update, delete, and model helpers, and all() preserves any query filters you chained before it.","ORM Query Fixes")
B.e7=new A.Q("All core docs now use (Context ctx) examples for better autocomplete and consistency.","Context-First Docs")
B.cX=s([B.ec,B.ep,B.eo,B.eu,B.eq,B.f9,B.eX,B.eY,B.eQ,B.es,B.fm,B.e5,B.eg,B.ek,B.eD,B.fk,B.eE,B.e6,B.e7],A.ad("A<+body,title(c,c)>"))
B.fu=new A.B("flint-story","Flint Story",null)
B.ew=new A.j("flint-vs-jaspr","Flint vs Jaspr")
B.dm=s([B.ew],t.L)
B.fK=new A.B("comparisons","Comparisons",B.dm)
B.eW=new A.j("introduction","Introduction")
B.et=new A.j("getting-started","Getting Started")
B.eV=new A.j("installation","Install")
B.f6=new A.j("create-run","Create & Run")
B.eM=new A.j("cli","CLI")
B.e2=new A.j("project-structure","Project Structure")
B.eR=new A.j("building-a-feature","Building A Feature")
B.ei=new A.j("common-patterns","Common Patterns")
B.fh=new A.j("testing","Testing")
B.dq=s([B.eW,B.et,B.eV,B.f6,B.eM,B.e2,B.eR,B.ei,B.fh],t.L)
B.fW=new A.B("start","Start",B.dq)
B.fa=new A.j("routing","Overview")
B.fs=new A.j("route-params","Route Params")
B.eZ=new A.j("query-params","Query Params")
B.fj=new A.j("request-response","Request & Response")
B.eC=new A.j("request-body","Request Body")
B.f0=new A.j("file-uploads","File Uploads")
B.fb=new A.j("route-groups","Route Groups")
B.de=s([B.fa,B.fs,B.eZ,B.fj,B.eC,B.f0,B.fb],t.L)
B.fB=new A.B("routing","Routing",B.de)
B.f2=new A.j("middleware","Overview")
B.e4=new A.j("validation","Input Validation")
B.dr=s([B.f2,B.e4],t.L)
B.fI=new A.B("middleware","Middleware",B.dr)
B.eH=new A.j("authentication","Overview")
B.eB=new A.j("sessions","Sessions & Cookies")
B.e9=new A.j("sessions-and-cookies","Session Details")
B.fd=new A.j("security","Security")
B.f7=new A.j("security-and-utilities","Security Utilities")
B.fq=new A.j("errors","Errors & Exceptions")
B.en=new A.j("helpers","Helpers & Utils")
B.da=s([B.eH,B.eB,B.e9,B.fd,B.f7,B.fq,B.en],t.L)
B.fA=new A.B("authentication","Auth & Security",B.da)
B.f3=new A.j("models","Overview")
B.el=new A.j("models-and-database","Models And Database")
B.eO=new A.j("database","Database")
B.fc=new A.j("database-api","Database API")
B.f5=new A.j("orm","ORM")
B.ee=new A.j("orm-query","Query")
B.e3=new A.j("orm-relations","Relations")
B.eN=new A.j("table-sync","Table Sync")
B.fe=new A.j("seeders","Seeders")
B.eL=new A.j("cache","Caching")
B.ff=new A.j("storage","Storage")
B.dh=s([B.f3,B.el,B.eO,B.fc,B.f5,B.ee,B.e3,B.eN,B.fe,B.eL,B.ff],t.L)
B.fy=new A.B("data","Data",B.dh)
B.eb=new A.j("build-and-rendering","Build & Rendering")
B.ex=new A.j("frontend-ui","Frontend UI")
B.f8=new A.j("ui-widgets","UI Widgets & State")
B.fl=new A.j("views","Views")
B.ed=new A.j("templates","Template Engine")
B.ey=new A.j("theme-mode","Light & Dark Mode")
B.cZ=s([B.eb,B.ex,B.f8,B.fl,B.ed,B.ey],t.L)
B.fx=new A.B("ui","Web UI",B.cZ)
B.fo=new A.j("websockets","WebSockets")
B.fi=new A.j("jobs-and-workers","Jobs & Workers")
B.e8=new A.j("isolate","Isolate Tasks")
B.er=new A.j("isolate-tasks","Isolate Details")
B.f_=new A.j("logging","Logging")
B.db=s([B.fo,B.fi,B.e8,B.er,B.f_],t.L)
B.fT=new A.B("background","Realtime & Workers",B.db)
B.eG=new A.j("architecture","Architecture")
B.f1=new A.j("mail","Mail")
B.fr=new A.j("ai","AI Runtime")
B.em=new A.j("swagger-docs","Swagger Docs")
B.eT=new A.j("swagger-and-api-docs","Swagger Details")
B.eP=new A.j("deployment","Deployment")
B.d5=s([B.eG,B.f1,B.fr,B.em,B.eT,B.eP],t.L)
B.fO=new A.B("reference","Reference",B.d5)
B.cY=s([B.fu,B.fK,B.fW,B.fB,B.fI,B.fA,B.fy,B.fx,B.fT,B.fO],A.ad("A<+(c,c,x<+(c,c)>?)>"))
B.d1=s(["mail","ai","swagger-docs","swagger-and-api-docs","deployment"],t.s)
B.aT=new A.f("rgba(16, 185, 129, 0.12)")
B.ci=new A.a9(B.aT,null)
B.cl=new A.a9(B.k,30)
B.d3=s([B.ci,B.cl],t.f)
B.b0=new A.f("rgba(14, 165, 233, 0.14)")
B.cr=new A.a9(B.b0,null)
B.cn=new A.a9(B.k,34)
B.d4=s([B.cr,B.cn],t.f)
B.b6=new A.f("rgba(56, 189, 248, 0.08)")
B.co=new A.a9(B.b6,null)
B.cs=new A.a9(B.a5,null)
B.cj=new A.a9(B.X,null)
B.d6=s([B.co,B.cs,B.cj],t.f)
B.d7=s(["authentication","sessions","sessions-and-cookies","security","security-and-utilities","errors","helpers"],t.s)
B.d8=s(["build-and-rendering","frontend-ui","ui-widgets","views","templates","theme-mode"],t.s)
B.fC=new A.B("flint-class","Flint Class","Core Framework")
B.fD=new A.B("request","Request","Core Framework")
B.fQ=new A.B("response","Response","Core Framework")
B.ft=new A.B("router","Router","Core Framework")
B.fJ=new A.B("middleware","Middleware","Core Framework")
B.fN=new A.B("model","Model","Database")
B.fv=new A.B("query-builder","Query Builder","Database")
B.fM=new A.B("migration","Migration","Database")
B.fR=new A.B("schema","Schema","Database")
B.fG=new A.B("auth","Auth Manager","Authentication")
B.fF=new A.B("guards","Auth Guards","Authentication")
B.fz=new A.B("providers","Auth Providers","Authentication")
B.fP=new A.B("components","Components","Flint UI")
B.fw=new A.B("layout","Layout","Flint UI")
B.fH=new A.B("forms","Forms","Flint UI")
B.fE=new A.B("cache","Cache","Utilities")
B.fS=new A.B("session","Session","Utilities")
B.fU=new A.B("storage","Storage","Utilities")
B.fL=new A.B("mail","Mail","Utilities")
B.fV=new A.B("validation","Validation","Utilities")
B.d9=s([B.fC,B.fD,B.fQ,B.ft,B.fJ,B.fN,B.fv,B.fM,B.fR,B.fG,B.fF,B.fz,B.fP,B.fw,B.fH,B.fE,B.fS,B.fU,B.fL,B.fV],A.ad("A<+(c,c,c)>"))
B.dd=s([],A.ad("A<~(cU)>"))
B.ai=s([],t.Y)
B.hi=s([],t.O)
B.dc=s([],A.ad("A<mF>"))
B.e=s([],A.ad("A<o?>"))
B.dg=s(["introduction","getting-started","installation","create-run","cli","project-structure","building-a-feature","common-patterns","testing"],t.s)
B.b7=new A.f("rgba(56, 189, 248, 0.16)")
B.cp=new A.a9(B.b7,null)
B.cm=new A.a9(B.k,32)
B.di=s([B.cp,B.cm],t.f)
B.dj=s(["middleware","validation"],t.s)
B.b8=new A.f("rgba(56, 189, 248, 0.24)")
B.cq=new A.a9(B.b8,null)
B.bd=new A.f("rgba(52, 211, 153, 0.18)")
B.ct=new A.a9(B.bd,null)
B.dk=s([B.cq,B.ct],t.f)
B.dn=s(["routing","route-params","query-params","request-response","request-body","file-uploads","route-groups"],t.s)
B.be=new A.f("rgba(52, 211, 153, 0.12)")
B.cu=new A.a9(B.be,null)
B.ck=new A.a9(B.k,28)
B.ds=s([B.cu,B.ck],t.f)
B.dZ={display:0,"max-width":1}
B.du=new A.v(B.dZ,["block","100%"],t.J)
B.dV={display:0,"flex-direction":1}
B.dy=new A.v(B.dV,["flex","row"],t.J)
B.dP=new A.v(B.N,[],A.ad("v<c,l>"))
B.al=new A.v(B.N,[],A.ad("v<c,@>"))
B.dU={position:0,inset:1,display:2,width:3,height:4,padding:5,margin:6,border:7,"border-radius":8,background:9,appearance:10,cursor:11}
B.M=new A.v(B.dU,["absolute","0","block","100%","100%","0","0","0","0","rgba(2, 6, 23, 0.78)","none","pointer"],A.ad("v<c,c>"))
B.an={"aria-label":0}
B.dS=new A.v(B.an,["Close API navigation"],t.J)
B.dT=new A.v(B.an,["Close guide navigation"],t.J)
B.O=new A.ca("absolute",2,"absolute")
B.P=new A.ca("fixed",3,"fixed")
B.e1=new A.ca("sticky",4,"sticky")
B.ea=new A.j("/client","Flint Client SDK")
B.ef=new A.j("/ai","Flint AI Engine")
B.eh=new A.j("/fullstack","Flint Dart (Fullstack)")
B.ej=new A.j("/fullstack/whats-new","What's New")
B.ev=new A.j("https://github.com/flint-dart/flint_dart/discussions","Discussions")
B.ez=new A.j("/fullstack/changelog","Fullstack Changelog")
B.eA=new A.j("/mcp","Flint MCP Server")
B.eF=new A.j("/examples","Examples")
B.eI=new A.j("https://github.com/flint-dart/flint_dart/issues","Issues")
B.eJ=new A.j("/fullstack/guides","Guides")
B.eK=new A.j("https://github.com/flint-dart/flint_dart/pulls","Pull requests")
B.eS=new A.j("/showcase","Built with Flint")
B.eU=new A.j("/blog","Blog")
B.f4=new A.j("/fullstack/api","API Reference")
B.fg=new A.j("/dart","Dart Lessons")
B.fn=new A.j("/showcase/submit","Submit a build")
B.fp=new A.j("/questions","Questions")
B.e0={flex:0,"flex-grow":1,"flex-shrink":2,"font-weight":3,"line-height":4,opacity:5,"z-index":6}
B.fX=new A.br(B.e0,7,t.R)
B.dW={svg:0,path:1,line:2,polyline:3,polygon:4,circle:5,rect:6,ellipse:7,title:8,g:9}
B.fY=new A.br(B.dW,10,t.R)
B.fZ=new A.a3(1,0,0,B.k)
B.h3=new A.a7("100vh")
B.t=new A.dE(0,"neutral")
B.hk=new A.dE(1,"primary")
B.R=new A.fi("ease")
B.h5=A.ax("my")
B.h6=A.ax("mz")
B.h7=A.ax("kc")
B.h8=A.ax("kd")
B.h9=A.ax("ke")
B.ha=A.ax("kf")
B.hb=A.ax("kg")
B.hc=A.ax("o")
B.hd=A.ax("kB")
B.he=A.ax("kC")
B.hf=A.ax("kD")
B.hg=A.ax("kE")})();(function staticFields(){$.fG=null
$.aq=A.m([],t.f)
$.iw=null
$.ie=null
$.id=null
$.jf=null
$.ja=null
$.jj=null
$.ha=null
$.hi=null
$.i3=null
$.fK=A.m([],A.ad("A<x<o>?>"))
$.bC=null
$.cD=null
$.cE=null
$.hW=!1
$.M=B.p
$.j6=A.eC(t.N)
$.j5=A.eC(t.N)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"mB","jr",()=>A.hd("_$dart_dartClosure"))
s($,"mA","i9",()=>A.hd("_$dart_dartClosure_dartJSInterop"))
s($,"n8","jR",()=>A.m([new J.d4()],A.ad("A<ce>")))
s($,"mG","js",()=>A.aL(A.fk({
toString:function(){return"$receiver$"}})))
s($,"mH","jt",()=>A.aL(A.fk({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"mI","ju",()=>A.aL(A.fk(null)))
s($,"mJ","jv",()=>A.aL(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"mM","jy",()=>A.aL(A.fk(void 0)))
s($,"mN","jz",()=>A.aL(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"mL","jx",()=>A.aL(A.iE(null)))
s($,"mK","jw",()=>A.aL(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"mP","jB",()=>A.aL(A.iE(void 0)))
s($,"mO","jA",()=>A.aL(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"mQ","ia",()=>A.kF())
s($,"n6","hw",()=>A.jh(B.hc))
s($,"n3","hv",()=>new A.cR(new WeakMap(),A.ad("cR<ab<c,aP>>")))
s($,"nd","jW",()=>{var r=null
return A.a(r,B.d,r,r,r,r,r,A.Y(B.k),r,r,r,r,r,r,r,r,r,r,B.bg,r,r,r,B.l,r,r,r,r,r,r,r,r,r,r,r,600,8,r,r,r,r,r,r,B.o,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"none",r,r,r,r,r,r,8,r,r,r,r,r,r,r,r,B.W,r,r,r,r,A.kz(A.m([A.hK("color",120,B.R),A.hK("background",120,B.R),A.hK("border-color",120,B.R)],A.ad("A<aw>"))),r,r,r,r,r,r,r)})
s($,"nf","hx",()=>new A.en(new A.du(B.B,A.eC(A.ad("~(al)")),A.ad("du<al>"))))
s($,"ne","jX",()=>{var r,q=null,p=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.aD,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),o=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.aL,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),n=A.a4("bg",q),m=t.f,l=A.a(q,q,q,q,q,A.e4(A.m([A.eq(B.ae,B.d4),A.eq(B.ad,B.d3),A.hy("#f8fafc")],m)),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
m=A.a(q,q,q,q,q,A.e4(A.m([A.eq(B.ae,B.di),A.eq(B.ad,B.ds),A.hy("#05070d")],m)),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
l=A.a(q,q,q,q,q,n,q,q,q,q,q,q,q,q,q,q,q,A.a4("text",q),q,q,m,q,q,q,q,q,q,q,q,q,q,q,A.kA("font.sans",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,l,q,B.n,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
m=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hy("inherit"),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.W,q,q,q,q,q,q,q,q,q,q,q,q)
n=t.p
r=A.ad("A<ao>")
return A.iz(p,l,o,A.m([A.dy("flint-docs-rise",A.m([A.hE(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dA(22),q,q,q,q,q,q,q,q)),A.hF(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dA(0),q,q,q,q,q,q,q,q))],n)),A.dy("flint-docs-float",A.m([A.c0(0,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hJ(A.m([A.dA(0),A.dz(0)],r)),q,q,q,q,q,q,q,q)),A.c0(50,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hJ(A.m([A.dA(-16),A.dz("3deg")],r)),q,q,q,q,q,q,q,q)),A.c0(100,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hJ(A.m([A.dA(0),A.dz(0)],r)),q,q,q,q,q,q,q,q))],n)),A.dy("flint-docs-orbit",A.m([A.hE(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dz(0),q,q,q,q,q,q,q,q)),A.hF(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dz("360deg"),q,q,q,q,q,q,q,q))],n)),A.dy("flint-docs-scan",A.m([A.hE(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.iD(A.iB(-120)),q,q,q,q,q,q,q,q)),A.hF(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.iD(A.iB(120)),q,q,q,q,q,q,q,q))],n)),A.dy("flint-docs-pulse",A.m([A.c0(0,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.42,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.c0(50,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.86,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.c0(100,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.42,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],n))],t.O),m,"flint-docs-root",q,B.cd)})
s($,"n7","jQ",()=>{var r=null,q=A.bO(40),p=A.ae(A.aA(56,189,248,0.3),"solid",1)
return A.a(r,r,r,r,r,A.a4("panel",r),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,24,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mR","jC",()=>{var r=null,q=A.bP(12,4),p=A.ae(A.aA(2,132,199,0.3),"solid",1)
return A.a(r,r,r,r,r,A.aA(2,132,199,0.08),r,p,r,r,r,r,r,r,r,r,r,r,r,r,B.bm,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,9999,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mS","jD",()=>{var r=null,q=A.bP(12,4),p=A.ae(A.aA(5,150,105,0.3),"solid",1)
return A.a(r,r,r,r,r,A.aA(5,150,105,0.08),r,p,r,r,r,r,r,r,r,r,r,r,r,r,B.bl,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,9999,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mT","jE",()=>{var r=null
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.a4("accent",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,11,600,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mU","jF",()=>{var r=null
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.a4("primary",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,11,600,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"n5","jP",()=>{var r=null
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.a4("text",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,36,600,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.bs(0,r,20),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"na","jT",()=>{var r=null
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.a4("muted",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,15,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.bs(0,r,12),r,r,720,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mW","jG",()=>{var r=null,q=A.bO(20),p=A.ae(A.a4("line",r),"solid",1)
return A.a(r,r,r,r,r,A.a4("panel",r),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,16,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mY","jI",()=>{var r=null
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.a4("text",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,16,600,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.bO(0),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mX","jH",()=>{var r=null
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.a4("muted",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,13,r,r,r,r,r,r,r,r,r,r,r,r,r,r,1.55,A.bs(0,r,8),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"n_","jK",()=>{var r=null,q=A.bO(24),p=A.ae(A.a4("line",r),"solid",1)
return A.a(r,r,r,r,r,A.a4("panel",r),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.bs(r,r,32),r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,16,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"n2","jN",()=>{var r=null
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.a4("text",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,18,600,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.bO(0),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mZ","jJ",()=>{var r=null
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.a4("muted",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,14,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.bs(0,r,8),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"n0","jL",()=>{var r=null,q=A.bP(16,8),p=A.ae(A.aA(5,150,105,0.34),"solid",1)
return A.a(r,r,r,r,r,A.aA(5,150,105,0.08),r,p,r,r,r,r,r,r,r,r,r,r,r,r,B.bj,r,B.l,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.bs(r,r,16),r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,8,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"n1","jM",()=>{var r=null
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.a4("primary",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,13,600,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"nc","jV",()=>{var r=null,q=A.bP(16,0)
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.i,r,r,r,r,r,r,r,r,r,r,r,r,8,r,r,r,r,r,r,r,r,r,r,r,r,r,A.bs(0,r,16),r,r,1152,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"nb","jU",()=>{var r=null,q=A.bP(16,12),p=A.ae(A.aA(52,211,153,0.4),"solid",1)
return A.a(r,r,r,r,r,A.aA(52,211,153,0.1),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"n4","jO",()=>{var r=null,q=A.bP(16,12),p=A.ae(A.aA(248,113,113,0.4),"solid",1)
return A.a(r,r,r,r,r,A.aA(248,113,113,0.1),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mV","ib",()=>{var r=null
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.a4("text",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,14,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.bO(0),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"n9","jS",()=>{var r=null
return A.a(r,r,r,r,r,A.a4("bg",r),r,r,r,r,r,r,r,r,r,r,r,A.a4("text",r),r,r,r,r,B.f,r,r,r,B.L,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.h3,0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.x,r,r,r,r)})})();(function nativeSupport(){!function(){var s=function(a){var m={}
m[a]=1
return Object.keys(hunkHelpers.convertToFastObject(m))[0]}
v.getIsolateTag=function(a){return s("___dart_"+a+v.isolateTag)}
var r="___dart_isolate_tags_"
var q=Object[r]||(Object[r]=Object.create(null))
var p="_ZxYxX"
for(var o=0;;o++){var n=s(p+"_"+o+"_")
if(!(n in q)){q[n]=1
v.isolateTag=n
break}}v.dispatchPropertyName=v.getIsolateTag("dispatch_record")}()
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bu,SharedArrayBuffer:A.bu,ArrayBufferView:A.c7,DataView:A.dc,Float32Array:A.dd,Float64Array:A.de,Int16Array:A.df,Int32Array:A.dg,Int8Array:A.dh,Uint16Array:A.di,Uint32Array:A.dj,Uint8ClampedArray:A.c8,CanvasPixelArray:A.c8,Uint8Array:A.dk})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.bv.$nativeSuperclassTag="ArrayBufferView"
A.cs.$nativeSuperclassTag="ArrayBufferView"
A.ct.$nativeSuperclassTag="ArrayBufferView"
A.c5.$nativeSuperclassTag="ArrayBufferView"
A.cu.$nativeSuperclassTag="ArrayBufferView"
A.cv.$nativeSuperclassTag="ArrayBufferView"
A.c6.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$2$1=function(a){return this(a)}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.mn
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()
//# sourceMappingURL=whats_new.dd1babb07ad3.dart.js.map
