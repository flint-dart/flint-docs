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
if(a[b]!==s){A.mu(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.n(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.ia(b)
return new s(c,this)}:function(){if(s===null)s=A.ia(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.ia(a).prototype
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
ie(a,b,c,d){return{i:a,p:b,e:c,x:d}},
ib(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.ic==null){A.mh()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.k(A.hW("Return interceptor for "+A.z(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.fR
if(o==null)o=$.fR=A.hn(n)
p=q[o]}if(p!=null)return p
p=A.mn(a)
if(p!=null)return p
if(typeof a=="function")return B.cK
s=Object.getPrototypeOf(a)
if(s==null)return B.ao
if(s===Object.prototype)return B.ao
if(typeof q=="function"){o=$.fR
if(o==null)o=$.fR=A.hn(n)
Object.defineProperty(q,o,{value:B.U,enumerable:false,writable:true,configurable:true})
return B.U}return B.U},
kk(a,b){if(a<0||a>4294967295)throw A.k(A.cb(a,0,4294967295,"length",null))
return J.km(new Array(a),b)},
kl(a,b){if(a<0)throw A.k(A.cL("Length must be a non-negative integer: "+a,null))
return A.n(new Array(a),b.h("B<0>"))},
km(a,b){var s=A.n(a,b.h("B<0>"))
s.$flags=1
return s},
iy(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
kn(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.iy(r))break;++b}return b},
ko(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.D(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.iy(q))break}return b},
ai(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bS.prototype
return J.db.prototype}if(typeof a=="string")return J.b4.prototype
if(a==null)return J.bT.prototype
if(typeof a=="boolean")return J.da.prototype
if(Array.isArray(a))return J.B.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aO.prototype
if(typeof a=="symbol")return J.bY.prototype
if(typeof a=="bigint")return J.bW.prototype
return a}if(a instanceof A.o)return a
return J.ib(a)},
e5(a){if(typeof a=="string")return J.b4.prototype
if(a==null)return a
if(Array.isArray(a))return J.B.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aO.prototype
if(typeof a=="symbol")return J.bY.prototype
if(typeof a=="bigint")return J.bW.prototype
return a}if(a instanceof A.o)return a
return J.ib(a)},
e6(a){if(a==null)return a
if(Array.isArray(a))return J.B.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aO.prototype
if(typeof a=="symbol")return J.bY.prototype
if(typeof a=="bigint")return J.bW.prototype
return a}if(a instanceof A.o)return a
return J.ib(a)},
md(a){if(typeof a=="string")return J.b4.prototype
if(a==null)return a
if(!(a instanceof A.o))return J.b9.prototype
return a},
me(a){if(a==null)return a
if(!(a instanceof A.o))return J.b9.prototype
return a},
U(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.ai(a).G(a,b)},
jV(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.mk(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.e5(a).i(a,b)},
jW(a,b){return J.md(a).bR(a,b)},
jX(a,b){return J.e6(a).O(a,b)},
ax(a){return J.ai(a).gF(a)},
jY(a){return J.e5(a).gD(a)},
bo(a){return J.e6(a).gt(a)},
e8(a){return J.e5(a).gp(a)},
jZ(a){return J.ai(a).gI(a)},
im(a,b,c){return J.e6(a).X(a,b,c)},
k_(a,b){return J.me(a).V(a,b)},
v(a){return J.ai(a).k(a)},
k0(a,b){return J.e6(a).cc(a,b)},
d8:function d8(){},
da:function da(){},
bT:function bT(){},
bX:function bX(){},
aP:function aP(){},
dv:function dv(){},
b9:function b9(){},
aO:function aO(){},
bW:function bW(){},
bY:function bY(){},
B:function B(a){this.$ti=a},
d9:function d9(){},
eG:function eG(a){this.$ti=a},
aX:function aX(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bU:function bU(){},
bS:function bS(){},
db:function db(){},
b4:function b4(){}},A={hM:function hM(){},
k3(a,b,c){if(t.V.b(a))return new A.co(a,b.h("@<0>").v(c).h("co<1,2>"))
return new A.aZ(a,b.h("@<0>").v(c).h("aZ<1,2>"))},
aT(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
hV(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
i9(a,b,c){return a},
id(a){var s,r
for(s=$.an.length,r=0;r<s;++r)if(a===$.an[r])return!0
return!1},
dh(a,b,c,d){if(t.V.b(a))return new A.b1(a,b,c.h("@<0>").v(d).h("b1<1,2>"))
return new A.a0(a,b,c.h("@<0>").v(d).h("a0<1,2>"))},
ki(){return new A.b8("No element")},
bz:function bz(){},
bL:function bL(a,b){this.a=a
this.$ti=b},
aZ:function aZ(a,b){this.a=a
this.$ti=b},
co:function co(a,b){this.a=a
this.$ti=b},
b_:function b_(a,b){this.a=a
this.$ti=b},
eg:function eg(a,b){this.a=a
this.b=b},
ef:function ef(a){this.a=a},
de:function de(a){this.a=a},
bM:function bM(a){this.a=a},
fe:function fe(){},
p:function p(){},
a4:function a4(){},
aE:function aE(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
a0:function a0(a,b,c){this.a=a
this.b=b
this.$ti=c},
b1:function b1(a,b,c){this.a=a
this.b=b
this.$ti=c},
c3:function c3(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
I:function I(a,b,c){this.a=a
this.b=b
this.$ti=c},
ab:function ab(a,b,c){this.a=a
this.b=b
this.$ti=c},
ck:function ck(a,b,c){this.a=a
this.b=b
this.$ti=c},
ba:function ba(a,b){this.a=a
this.$ti=b},
cl:function cl(a,b){this.a=a
this.$ti=b},
ae:function ae(){},
ci:function ci(){},
by:function by(){},
it(){throw A.k(A.dO("Cannot modify unmodifiable Map"))},
jC(a){var s=A.jB(a)
if(s!=null)return s
return"minified:"+a},
mk(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
z(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.v(a)
return s},
dw(a){var s,r=$.iH
if(r==null)r=$.iH=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
dx(a){var s,r,q,p
if(a instanceof A.o)return A.am(A.bk(a),null)
s=J.ai(a)
if(s===B.cJ||s===B.cL||t.ak.b(a)){r=B.V(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.am(A.bk(a),null)},
iI(a){var s,r,q
if(a==null||typeof a=="number"||A.i4(a))return J.v(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aL)return a.k(0)
if(a instanceof A.aJ)return a.bP(!0)
s=$.jP()
for(r=0;r<1;++r){q=s[r].dO(a)
if(q!=null)return q}return"Instance of '"+A.dx(a)+"'"},
a7(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.q.bM(s,10)|55296)>>>0,s&1023|56320)}throw A.k(A.cb(a,0,1114111,null,null))},
kr(a){var s=a.$thrownJsError
if(s==null)return null
return A.bj(s)},
iJ(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a2(a,s)
a.$thrownJsError=s
s.stack=b.k(0)}},
D(a,b){if(a==null)J.e8(a)
throw A.k(A.hl(a,b))},
hl(a,b){var s,r="index"
if(!A.jd(b))return new A.aC(!0,b,r,null)
s=A.J(J.e8(a))
if(b<0||b>=s)return A.ix(b,s,a,r)
return A.ks(b,r)},
k(a){return A.a2(a,new Error())},
a2(a,b){var s
if(a==null)a=new A.aH()
b.dartException=a
s=A.mw
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
mw(){return J.v(this.dartException)},
bn(a,b){throw A.a2(a,b==null?new Error():b)},
e7(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.bn(A.ld(a,b,c),s)},
ld(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t.b.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.cj("'"+s+"': Cannot "+o+" "+l+k+n)},
cI(a){throw A.k(A.ad(a))},
aI(a){var s,r,q,p,o,n
a=A.jw(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.n([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.fu(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
fv(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
iQ(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
hN(a,b){var s=b==null,r=s?null:b.method
return new A.dc(a,r,s?null:b.receiver)},
aK(a){var s
if(a==null)return new A.f9(a)
if(a instanceof A.bQ){s=a.a
return A.aW(a,s==null?A.ah(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.aW(a,a.dartException)
return A.lY(a)},
aW(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
lY(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.q.bM(r,16)&8191)===10)switch(q){case 438:return A.aW(a,A.hN(A.z(s)+" (Error "+q+")",null))
case 445:case 5007:A.z(s)
return A.aW(a,new A.c8())}}if(a instanceof TypeError){p=$.jE()
o=$.jF()
n=$.jG()
m=$.jH()
l=$.jK()
k=$.jL()
j=$.jJ()
$.jI()
i=$.jN()
h=$.jM()
g=p.S(s)
if(g!=null)return A.aW(a,A.hN(A.r(s),g))
else{g=o.S(s)
if(g!=null){g.method="call"
return A.aW(a,A.hN(A.r(s),g))}else if(n.S(s)!=null||m.S(s)!=null||l.S(s)!=null||k.S(s)!=null||j.S(s)!=null||m.S(s)!=null||i.S(s)!=null||h.S(s)!=null){A.r(s)
return A.aW(a,new A.c8())}}return A.aW(a,new A.dN(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.cg()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.aW(a,new A.aC(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.cg()
return a},
bj(a){var s
if(a instanceof A.bQ)return a.b
if(a==null)return new A.cz(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.cz(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
jt(a){if(a==null)return J.ax(a)
if(typeof a=="object")return A.dw(a)
return J.ax(a)},
mb(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.j(0,a[s],a[r])}return b},
mc(a,b){var s,r=a.length
for(s=0;s<r;++s)b.B(0,a[s])
return b},
lr(a,b,c,d,e,f){t.Z.a(a)
switch(A.J(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.k(new A.fG("Unsupported number of arguments for wrapped closure"))},
hg(a,b){var s=a.$identity
if(!!s)return s
s=A.m6(a,b)
a.$identity=s
return s},
m6(a,b){var s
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
return function(c,d,e){return function(f,g,h,i){return e(c,d,f,g,h,i)}}(a,b,A.lr)},
k8(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.dC().constructor.prototype):Object.create(new A.bp(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.is(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.k4(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.is(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
k4(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.k("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.k1)}throw A.k("Error in functionType of tearoff")},
k5(a,b,c,d){var s=A.ir
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
is(a,b,c,d){if(c)return A.k7(a,b,d)
return A.k5(b.length,d,a,b)},
k6(a,b,c,d){var s=A.ir,r=A.k2
switch(b?-1:a){case 0:throw A.k(new A.dA("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
k7(a,b,c){var s,r
if($.ip==null)$.ip=A.io("interceptor")
if($.iq==null)$.iq=A.io("receiver")
s=b.length
r=A.k6(s,c,a,b)
return r},
ia(a){return A.k8(a)},
k1(a,b){return A.cE(v.typeUniverse,A.bk(a.a),b)},
ir(a){return a.a},
k2(a){return a.b},
io(a){var s,r,q,p=new A.bp("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.k(A.cL("Field name "+a+" not found.",null))},
hn(a){return v.getIsolateTag(a)},
mn(a){var s,r,q,p,o,n=A.r($.jr.$1(a)),m=$.hm[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hs[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.ar($.jm.$2(a,n))
if(q!=null){m=$.hm[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hs[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.hw(s)
$.hm[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.hs[n]=s
return s}if(p==="-"){o=A.hw(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.ju(a,s)
if(p==="*")throw A.k(A.hW(n))
if(v.leafTags[n]===true){o=A.hw(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.ju(a,s)},
ju(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.ie(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
hw(a){return J.ie(a,!1,null,!!a.$iak)},
mp(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.hw(s)
else return J.ie(s,c,null,null)},
mh(){if(!0===$.ic)return
$.ic=!0
A.mi()},
mi(){var s,r,q,p,o,n,m,l
$.hm=Object.create(null)
$.hs=Object.create(null)
A.mg()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.jv.$1(o)
if(n!=null){m=A.mp(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
mg(){var s,r,q,p,o,n,m=B.aD()
m=A.bF(B.aE,A.bF(B.aF,A.bF(B.W,A.bF(B.W,A.bF(B.aG,A.bF(B.aH,A.bF(B.aI(B.V),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.jr=new A.hp(p)
$.jm=new A.hq(o)
$.jv=new A.hr(n)},
bF(a,b){return a(b)||b},
m9(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
iz(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.k(A.iv("Illegal RegExp pattern ("+String(o)+")",a))},
jq(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
jw(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
cH(a,b,c){var s
if(typeof b=="string")return A.ms(a,b,c)
if(b instanceof A.bV){s=b.gbA()
s.lastIndex=0
return a.replace(s,A.jq(c))}return A.mr(a,b,c)},
mr(a,b,c){var s,r,q,p
for(s=J.jW(b,a),s=s.gt(s),r=0,q="";s.m();){p=s.gq()
q=q+a.substring(r,p.gbh())+c
r=p.gb6()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
ms(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.jw(b),"g"),A.jq(c))},
j:function j(a,b){this.a=a
this.b=b},
C:function C(a,b,c){this.a=a
this.b=b
this.c=c},
bN:function bN(){},
ej:function ej(a,b,c){this.a=a
this.b=b
this.c=c},
w:function w(a,b,c){this.a=a
this.b=b
this.$ti=c},
cr:function cr(a,b){this.a=a
this.$ti=b},
bd:function bd(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bO:function bO(){},
br:function br(a,b,c){this.a=a
this.b=b
this.$ti=c},
cd:function cd(){},
fu:function fu(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
c8:function c8(){},
dc:function dc(a,b,c){this.a=a
this.b=b
this.c=c},
dN:function dN(a){this.a=a},
f9:function f9(a){this.a=a},
bQ:function bQ(a,b){this.a=a
this.b=b},
cz:function cz(a){this.a=a
this.b=null},
aL:function aL(){},
cP:function cP(){},
cQ:function cQ(){},
dI:function dI(){},
dC:function dC(){},
bp:function bp(a,b){this.a=a
this.b=b},
dA:function dA(a){this.a=a},
aD:function aD(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eH:function eH(a){this.a=a},
eL:function eL(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
b5:function b5(a,b){this.a=a
this.$ti=b},
c2:function c2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
eM:function eM(a,b){this.a=a
this.$ti=b},
b6:function b6(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
H:function H(a,b){this.a=a
this.$ti=b},
c1:function c1(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
hp:function hp(a){this.a=a},
hq:function hq(a){this.a=a},
hr:function hr(a){this.a=a},
aJ:function aJ(){},
bA:function bA(){},
bB:function bB(){},
bV:function bV(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
ct:function ct(a){this.b=a},
dR:function dR(a,b,c){this.a=a
this.b=b
this.c=c},
dS:function dS(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
dE:function dE(a,b){this.a=a
this.c=b},
e1:function e1(a,b,c){this.a=a
this.b=b
this.c=c},
e2:function e2(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
bg(a,b,c){if(a>>>0!==a||a>=c)throw A.k(A.hl(b,a))},
bt:function bt(){},
c6:function c6(){},
di:function di(){},
bu:function bu(){},
c4:function c4(){},
c5:function c5(){},
dj:function dj(){},
dk:function dk(){},
dl:function dl(){},
dm:function dm(){},
dn:function dn(){},
dp:function dp(){},
dq:function dq(){},
c7:function c7(){},
dr:function dr(){},
cu:function cu(){},
cv:function cv(){},
cw:function cw(){},
cx:function cx(){},
hR(a,b){var s=b.c
return s==null?b.c=A.cC(a,"as",[b.x]):s},
iL(a){var s=a.w
if(s===6||s===7)return A.iL(a.x)
return s===11||s===12},
kw(a){return a.as},
af(a){return A.fZ(v.typeUniverse,a,!1)},
bh(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.bh(a1,s,a3,a4)
if(r===s)return a2
return A.j_(a1,r,!0)
case 7:s=a2.x
r=A.bh(a1,s,a3,a4)
if(r===s)return a2
return A.iZ(a1,r,!0)
case 8:q=a2.y
p=A.bE(a1,q,a3,a4)
if(p===q)return a2
return A.cC(a1,a2.x,p)
case 9:o=a2.x
n=A.bh(a1,o,a3,a4)
m=a2.y
l=A.bE(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.i_(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.bE(a1,j,a3,a4)
if(i===j)return a2
return A.j0(a1,k,i)
case 11:h=a2.x
g=A.bh(a1,h,a3,a4)
f=a2.y
e=A.lT(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.iY(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.bE(a1,d,a3,a4)
o=a2.x
n=A.bh(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.i0(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.k(A.cO("Attempted to substitute unexpected RTI kind "+a0))}},
bE(a,b,c,d){var s,r,q,p,o=b.length,n=A.h_(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.bh(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
lU(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.h_(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.bh(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
lT(a,b,c,d){var s,r=b.a,q=A.bE(a,r,c,d),p=b.b,o=A.bE(a,p,c,d),n=b.c,m=A.lU(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.dX()
s.a=q
s.b=o
s.c=m
return s},
n(a,b){a[v.arrayRti]=b
return a},
jp(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.mf(s)
return a.$S()}return null},
mj(a,b){var s
if(A.iL(b))if(a instanceof A.aL){s=A.jp(a)
if(s!=null)return s}return A.bk(a)},
bk(a){if(a instanceof A.o)return A.q(a)
if(Array.isArray(a))return A.a1(a)
return A.i3(J.ai(a))},
a1(a){var s=a[v.arrayRti],r=t.t
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
q(a){var s=a.$ti
return s!=null?s:A.i3(a)},
i3(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.lo(a,s)},
lo(a,b){var s=a instanceof A.aL?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.l1(v.typeUniverse,s.name)
b.$ccache=r
return r},
mf(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.fZ(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
bG(a){return A.bi(A.q(a))},
i7(a){var s
if(a instanceof A.aJ)return A.ma(a.$r,a.aQ())
s=a instanceof A.aL?A.jp(a):null
if(s!=null)return s
if(t.dm.b(a))return J.jZ(a).a
if(Array.isArray(a))return A.a1(a)
return A.bk(a)},
bi(a){var s=a.r
return s==null?a.r=new A.fY(a):s},
ma(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.D(q,0)
s=A.cE(v.typeUniverse,A.i7(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.D(q,r)
s=A.j2(v.typeUniverse,s,A.i7(q[r]))}return A.cE(v.typeUniverse,s,a)},
aw(a){return A.bi(A.fZ(v.typeUniverse,a,!1))},
ln(a){var s=this
s.b=A.lQ(s)
return s.b(a)},
lQ(a){var s,r,q,p,o
if(a===t.K)return A.lx
if(A.bl(a))return A.lB
s=a.w
if(s===6)return A.li
if(s===1)return A.jf
if(s===7)return A.ls
r=A.lP(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.bl)){a.f="$i"+q
if(q==="y")return A.lv
if(a===t.m)return A.lu
return A.lA}}else if(s===10){p=A.m9(a.x,a.y)
o=p==null?A.jf:p
return o==null?A.ah(o):o}return A.lg},
lP(a){if(a.w===8){if(a===t.S)return A.jd
if(a===t.i||a===t.o)return A.lw
if(a===t.N)return A.lz
if(a===t.y)return A.i4}return null},
lm(a){var s=this,r=A.lf
if(A.bl(s))r=A.l9
else if(s===t.K)r=A.ah
else if(A.bH(s)){r=A.lh
if(s===t.h6)r=A.i1
else if(s===t.dk)r=A.ar
else if(s===t.fQ)r=A.l4
else if(s===t.cg)r=A.j5
else if(s===t.cD)r=A.l6
else if(s===t.an)r=A.T}else if(s===t.S)r=A.J
else if(s===t.N)r=A.r
else if(s===t.y)r=A.e4
else if(s===t.o)r=A.l7
else if(s===t.i)r=A.l5
else if(s===t.m)r=A.e
s.a=r
return s.a(a)},
lg(a){var s=this
if(a==null)return A.bH(s)
return A.ml(v.typeUniverse,A.mj(a,s),s)},
li(a){if(a==null)return!0
return this.x.b(a)},
lA(a){var s,r=this
if(a==null)return A.bH(r)
s=r.f
if(a instanceof A.o)return!!a[s]
return!!J.ai(a)[s]},
lv(a){var s,r=this
if(a==null)return A.bH(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.o)return!!a[s]
return!!J.ai(a)[s]},
lu(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.o)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
je(a){if(typeof a=="object"){if(a instanceof A.o)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
lf(a){var s=this
if(a==null){if(A.bH(s))return a}else if(s.b(a))return a
throw A.a2(A.j9(a,s),new Error())},
lh(a){var s=this
if(a==null||s.b(a))return a
throw A.a2(A.j9(a,s),new Error())},
j9(a,b){return new A.cA("TypeError: "+A.iT(a,A.am(b,null)))},
iT(a,b){return A.cU(a)+": type '"+A.am(A.i7(a),null)+"' is not a subtype of type '"+b+"'"},
aq(a,b){return new A.cA("TypeError: "+A.iT(a,b))},
ls(a){var s=this
return s.x.b(a)||A.hR(v.typeUniverse,s).b(a)},
lx(a){return a!=null},
ah(a){if(a!=null)return a
throw A.a2(A.aq(a,"Object"),new Error())},
lB(a){return!0},
l9(a){return a},
jf(a){return!1},
i4(a){return!0===a||!1===a},
e4(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a2(A.aq(a,"bool"),new Error())},
l4(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a2(A.aq(a,"bool?"),new Error())},
l5(a){if(typeof a=="number")return a
throw A.a2(A.aq(a,"double"),new Error())},
l6(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a2(A.aq(a,"double?"),new Error())},
jd(a){return typeof a=="number"&&Math.floor(a)===a},
J(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a2(A.aq(a,"int"),new Error())},
i1(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a2(A.aq(a,"int?"),new Error())},
lw(a){return typeof a=="number"},
l7(a){if(typeof a=="number")return a
throw A.a2(A.aq(a,"num"),new Error())},
j5(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a2(A.aq(a,"num?"),new Error())},
lz(a){return typeof a=="string"},
r(a){if(typeof a=="string")return a
throw A.a2(A.aq(a,"String"),new Error())},
ar(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a2(A.aq(a,"String?"),new Error())},
e(a){if(A.je(a))return a
throw A.a2(A.aq(a,"JSObject"),new Error())},
T(a){if(a==null)return a
if(A.je(a))return a
throw A.a2(A.aq(a,"JSObject?"),new Error())},
jj(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.am(a[q],b)
return s},
lG(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.jj(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.am(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
ja(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.n([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.B(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.D(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.am(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.am(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.am(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.am(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.am(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
am(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.am(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.am(a.x,b)+">"
if(l===8){p=A.lX(a.x)
o=a.y
return o.length>0?p+("<"+A.jj(o,b)+">"):p}if(l===10)return A.lG(a,b)
if(l===11)return A.ja(a,b,null)
if(l===12)return A.ja(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.D(b,n)
return b[n]}return"?"},
lX(a){var s=A.jB(a)
if(s!=null)return s
return"minified:"+a},
l2(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
l1(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.fZ(a,b,!1)
else if(typeof m=="number"){s=m
r=A.cD(a,5,"#")
q=A.h_(s)
for(p=0;p<s;++p)q[p]=r
o=A.cC(a,b,q)
n[b]=o
return o}else return m},
l0(a,b){return A.j3(a.tR,b)},
l_(a,b){return A.j3(a.eT,b)},
fZ(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.j1(a,null,b,!1)
r.set(b,s)
return s},
cE(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.j1(a,b,c,!0)
q.set(c,r)
return r},
j2(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.i_(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
j1(a,b,c,d){return A.kS(A.kM(a,b,c,d))},
aU(a,b){b.a=A.lm
b.b=A.ln
return b},
cD(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.au(null,null)
s.w=b
s.as=c
r=A.aU(a,s)
a.eC.set(c,r)
return r},
j_(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.kY(a,b,r,c)
a.eC.set(r,s)
return s},
kY(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.bl(b))if(!(b===t.a||b===t.T))if(s!==6)r=s===7&&A.bH(b.x)
if(r)return b
else if(s===1)return t.a}q=new A.au(null,null)
q.w=6
q.x=b
q.as=c
return A.aU(a,q)},
iZ(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.kW(a,b,r,c)
a.eC.set(r,s)
return s},
kW(a,b,c,d){var s,r
if(d){s=b.w
if(A.bl(b)||b===t.K)return b
else if(s===1)return A.cC(a,"as",[b])
else if(b===t.a||b===t.T)return t.eH}r=new A.au(null,null)
r.w=7
r.x=b
r.as=c
return A.aU(a,r)},
kZ(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.au(null,null)
s.w=13
s.x=b
s.as=q
r=A.aU(a,s)
a.eC.set(q,r)
return r},
cB(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
kV(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
cC(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.cB(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.au(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.aU(a,r)
a.eC.set(p,q)
return q},
i_(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.cB(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.au(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.aU(a,o)
a.eC.set(q,n)
return n},
j0(a,b,c){var s,r,q="+"+(b+"("+A.cB(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.au(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.aU(a,s)
a.eC.set(q,r)
return r},
iY(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.cB(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.cB(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.kV(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.au(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.aU(a,p)
a.eC.set(r,o)
return o},
i0(a,b,c,d){var s,r=b.as+("<"+A.cB(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.kX(a,b,c,r,d)
a.eC.set(r,s)
return s},
kX(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.h_(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.bh(a,b,r,0)
m=A.bE(a,c,r,0)
return A.i0(a,n,m,c!==m)}}l=new A.au(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.aU(a,l)},
kM(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
kS(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.kO(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.iV(a,r,l,k,!1)
else if(q===46)r=A.iV(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.bf(a.u,a.e,k.pop()))
break
case 94:k.push(A.kZ(a.u,k.pop()))
break
case 35:k.push(A.cD(a.u,5,"#"))
break
case 64:k.push(A.cD(a.u,2,"@"))
break
case 126:k.push(A.cD(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.kQ(a,k)
break
case 38:A.kP(a,k)
break
case 63:p=a.u
k.push(A.j_(p,A.bf(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.iZ(p,A.bf(p,a.e,k.pop()),a.n))
break
case 40:k.push(-3)
k.push(a.p)
a.p=k.length
break
case 41:A.kN(a,k)
break
case 91:k.push(a.p)
a.p=k.length
break
case 93:o=k.splice(a.p)
A.iW(a.u,a.e,o)
a.p=k.pop()
k.push(o)
k.push(-1)
break
case 123:k.push(a.p)
a.p=k.length
break
case 125:o=k.splice(a.p)
A.kT(a.u,a.e,o)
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
kO(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
iV(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.l2(s,o.x)[p]
if(n==null)A.bn('No "'+p+'" in "'+A.kw(o)+'"')
d.push(A.cE(s,o,n))}else d.push(p)
return m},
kQ(a,b){var s,r=a.u,q=A.iU(a,b),p=b.pop()
if(typeof p=="string")b.push(A.cC(r,p,q))
else{s=A.bf(r,a.e,p)
switch(s.w){case 11:b.push(A.i0(r,s,q,a.n))
break
default:b.push(A.i_(r,s,q))
break}}},
kN(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.iU(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.bf(p,a.e,o)
q=new A.dX()
q.a=s
q.b=n
q.c=m
b.push(A.iY(p,r,q))
return
case-4:b.push(A.j0(p,b.pop(),s))
return
default:throw A.k(A.cO("Unexpected state under `()`: "+A.z(o)))}},
kP(a,b){var s=b.pop()
if(0===s){b.push(A.cD(a.u,1,"0&"))
return}if(1===s){b.push(A.cD(a.u,4,"1&"))
return}throw A.k(A.cO("Unexpected extended operation "+A.z(s)))},
iU(a,b){var s=b.splice(a.p)
A.iW(a.u,a.e,s)
a.p=b.pop()
return s},
bf(a,b,c){if(typeof c=="string")return A.cC(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.kR(a,b,c)}else return c},
iW(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.bf(a,b,c[s])},
kT(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.bf(a,b,c[s])},
kR(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.k(A.cO("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.k(A.cO("Bad index "+c+" for "+b.k(0)))},
ml(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.Y(a,b,null,c,null)
r.set(c,s)}return s},
Y(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.bl(d))return!0
s=b.w
if(s===4)return!0
if(A.bl(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.Y(a,c[b.x],c,d,e))return!0
q=d.w
p=t.a
if(b===p||b===t.T){if(q===7)return A.Y(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.Y(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.Y(a,b.x,c,d,e))return!1
return A.Y(a,A.hR(a,b),c,d,e)}if(s===6)return A.Y(a,p,c,d,e)&&A.Y(a,b.x,c,d,e)
if(q===7){if(A.Y(a,b,c,d.x,e))return!0
return A.Y(a,b,c,A.hR(a,d),e)}if(q===6)return A.Y(a,b,c,p,e)||A.Y(a,b,c,d.x,e)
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
if(!A.Y(a,j,c,i,e)||!A.Y(a,i,e,j,c))return!1}return A.jc(a,b.x,c,d.x,e)}if(q===11){if(b===t.g)return!0
if(p)return!1
return A.jc(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.lt(a,b,c,d,e)}if(o&&q===10)return A.ly(a,b,c,d,e)
return!1},
jc(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.Y(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.Y(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.Y(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.Y(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.Y(a3,e[a+2],a7,g,a5))return!1
break}}while(b<d){if(f[b+1])return!1
b+=3}return!0},
lt(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.cE(a,b,r[o])
return A.j4(a,p,null,c,d.y,e)}return A.j4(a,b.y,null,c,d.y,e)},
j4(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.Y(a,b[s],d,e[s],f))return!1
return!0},
ly(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.Y(a,r[s],c,q[s],e))return!1
return!0},
bH(a){var s=a.w,r=!0
if(!(a===t.a||a===t.T))if(!A.bl(a))if(s!==6)r=s===7&&A.bH(a.x)
return r},
bl(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
j3(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
h_(a){return a>0?new Array(a):v.typeUniverse.sEA},
au:function au(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dX:function dX(){this.c=this.b=this.a=null},
fY:function fY(a){this.a=a},
dW:function dW(){},
cA:function cA(a){this.a=a},
kG(){var s,r,q
if(self.scheduleImmediate!=null)return A.m0()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.hg(new A.fA(s),1)).observe(r,{childList:true})
return new A.fz(s,r,q)}else if(self.setImmediate!=null)return A.m1()
return A.m2()},
kH(a){self.scheduleImmediate(A.hg(new A.fB(t.M.a(a)),0))},
kI(a){self.setImmediate(A.hg(new A.fC(t.M.a(a)),0))},
kJ(a){t.M.a(a)
A.kU(0,a)},
kU(a,b){var s=new A.fW()
s.cm(a,b)
return s},
jg(a){return new A.dT(new A.S($.N,a.h("S<0>")),a.h("dT<0>"))},
j8(a,b){a.$2(0,null)
b.b=!0
return b.a},
i2(a,b){A.la(a,b)},
j7(a,b){b.b0(a)},
j6(a,b){b.b2(A.aK(a),A.bj(a))},
la(a,b){var s,r,q=new A.h1(b),p=new A.h2(b)
if(a instanceof A.S)a.bO(q,p,t.z)
else{s=t.z
if(a instanceof A.S)a.ca(q,p,s)
else{r=new A.S($.N,t._)
r.a=8
r.c=a
r.bO(q,p,s)}}},
jl(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.N
return r.bG(r,t.as.a(new A.he(s)),t.H,t.S,t.z)},
iX(a,b,c){return 0},
e9(a){var s
if(t.C.b(a)){s=a.ga1()
if(s!=null)return s}return B.F},
lp(a,b){var s=$.N
if(s===B.o)return null
s.cH(s,a,b)
return null},
lq(a,b){if($.N!==B.o)A.lp(a,b)
if(b==null)if(t.C.b(a)){b=a.ga1()
if(b==null){A.iJ(a,B.F)
b=B.F}}else b=B.F
else if(t.C.b(a))A.iJ(a,b)
return new A.ao(a,b)},
hY(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.kx()
b.aI(new A.ao(new A.aC(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.bE(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.a5()
b.ad(n.a)
A.bc(b,p)
return}b.a^=2
o=b.b
o.a6(o,new A.fK(n,b))},
bc(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.n,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.aR(d,m.a,m.b)}return}q.a=b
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
h=$.N
if(h!==i)$.N=i
else h=null
d=d.c
if((d&15)===8)new A.fO(q,e,n).$0()
else if(o){if((d&1)!==0)new A.fN(q,j).$0()}else if((d&2)!==0)new A.fM(e,q).$0()
if(h!=null)$.N=h
d=q.c
if(d instanceof A.S){p=q.a.$ti
p=p.h("as<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.af(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.hY(d,g,!0)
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
lH(a,b){var s=t.Q
if(s.b(a))return b.bG(b,s.a(a),t.z,t.K,t.j)
s=t.v
if(s.b(a))return b.aX(b,s.a(a),t.z,t.K)
throw A.k(A.cM(a,"onError",u.c))},
lD(){var s,r
for(s=$.bD;s!=null;s=$.bD){$.cG=null
r=s.b
$.bD=r
if(r==null)$.cF=null
s.a.$0()}},
lS(){$.i5=!0
try{A.lD()}finally{$.cG=null
$.i5=!1
if($.bD!=null)$.ik().$1(A.jn())}},
jk(a){var s=new A.dU(a),r=$.cF
if(r==null){$.bD=$.cF=s
if(!$.i5)$.ik().$1(A.jn())}else $.cF=r.b=s},
lK(a){var s,r,q,p=$.bD
if(p==null){A.jk(a)
$.cG=$.cF
return}s=new A.dU(a)
r=$.cG
if(r==null){s.b=p
$.bD=$.cG=s}else{q=r.b
s.b=q
$.cG=r.b=s
if(q==null)$.cF=s}},
hA(a){var s=$.N
if(B.o===s){A.i6(B.o,a)
return}A.i6(s,s.bH(s,a,t.H))
return},
mF(a,b){A.i9(a,"stream",t.K)
return new A.e0(b.h("e0<0>"))},
lI(a,b){A.lK(new A.h8(a,b))},
i6(a,b){if(B.o!==a)b=a.df(b,t.H)
A.jk(b)},
fA:function fA(a){this.a=a},
fz:function fz(a,b,c){this.a=a
this.b=b
this.c=c},
fB:function fB(a){this.a=a},
fC:function fC(a){this.a=a},
fW:function fW(){},
fX:function fX(a,b){this.a=a
this.b=b},
dT:function dT(a,b){this.a=a
this.b=!1
this.$ti=b},
h1:function h1(a){this.a=a},
h2:function h2(a){this.a=a},
he:function he(a){this.a=a},
a8:function a8(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bC:function bC(a,b){this.a=a
this.$ti=b},
ao:function ao(a,b){this.a=a
this.b=b},
dV:function dV(){},
cm:function cm(a,b){this.a=a
this.$ti=b},
bb:function bb(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
S:function S(a,b){var _=this
_.a=0
_.b=a
_.c=null
_.$ti=b},
fH:function fH(a,b){this.a=a
this.b=b},
fL:function fL(a,b){this.a=a
this.b=b},
fK:function fK(a,b){this.a=a
this.b=b},
fJ:function fJ(a,b){this.a=a
this.b=b},
fI:function fI(a,b){this.a=a
this.b=b},
fO:function fO(a,b,c){this.a=a
this.b=b
this.c=c},
fP:function fP(a,b){this.a=a
this.b=b},
fQ:function fQ(a){this.a=a},
fN:function fN(a,b){this.a=a
this.b=b},
fM:function fM(a,b){this.a=a
this.b=b},
dU:function dU(a){this.a=a
this.b=null},
dD:function dD(){},
fl:function fl(a,b){this.a=a
this.b=b},
fm:function fm(a,b){this.a=a
this.b=b},
e0:function e0(a){this.$ti=a},
fw:function fw(){},
fx:function fx(a,b,c){this.a=a
this.b=b
this.c=c},
fy:function fy(a,b,c){this.a=a
this.b=b
this.c=c},
h8:function h8(a,b){this.a=a
this.b=b},
kp(a,b){return new A.aD(a.h("@<0>").v(b).h("aD<1,2>"))},
aB(a,b,c){return b.h("@<0>").v(c).h("iB<1,2>").a(A.mb(a,new A.aD(b.h("@<0>").v(c).h("aD<1,2>"))))},
a3(a,b){return new A.aD(a.h("@<0>").v(b).h("aD<1,2>"))},
eN(a){return new A.be(a.h("be<0>"))},
kq(a,b){return b.h("iC<0>").a(A.mc(a,new A.be(b.h("be<0>"))))},
hZ(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
b7(a,b,c){var s=A.kp(b,c)
s.H(0,a)
return s},
hQ(a){var s,r
if(A.id(a))return"{...}"
s=new A.bx("")
try{r={}
B.a.B($.an,a)
s.a+="{"
r.a=!0
a.P(0,new A.eP(r,s))
s.a+="}"}finally{if(0>=$.an.length)return A.D($.an,-1)
$.an.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
be:function be(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
e_:function e_(a){this.a=a
this.c=this.b=null},
cs:function cs(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
A:function A(){},
G:function G(){},
eO:function eO(a){this.a=a},
eP:function eP(a,b){this.a=a
this.b=b},
aQ:function aQ(){},
cy:function cy(){},
lF(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.aK(r)
q=A.iv(String(s),null)
throw A.k(q)}q=A.h3(p)
return q},
h3(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dY(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.h3(a[s])
return a},
iA(a,b,c){return new A.bZ(a,b)},
lc(a){return a.dY()},
kK(a,b){return new A.fS(a,[],A.m7())},
kL(a,b,c){var s,r=new A.bx(""),q=A.kK(r,b)
q.aF(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
dY:function dY(a,b){this.a=a
this.b=b
this.c=null},
dZ:function dZ(a){this.a=a},
cR:function cR(){},
cT:function cT(){},
bZ:function bZ(a,b){this.a=a
this.b=b},
dd:function dd(a,b){this.a=a
this.b=b},
eI:function eI(){},
eK:function eK(a){this.b=a},
eJ:function eJ(a){this.a=a},
fT:function fT(){},
fU:function fU(a,b){this.a=a
this.b=b},
fS:function fS(a,b,c){this.c=a
this.a=b
this.b=c},
hK(a){},
kb(a,b){a=A.a2(a,new Error())
if(a==null)a=A.ah(a)
a.stack=b.k(0)
throw a},
iD(a,b,c,d){var s,r=c?J.kl(a,d):J.kk(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
iE(a,b,c){var s,r=A.n([],c.h("B<0>"))
for(s=J.bo(a);s.m();)B.a.B(r,c.a(s.gq()))
if(b)return r
r.$flags=1
return r},
aF(a,b){var s,r=A.n([],b.h("B<0>"))
for(s=a.gt(a);s.m();)B.a.B(r,s.gq())
return r},
dy(a,b,c){return new A.bV(a,A.iz(a,!1,b,!1,c,""))},
iN(a,b,c){var s=J.bo(b)
if(!s.m())return a
if(c.length===0){do a+=A.z(s.gq())
while(s.m())}else{a+=A.z(s.gq())
while(s.m())a=a+c+A.z(s.gq())}return a},
kx(){return A.bj(new Error())},
cU(a){if(typeof a=="number"||A.i4(a)||a==null)return J.v(a)
if(typeof a=="string")return JSON.stringify(a)
return A.iI(a)},
kc(a,b){A.i9(a,"error",t.K)
A.i9(b,"stackTrace",t.j)
A.kb(a,b)},
cO(a){return new A.cN(a)},
cL(a,b){return new A.aC(!1,null,b,a)},
cM(a,b,c){return new A.aC(!0,a,b,c)},
ks(a,b){return new A.ca(null,null,!0,a,b,"Value not in range")},
cb(a,b,c,d,e){return new A.ca(b,c,!0,a,d,"Invalid value")},
ku(a,b,c){if(0>a||a>c)throw A.k(A.cb(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.k(A.cb(b,a,c,"end",null))
return b}return c},
kt(a,b){if(a<0)throw A.k(A.cb(a,0,null,b,null))
return a},
ix(a,b,c,d){return new A.d7(b,!0,a,d,"Index out of range")},
dO(a){return new A.cj(a)},
hW(a){return new A.dM(a)},
aS(a){return new A.b8(a)},
ad(a){return new A.cS(a)},
iv(a,b){return new A.eA(a,b)},
kj(a,b,c){var s,r
if(A.id(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.n([],t.s)
B.a.B($.an,a)
try{A.lC(a,s)}finally{if(0>=$.an.length)return A.D($.an,-1)
$.an.pop()}r=A.iN(b,t.c.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
hL(a,b,c){var s,r
if(A.id(a))return b+"..."+c
s=new A.bx(b)
B.a.B($.an,a)
try{r=s
r.a=A.iN(r.a,a,", ")}finally{if(0>=$.an.length)return A.D($.an,-1)
$.an.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
lC(a,b){var s,r,q,p,o,n,m,l=a.gt(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.m())return
s=A.z(l.gq())
B.a.B(b,s)
k+=s.length+2;++j}if(!l.m()){if(j<=5)return
if(0>=b.length)return A.D(b,-1)
r=b.pop()
if(0>=b.length)return A.D(b,-1)
q=b.pop()}else{p=l.gq();++j
if(!l.m()){if(j<=4){B.a.B(b,A.z(p))
return}r=A.z(p)
if(0>=b.length)return A.D(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gq();++j
for(;l.m();p=o,o=n){n=l.gq();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.D(b,-1)
k-=b.pop().length+2;--j}B.a.B(b,"...")
return}}q=A.z(p)
r=A.z(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.D(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.B(b,m)
B.a.B(b,q)
B.a.B(b,r)},
iF(a,b,c,d,e){return new A.b_(a,b.h("@<0>").v(c).v(d).v(e).h("b_<1,2,3,4>"))},
iG(a,b,c,d){var s
if(B.K===c){s=B.q.gF(a)
b=J.ax(b)
return A.hV(A.aT(A.aT($.hF(),s),b))}if(B.K===d){s=B.q.gF(a)
b=J.ax(b)
c=J.ax(c)
return A.hV(A.aT(A.aT(A.aT($.hF(),s),b),c))}s=B.q.gF(a)
b=J.ax(b)
c=J.ax(c)
d=J.ax(d)
d=A.hV(A.aT(A.aT(A.aT(A.aT($.hF(),s),b),c),d))
return d},
fD:function fD(){},
K:function K(){},
cN:function cN(a){this.a=a},
aH:function aH(){},
aC:function aC(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ca:function ca(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
d7:function d7(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
cj:function cj(a){this.a=a},
dM:function dM(a){this.a=a},
b8:function b8(a){this.a=a},
cS:function cS(a){this.a=a},
dt:function dt(){},
cg:function cg(){},
fG:function fG(a){this.a=a},
eA:function eA(a,b){this.a=a
this.b=b},
d:function d(){},
u:function u(a,b,c){this.a=a
this.b=b
this.$ti=c},
a6:function a6(){},
o:function o(){},
e3:function e3(){},
bx:function bx(a){this.a=a},
cV:function cV(a,b){this.a=a
this.$ti=b},
ea:function ea(){},
iS(a){var s,r,q,p,o,n=null,m=A.T(A.e(v.G.document).activeElement)
if(m==null||!A.e4(a.contains(m)))return n
s=A.r(m.tagName).toLowerCase()
if(s==="input"){r=A.r(m.value)
q=A.r(m.id).length===0?n:A.r(m.id)
p=A.r(m.name).length===0?n:A.r(m.name)
o=A.r(m.type).length===0?n:A.r(m.type)
return new A.dQ("input",r,q,p,o,A.iR(a,m),A.i1(m.selectionStart),A.i1(m.selectionEnd))}if(s==="textarea"){r=A.r(m.value)
q=A.r(m.id).length===0?n:A.r(m.id)
p=A.r(m.name).length===0?n:A.r(m.name)
return new A.dQ("textarea",r,q,p,n,A.iR(a,m),A.J(m.selectionStart),A.J(m.selectionEnd))}return n},
iR(a,b){var s,r,q,p,o,n=A.n([],t.dC),m=n.$flags|0,l=b
for(;;){s=l!==a
if(!s)break
r=A.T(l.parentNode)
if(r==null)return null
q=A.e(r.childNodes)
o=0
for(;;){if(!(o<A.J(q.length))){p=-1
break}if(A.T(q.item(o))===l){p=o
break}++o}if(p===-1)return null
m&1&&A.e7(n,"insert",2)
n.splice(0,0,p)
l=r}if(s)return null
return n},
en:function en(a,b,c){var _=this
_.a=a
_.c=_.b=null
_.d=b
_.e=c
_.r=_.f=!1},
ex:function ex(a){this.a=a},
er:function er(a,b){this.a=a
this.b=b},
ew:function ew(a,b){this.a=a
this.b=b},
et:function et(a){this.a=a},
eu:function eu(a){this.a=a},
eo:function eo(a,b){this.a=a
this.b=b},
ev:function ev(a,b){this.a=a
this.b=b},
ep:function ep(){},
eq:function eq(){},
es:function es(a,b){this.a=a
this.b=b},
cn:function cn(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.d=c
_.f=_.e=!1},
dQ:function dQ(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
V:function V(){},
W:function W(){},
aV(a,b,c,d,e){var s,r,q,p,o,n,m,l="className",k=null,j="style",i=a.i(0,l),h=i==null?k:J.v(i),g=a.i(0,j)
i=c==null
s=i?k:c.T()
if(s==null)s=B.b
A:{if(t.G.b(g)){r=g
break A}if(typeof g=="string"){r=A.aB(["_cssText",g],t.N,t.X)
break A}r=B.b
break A}q=A.js(d,B.b,s,e,r)
r=t.N
s=t.X
p=A.b7(a,r,s)
p.V(0,j)
if(i)o=k
else o=c.a9!=null||c.aa!=null||c.ab!=null||c.ac!=null||c.a8!=null||c.av!=null||c.aw!=null||c.az!=null||c.aA!=null||c.aB!=null
if(o===!0){c.toString
n="flint-s-"+B.q.dM(A.lR(A.lM(c)),36)}else n=k
m=A.mm(A.n([h,b,n],t.d4))
s=A.b7(p,r,s)
if(m.length!==0)s.j(0,l,m)
if(n!=null){c.toString
s.j(0,"_flintStyleCss",A.lL(n,c))}if(q.a!==0){if(typeof g=="string"){i=i?k:c.T()
i=new A.ab(A.n([A.hB(A.js(d,B.b,i==null?B.b:i,e,B.b)),g],t.s),t.h.a(new A.hx()),t.B).E(0,"; ")}else i=q
s.j(0,j,i)}return s},
js(a,b,c,d,e){var s,r,q,p,o,n,m=A.a3(t.N,t.X)
for(s=[a,b,c,d,e],r=s.length,q=0;q<r;++q)for(p=s[q].gJ(),p=p.gt(p);p.m();){o=p.gq()
n=o.b
if(n!=null&&o.a!=="_cssText")m.j(0,o.a,n)}return m},
bI(a,b){var s,r,q=[]
if(a!=null)q.push(a)
B.a.H(q,b)
s=A.a1(q)
r=s.h("I<1,x>")
q=A.aF(new A.I(q,s.h("x(1)").a(A.hf()),r),r.h("a4.E"))
q.$flags=1
return q},
mv(a){var s
if(a instanceof A.x)return a
if(a instanceof A.V)return new A.b2(a)
if(t.c.b(a))return new A.b3(J.im(a,A.hf(),t.w).cb(0,!1))
s=a==null?null:J.v(a)
return new A.aM(s==null?"":s)},
mm(a){var s=A.a1(a)
return new A.a0(new A.ab(a,s.h("O(1)").a(new A.ht()),s.h("ab<1>")),s.h("c(1)").a(new A.hu()),s.h("a0<1,c>")).E(0," ")},
hB(a){var s=A.q(a).h("H<1,2>")
return new A.a0(new A.ab(new A.H(a,s),s.h("O(d.E)").a(new A.hC()),s.h("ab<d.E>")),s.h("c(d.E)").a(new A.hD()),s.h("a0<d.E,c>")).E(0,"; ")},
lL(a,b){var s,r,q,p,o,n=A.n([],t.s)
for(s=b.gbi(),s=new A.H(s,A.q(s).h("H<1,2>")).gt(0),r="."+a;s.m();){q=s.d
p=A.i8(q.b.T())
if(p.length===0)continue
B.a.B(n,r+q.a+" { "+p+"; }")}for(s=b.gc9(),s=new A.H(s,A.q(s).h("H<1,2>")).gt(0);s.m();){q=s.d
p=A.i8(q.b.T())
if(p.length===0)continue
o=q.a.c
B.a.B(n,'[data-theme="'+o+'"] .'+a+", ."+a+'[data-theme="'+o+'"] { '+p+"; }")}for(s=b.gbS(),s=new A.H(s,A.q(s).h("H<1,2>")).gt(0);s.m();){q=s.d
p=A.i8(q.b.T())
if(p.length===0)continue
B.a.B(n,"@media (min-width: "+q.a.c+"px) { ."+a+" { "+p+"; } }")}return B.a.E(n,"\n")},
lM(a){var s,r=a.gbi(),q=A.q(r).h("H<1,2>"),p=t.N
r=A.aF(A.dh(new A.H(r,q),q.h("c(d.E)").a(new A.h9()),q.h("d.E"),p),p)
q=a.gc9()
s=A.q(q).h("H<1,2>")
B.a.H(r,A.dh(new A.H(q,s),s.h("c(d.E)").a(new A.ha()),s.h("d.E"),p))
s=a.gbS()
q=A.q(s).h("H<1,2>")
B.a.H(r,A.dh(new A.H(s,q),q.h("c(d.E)").a(new A.hb()),q.h("d.E"),p))
return B.a.E(r,"|")},
i8(a){var s=A.q(a).h("H<1,2>")
return new A.a0(new A.ab(new A.H(a,s),s.h("O(d.E)").a(new A.hc()),s.h("ab<d.E>")),s.h("c(d.E)").a(new A.hd()),s.h("a0<d.E,c>")).E(0,"; ")},
lR(a){var s,r,q,p
for(s=new A.bM(a),r=t.e8,s=new A.aE(s,s.gp(0),r.h("aE<A.E>")),r=r.h("A.E"),q=2166136261;s.m();){p=s.d
q=((q^(p==null?r.a(p):p))>>>0)*16777619>>>0}return q},
hx:function hx(){},
ht:function ht(){},
hu:function hu(){},
hC:function hC(){},
hD:function hD(){},
h9:function h9(){},
ha:function ha(){},
hb:function hb(){},
hc:function hc(){},
hd:function hd(){},
x:function x(){},
aM:function aM(a){this.a=a},
b3:function b3(a){this.a=a},
ag:function ag(a,b,c){this.a=a
this.b=b
this.c=c},
b2:function b2(a){this.a=a},
iu(a){var s,r,q=a.i(0,"component")
q=q==null?null:J.v(q)
if(q==null)q=""
s=A.l8(a.i(0,"props"))
r=a.i(0,"url")
if(r!=null)J.v(r)
r=a.i(0,"version")
if(r!=null)J.v(r)
return new A.bR(q,s)},
m8(a,b,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="from",d="to",c={}
c.a=s
c.a=null
r=v.G
q=A.T(A.e(r.document).querySelector(a))
if(q==null)throw A.k(A.aS('No element found for selector "'+a+'".'))
p=A.ar(q.getAttribute("data-flint-flavor"))
if(p==null){p=A.T(A.e(r.document).querySelector('meta[name="flint-flavor"]'))
p=p==null?f:A.ar(p.getAttribute("content"))
o=p}else o=p
if(o==null)o=""
if(o.length!==0)B.c.K(o.toLowerCase())
n=A.ll(a0,f,f)
p=n!=null
if(p&&A.ar(q.getAttribute("data-theme"))==null)q.setAttribute("data-theme",n.c)
if(p){p=$.hG()
p.b=B.E
p.c="flint.theme.mode"
p.d=q
m=p.a
l=p.da()
if(l==null)l=p.dc()
if(l==null)l=n
m.a=m.$ti.c.a(l)
m.c7()
p.bo(m.a)}p=t.r
A.ig(A.iK(f,f,f,A.n([new A.aG("flint-spin",A.n([new A.a_(e,A.a(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.al("rotate("+A.i(0,!1)+")"),f,f,f,f,f,f,f,f)),new A.a_(d,A.a(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.al("rotate("+A.i("360deg",!1)+")"),f,f,f,f,f,f,f,f))],p)),new A.aG("flint-fade-in",A.n([new A.a_(e,B.bf),new A.a_(d,B.bt)],p)),new A.aG("flint-slide-up",A.n([new A.a_(e,B.bs),new A.a_(d,B.a4)],p)),new A.aG("flint-slide-down",A.n([new A.a_(e,B.bH),new A.a_(d,B.a4)],p)),new A.aG("flint-scale-in",A.n([new A.a_(e,B.bC),new A.a_(d,B.bl)],p))],t.O),f,"flint-animations",f,f))
k=A.l3(f,f,f)
if(k!=null)A.ig(k)
A.ig(a0)
for(j=0;!1;++j)A.mq(B.d6[j])
i=A.ar(q.getAttribute("data-flint-page"))
if(i==null||B.c.K(i).length===0)A.bn(A.aS("Missing data-flint-page payload on Flint app root."))
h=B.D.b4(i,f)
if(!t.P.b(h))A.bn(A.aS("Invalid Flint page payload."))
g=A.iu(h)
p=t.N
c.b=0
p=new A.hk(c,q,B.d7,b,f,f,new A.en(q,A.a3(p,t.k),A.eN(p)))
m=new A.hj(c,a,q,p)
p.$2(g,0)
A.e(r.window).addEventListener("flint:navigate",A.h7(new A.hh(m)))
A.e(r.window).addEventListener("popstate",A.h7(new A.hi(m)))},
l3(a,b,c){return null},
ll(a,b,c){var s=a.c
s=s==null?null:s.c
return s},
l8(a){if(t.P.b(a))return a
if(t.I.b(a))return a.bc(0,new A.h0(),t.N,t.z)
return B.O},
le(a){var s,r=v.G,q=A.r(A.e(A.e(r.window).location).pathname),p=A.r(A.e(A.e(r.window).location).search),o=A.e(new r.XMLHttpRequest())
r=new A.S($.N,t.bJ)
s=new A.cm(r,t.cp)
o.open("GET",q+p,!0)
o.setRequestHeader("Accept","text/html")
p=t.bX
q=t.m
A.hX(o,"load",p.a(new A.h5(o,s,a)),!1,q)
A.hX(o,"error",p.a(new A.h6(s)),!1,q)
o.send()
return r},
lW(a){var s,r,q,p=A.dy("<title[^>]*>(.*?)</title>",!1,!0).dB(a)
if(p==null)return null
s=p.b
if(1>=s.length)return A.D(s,1)
r=s[1]
if(r==null)r=""
q=A.e(A.e(v.G.document).createElement("textarea"))
q.innerHTML=r
s=A.ar(q.textContent)
return B.c.K(s==null?r:s)},
bR:function bR(a,b){this.a=a
this.b=b},
cZ:function cZ(){},
hk:function hk(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
hj:function hj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hh:function hh(a){this.a=a},
hi:function hi(a){this.a=a},
h0:function h0(){},
h5:function h5(a,b,c){this.a=a
this.b=b
this.c=c},
h6:function h6(a){this.a=a},
cq:function cq(a,b){this.a=a
this.b=b},
dB:function dB(a,b,c){this.a=a
this.b=b
this.$ti=c},
fk:function fk(a,b){this.a=a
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
fj:function fj(a){this.a=a},
fi:function fi(){},
bJ:function bJ(){},
ee:function ee(){},
dg:function dg(){},
dP:function dP(){},
hH(a){return new A.f(a)},
eh(a,b,c,d){return new A.f("rgba("+a+", "+b+", "+c+", "+A.z(d)+")")},
a(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7){return new A.m(e4,d0,g3,c0,d6,d3,d5,d2,a3,b6,b,c4,c3,a5,a7,b0,a8,a9,a6,b8,b9,e5,f8,e8,o,c5,g7,e0,e2,e3,p,e9,f0,d,d7,f9,e,d1,b3,b4,b5,c9,c6,r,f4,f7,f5,f6,g2,g5,e1,s,e7,f,e6,l,h,n,m,i,k,j,d9,f2,d8,b7,g,g1,g0,c,g4,c1,b1,b2,a,a2,q,f1,a4,c2,c8,a1,f3,d4,c7,g6,a0)},
lO(a){return null},
lE(a){return null},
iw(a,b){var s=A.a1(b)
return new A.d2("linear-gradient("+a+"deg, "+new A.I(b,s.h("c(1)").a(A.jx()),s.h("I<1,c>")).E(0,", ")+")")},
eB(a,b){var s=A.i(a,!1),r=A.a1(b)
return new A.d2("radial-gradient("+("circle at "+s)+", "+new A.I(b,r.h("c(1)").a(A.jx()),r.h("I<1,c>")).E(0,", ")+")")},
ec(a){var s
if(a.length===0)throw A.k(A.cM(a,"layers","Must not be empty."))
s=A.a1(a)
return new A.eb(new A.I(a,s.h("c(1)").a(A.mt()),s.h("I<1,c>")).E(0,", "))},
lk(a){A.ah(a)
if(a instanceof A.a9)return a.n()
return A.i(a,!1)},
lj(a){var s
if(typeof a=="number"){B.q.cf(a,1)
s=B.q.dL(a)
return""+s+"%"}return A.i(a,!1)},
kB(a,b){return new A.b(a,b)},
dJ(a,b){return new A.b("color."+a,b)},
hO(a){return new A.a_("from",a)},
hP(a){return new A.a_("to",a)},
c0(a,b){return new A.a_(a,b)},
dF(a,b){return new A.aG(a,b)},
iK(a,b,c,d,e,f,g,h){return new A.fb(f,g,h,c,b,a,e,d)},
ih(a){var s=A.q(a).h("H<1,2>")
return new A.a0(new A.ab(new A.H(a,s),s.h("O(d.E)").a(new A.hy()),s.h("ab<d.E>")),s.h("c(d.E)").a(new A.hz()),s.h("a0<d.E,c>")).E(0,"; ")},
lN(a,b){if((b==null?null:B.c.K(J.v(b)).toLowerCase())!=="none")return""
return B.a.E(A.n([a+"::-webkit-scrollbar { width: 0; height: 0; display: none; }",a+"::-webkit-scrollbar-track { background: transparent; }",a+"::-webkit-scrollbar-thumb { background: transparent; }"],t.s),"\n")},
ka(a,b,c){return new A.l(c,null,a,b)},
k9(a){return new A.l(a,a,a,a)},
hI(a,b){return new A.l(b,a,b,a)},
iM(a){return new A.X(""+a+"%")},
ac(a,b,c){return new A.ap(c,a,b)},
Z(a){return new A.ap(1,a,"solid")},
dH(a){return new A.al("translate3d("+A.i(0,!1)+", "+A.i(a,!1)+", "+A.i(0,!1)+")")},
iO(a){return new A.al("translateX("+A.i(a,!1)+")")},
dG(a){return new A.al("rotate("+A.i(a,!1)+")")},
hT(a){var s
if(a.length===0)throw A.k(A.cM(a,"transforms","Must not be empty."))
s=A.a1(a)
return new A.al(new A.I(a,s.h("c(1)").a(new A.fq()),s.h("I<1,c>")).E(0," "))},
hU(a,b,c){return new A.av(a+" "+b+"ms "+c.a)},
kA(a){var s
if(a.length===0)throw A.k(A.cM(a,"transitions","Must not be empty."))
s=A.a1(a)
return new A.av(new A.I(a,s.h("c(1)").a(new A.fr()),s.h("I<1,c>")).E(0,", "))},
i(a,b){A.e4(b)
if(a==null)return""
if(a instanceof A.b)return a.n()
if(a instanceof A.X)return a.a
if(a instanceof A.cY)return a.n()
if(a instanceof A.ap)return a.n()
if(a instanceof A.a5)return a.n()
if(typeof a=="number")return b?B.af.k(a):A.z(a)+"px"
return J.v(a)},
lZ(a){var s,r,q,p=A.a3(t.N,t.X)
for(s=new A.H(a,A.q(a).h("H<1,2>")).gt(0);s.m();){r=s.d
q=r.b
if(q!=null&&!J.U(q,""))p.j(0,r.a,q)}return p},
lJ(a){var s,r=B.c.K(a),q=A.dy("[^a-zA-Z0-9_-]+",!0,!1)
r=A.cH(r,q,"-")
q=A.dy("^-+|-+$",!0,!1)
s=A.cH(r,q,"")
return s.length===0?"style":s},
f:function f(a){this.a=a},
m:function m(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7){var _=this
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
_.bT=c8
_.bU=c9
_.bV=d0
_.bW=d1
_.am=d2
_.bX=d3
_.an=d4
_.ao=d5
_.dq=d6
_.ap=d7
_.b8=d8
_.dr=d9
_.b9=e0
_.ds=e1
_.bY=e2
_.ba=e3
_.aq=e4
_.ar=e5
_.dt=e6
_.bZ=e7
_.c_=e8
_.au=e9
_.c0=f0
_.c1=f1
_.a8=f2
_.av=f3
_.aw=f4
_.az=f5
_.du=f6
_.dv=f7
_.dw=f8
_.dz=f9
_.dA=g0
_.aA=g1
_.aB=g2
_.a9=g3
_.aa=g4
_.ab=g5
_.ac=g6
_.aC=g7},
d2:function d2(a){this.a=a},
eb:function eb(a){this.a=a},
d3:function d3(a){this.a=a},
cY:function cY(){},
a9:function a9(a,b){this.a=a
this.b=b},
ay:function ay(a,b,c){this.c=a
this.a=b
this.b=c},
dK:function dK(a){this.a=a},
aj:function aj(a,b,c){this.c=a
this.a=b
this.b=c},
b:function b(a,b){this.a=a
this.b=b},
d_:function d_(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=d},
ez:function ez(a,b,c){this.a=a
this.b=b
this.c=c},
a_:function a_(a,b){this.a=a
this.b=b},
aG:function aG(a,b){this.a=a
this.b=b},
fo:function fo(){},
fp:function fp(){},
fb:function fb(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.e=d
_.f=e
_.r=f
_.w=g
_.y=h},
fc:function fc(){},
hy:function hy(){},
hz:function hz(){},
l:function l(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
el:function el(a){this.a=a},
X:function X(a){this.a=a},
ap:function ap(a,b,c){this.a=a
this.b=b
this.c=c},
a5:function a5(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=d},
al:function al(a){this.a=a},
fq:function fq(){},
fn:function fn(a){this.a=a},
d0:function d0(a){this.a=a},
ed:function ed(){},
fd:function fd(){},
ek:function ek(a){this.a=a},
du:function du(a){this.a=a},
fs:function fs(){},
em:function em(){},
ft:function ft(a){this.a=a},
av:function av(a){this.a=a},
fr:function fr(){},
hS:function hS(a){this.a=a},
b0:function b0(a,b,c){this.c=a
this.a=b
this.b=c},
cX:function cX(a,b,c){this.c=a
this.a=b
this.b=c},
cJ:function cJ(a,b,c){this.c=a
this.a=b
this.b=c},
c_:function c_(a,b,c){this.c=a
this.a=b
this.b=c},
c9:function c9(a,b,c){this.c=a
this.a=b
this.b=c},
aY(a,b,c,d,e,f,g){var s=A.b7(e,t.N,t.X),r=e.i(0,"type")
s.j(0,"type",r==null?"button":r)
s.j(0,"onClick",d)
s=A.aV(s,null,A.m3(!1,!1,B.bd,f,g).Z(c),B.b,B.b)
r=A.n([],t.Y)
B.a.H(r,A.bI(a==null?null:a,b))
return new A.bq("button",s,r)},
bq:function bq(a,b,c){this.a=a
this.b=b
this.c=c},
fh:function fh(a,b,c){this.a=a
this.b=b
this.c=c},
az(a,b,c){var s,r,q="currentColor",p=t.N,o=t.X,n=A.b7(B.b,p,o)
n.j(0,"xmlns","http://www.w3.org/2000/svg")
n.j(0,"viewBox","0 0 24 24")
n.j(0,"fill","none")
n.j(0,"stroke",q)
n.j(0,"stroke-width",2)
n.j(0,"stroke-linecap","round")
n.j(0,"stroke-linejoin","round")
n.j(0,"focusable","false")
n.j(0,"aria-hidden","true")
s=A.jb(c)
r=A.jb(c)
p=A.aV(n,null,null,A.aB(["display","inline-block","width",s,"height",r,"color",b==null?q:b,"vertical-align","middle","flex-shrink",0],p,o),B.b)
o=A.n([],t.Y)
n=a.c
s=A.a1(n)
B.a.H(o,new A.I(n,s.h("x(1)").a(new A.eF()),s.h("I<1,x>")))
return new A.d5("svg",p,o)},
jb(a){return""+a+"px"},
aA:function aA(a,b){this.a=a
this.c=b},
R:function R(a){this.b=a},
d5:function d5(a,b,c){this.a=a
this.b=b
this.c=c},
eF:function eF(){},
t(a,b){return new A.bP("div",A.aV(B.b,null,b,B.b,B.b),A.bI(null,a))},
bP:function bP(a,b,c){this.a=a
this.b=b
this.c=c},
d6:function d6(a,b,c){this.a=a
this.b=b
this.c=c},
at(a,b,c,d,e){var s=A.b7(B.b,t.N,t.X)
s.j(0,"href",d)
if(e!=null)s.j(0,"target",e)
return new A.df("a",A.aV(s,null,c,B.b,B.b),A.bI(a,b))},
df:function df(a,b,c){this.a=a
this.b=b
this.c=c},
aa(a,b){var s=null,r=b.x
if(r===B.i)r=B.e
else if(r==null)r=B.e
return new A.dz("div",A.aV(B.b,s,A.a(s,b.z,s,s,b.p4,b.an,s,b.ap,s,s,s,s,s,s,b.fx,s,s,b.x2,b.am,s,s,s,r,s,s,s,B.a9,s,s,b.ay,s,s,s,b.rx,b.ry,b.y,s,s,s,b.d,s,s,b.as,s,b.fy,s,b.ab,s,s,b.b,s,s,b.f,b.aa,b.r,b.e,s,b.ar,s,b.id,s,s,s,b.a,b.dx,b.ao,s,b.fr,s,s,s,b.aq,b.a9,b.xr,s,s,s,b.dy,b.p3,b.au,s,s,b.c,s,s,b.ac,b.go),B.du,B.b),A.bI(s,a))},
dz:function dz(a,b,c){this.a=a
this.b=b
this.c=c},
m3(a,b,c,d,e){var s=null,r=$.jT().Z(A.m4(c)).Z(A.m5(e,d)),q=A.a(A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.al("scale(0.98)"),s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"none",s,s,s,s,s,s,s,s,s,s,s,s,new A.a5(0,0,3,A.jy(d)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"none",s,s,s,s,s,s,s,s,s,s,s,s,new A.a5(0,0,3,A.jy(d)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return r.Z(q)},
m4(a){var s
switch(a.a){case 0:s=B.by
break
case 1:s=B.br
break
case 2:s=B.bG
break
case 3:s=B.bF
break
default:s=null}return s},
m5(a,b){var s,r=null
switch(a.a){case 0:s=A.a(r,r,r,r,r,A.jA(b),r,A.Z(A.jA(b)),r,r,r,r,r,r,r,r,r,A.my(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 1:s=A.a(r,r,r,r,r,A.jz(b),r,A.Z(A.jz(b)),r,r,r,r,r,r,r,r,r,A.ii(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 2:s=A.a(r,r,r,r,r,B.l,r,A.Z(A.mx(b)),r,r,r,r,r,r,r,r,r,A.ii(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 3:s=A.a(r,r,r,r,r,B.l,r,B.aq,r,r,r,r,r,r,r,r,r,A.ii(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
default:s=r}return s},
jA(a){var s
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
jz(a){var s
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
mx(a){var s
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
ii(a){var s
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
my(a){var s
switch(a.a){case 3:s=new A.b("color.warningOnSolid","#111827").n()
break
default:s=new A.b("color.onSolid","#ffffff").n()
break}return s},
jy(a){var s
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
dL:function dL(a,b){this.a=a
this.b=b},
ei:function ei(a,b){this.a=a
this.b=b},
bK:function bK(a,b){this.a=a
this.b=b},
lV(a){var s
switch(a){case"light":s=B.B
break
case"dark":s=B.p
break
default:s=null
break}return s},
ey:function ey(a){var _=this
_.a=a
_.d=_.c=_.b=null},
cK:function cK(a,b,c){var _=this
_.y=a
_.z=b
_.e=_.d=null
_.f=!1
_.a=c
_.b=null
_.c=!1},
d4:function d4(a,b,c,d){var _=this
_.y=a
_.z=b
_.Q=c
_.e=_.d=null
_.f=!1
_.a=d
_.b=null
_.c=!1},
eD:function eD(a){this.a=a},
eE:function eE(a,b,c){this.a=a
this.b=b
this.c=c},
eC:function eC(a,b,c){this.a=a
this.b=b
this.c=c},
bv:function bv(a,b){var _=this
_.y=a
_.e=_.d=null
_.f=!1
_.a=b
_.b=null
_.c=!1},
ff:function ff(){},
fg:function fg(){},
cW:function cW(a,b){var _=this
_.d=a
_.a=b
_.b=null
_.c=!1},
d1:function d1(a){var _=this
_.e=_.d=null
_.f=!1
_.a=a
_.b=null
_.c=!1},
ds:function ds(a,b){var _=this
_.d=a
_.r=_.f=_.e=!1
_.a=b
_.b=null
_.c=!1},
f0:function f0(a){this.a=a},
f_:function f_(a){this.a=a},
eV:function eV(a){this.a=a},
eU:function eU(a){this.a=a},
f2:function f2(a){this.a=a},
f1:function f1(a){this.a=a},
f8:function f8(a){this.a=a},
f7:function f7(){},
f5:function f5(a){this.a=a},
f4:function f4(a){this.a=a},
f6:function f6(a){this.a=a},
f3:function f3(a){this.a=a},
eY:function eY(a){this.a=a},
eX:function eX(a){this.a=a},
eZ:function eZ(a){this.a=a},
eW:function eW(a){this.a=a},
eS:function eS(a){this.a=a},
eR:function eR(a){this.a=a},
eT:function eT(a){this.a=a},
eQ:function eQ(a){this.a=a},
cf:function cf(a,b,c){var _=this
_.y=a
_.z=b
_.e=_.d=null
_.f=!1
_.a=c
_.b=null
_.c=!1},
hX(a,b,c,d,e){var s=A.m_(new A.fF(c),t.m)
s=s==null?null:A.h7(s)
if(s!=null)a.addEventListener(b,s,!1)
return new A.cp(a,b,s,!1,e.h("cp<0>"))},
m_(a,b){var s=$.N
if(s===B.o)return a
return s.dg(a,b)},
hJ:function hJ(a,b){this.a=a
this.$ti=b},
fE:function fE(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
cp:function cp(a,b,c,d,e){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
fF:function fF(a){this.a=a},
mo(){A.m8("#app",A.aB(["ShowcaseDetail",new A.hv()],t.N,t.ex),$.jU())},
hv:function hv(){},
jB(a){return v.mangledGlobalNames[a]},
mu(a){throw A.a2(new A.de("Field '"+a+"' has been assigned during initialization."),new Error())},
h7(a){var s
if(typeof a=="function")throw A.k(A.cL("Attempting to rewrap a JS function.",null))
s=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.lb,a)
s[$.ij()]=a
return s},
lb(a,b,c){t.Z.a(a)
if(A.J(c)>=1)return a.$1(b)
return a.$0()},
ho(a,b,c){var s=A.a1(b),r=s.h("I<1,x>")
s=A.aF(new A.I(b,s.h("x(1)").a(A.hf()),r),r.h("a4.E"))
s.$flags=1
return new A.ag(a,c,s)},
ig(a){var s,r,q,p,o=a.a
if($.jh.C(0,o))return
s=a.gak()
if(B.c.K(s).length===0)return
r=v.G
q=A.T(A.e(r.document).querySelector("head"))
if(q==null)return
p=A.e(A.e(r.document).createElement("style"))
p.setAttribute("data-flint-root-design",o)
p.textContent=s
A.e(q.appendChild(p))
$.jh.B(0,o)},
mq(a){var s,r,q
if($.ji.C(0,a.gc6()))return
s=v.G
r=A.T(A.e(s.document).querySelector("head"))
if(r==null)return
q=A.e(A.e(s.document).createElement("style"))
q.setAttribute("data-flint-stylesheet",a.gc6())
q.textContent=a.gak()
A.e(r.appendChild(q))
$.ji.B(0,a.gc6())},
iP(a,b){return A.h4("h2",a,null,B.b,B.b,b)},
ch(a,b){return A.h4("p",a,null,B.b,B.b,b)},
L(a,b){return A.h4("span",a,null,B.b,B.b,b)},
h4(a,b,c,d,e,f){return new A.ag(a,A.aV(d,c,f,B.b,e),A.bI(b,B.f))},
jo(a){var s=null,r=A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,a,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"contain",s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,a,s,s,s,s),q=A.b7(B.b,t.N,t.X)
q.j(0,"src","/logo-icon.png")
q.j(0,"alt","Flint Dart logo")
q.j(0,"width",A.i(a,!1))
q.j(0,"height",A.i(a,!1))
q.j(0,"loading","lazy")
q.j(0,"decoding","async")
return new A.d6("img",A.aV(q,s,r,B.dq,B.b),B.ag)}},B={}
var w=[A,J,B]
var $={}
A.hM.prototype={}
J.d8.prototype={
G(a,b){return a===b},
gF(a){return A.dw(a)},
k(a){return"Instance of '"+A.dx(a)+"'"},
gI(a){return A.bi(A.i3(this))}}
J.da.prototype={
k(a){return String(a)},
gF(a){return a?519018:218159},
gI(a){return A.bi(t.y)},
$iF:1,
$iO:1}
J.bT.prototype={
G(a,b){return null==b},
k(a){return"null"},
gF(a){return 0},
$iF:1}
J.bX.prototype={$iM:1}
J.aP.prototype={
gF(a){return 0},
k(a){return String(a)}}
J.dv.prototype={}
J.b9.prototype={}
J.aO.prototype={
k(a){var s=a[$.jD()]
if(s==null)s=a[$.ij()]
if(s==null)return this.cl(a)
return"JavaScript function for "+J.v(s)},
$iaN:1}
J.bW.prototype={
gF(a){return 0},
k(a){return String(a)}}
J.bY.prototype={
gF(a){return 0},
k(a){return String(a)}}
J.B.prototype={
B(a,b){A.a1(a).c.a(b)
a.$flags&1&&A.e7(a,29)
a.push(b)},
H(a,b){var s
A.a1(a).h("d<1>").a(b)
a.$flags&1&&A.e7(a,"addAll",2)
if(Array.isArray(b)){this.co(a,b)
return}for(s=J.bo(b);s.m();)a.push(s.gq())},
co(a,b){var s,r
t.t.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.k(A.ad(a))
for(r=0;r<s;++r)a.push(b[r])},
di(a){a.$flags&1&&A.e7(a,"clear","clear")
a.length=0},
X(a,b,c){var s=A.a1(a)
return new A.I(a,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("I<1,2>"))},
E(a,b){var s,r=A.iD(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.j(r,s,A.z(a[s]))
return r.join(b)},
O(a,b){if(!(b>=0&&b<a.length))return A.D(a,b)
return a[b]},
gc2(a){if(a.length>0)return a[0]
throw A.k(A.ki())},
ai(a,b){var s,r
A.a1(a).h("O(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.k(A.ad(a))}return!1},
dn(a,b){var s,r
A.a1(a).h("O(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.k(A.ad(a))}return!0},
C(a,b){var s
for(s=0;s<a.length;++s)if(J.U(a[s],b))return!0
return!1},
gD(a){return a.length===0},
gc5(a){return a.length!==0},
k(a){return A.hL(a,"[","]")},
gt(a){return new J.aX(a,a.length,A.a1(a).h("aX<1>"))},
gF(a){return A.dw(a)},
gp(a){return a.length},
i(a,b){if(!(b>=0&&b<a.length))throw A.k(A.hl(a,b))
return a[b]},
j(a,b,c){A.a1(a).c.a(c)
a.$flags&2&&A.e7(a)
if(!(b>=0&&b<a.length))throw A.k(A.hl(a,b))
a[b]=c},
cc(a,b){return new A.ba(a,b.h("ba<0>"))},
$ip:1,
$id:1,
$iy:1}
J.d9.prototype={
dO(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.dx(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.eG.prototype={}
J.aX.prototype={
gq(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.cI(q)
throw A.k(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iP:1}
J.bU.prototype={
dL(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.k(A.dO(""+a+".toInt()"))},
dM(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.k(A.cb(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.D(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.bn(A.dO("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.D(p,1)
s=p[1]
if(3>=r)return A.D(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.c.cg("0",o)},
k(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gF(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
cf(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
bM(a,b){var s
if(a>0)s=this.d8(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
d8(a,b){return b>31?0:a>>>b},
gI(a){return A.bi(t.o)},
$iE:1,
$ibm:1}
J.bS.prototype={
gI(a){return A.bi(t.S)},
$iF:1,
$ih:1}
J.db.prototype={
gI(a){return A.bi(t.i)},
$iF:1}
J.b4.prototype={
bR(a,b){return new A.e1(b,a,0)},
L(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
a_(a,b,c){return a.substring(b,A.ku(b,c,a.length))},
bj(a,b){return this.a_(a,b,null)},
K(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.D(p,0)
if(p.charCodeAt(0)===133){s=J.kn(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.D(p,r)
q=p.charCodeAt(r)===133?J.ko(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
cg(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.k(B.aJ)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
k(a){return a},
gF(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gI(a){return A.bi(t.N)},
gp(a){return a.length},
$iF:1,
$ifa:1,
$ic:1}
A.bz.prototype={
gt(a){var s=this.a
return new A.bL(s.gt(s),A.q(this).h("bL<1,2>"))},
gp(a){var s=this.a
return s.gp(s)},
gD(a){var s=this.a
return s.gD(s)},
C(a,b){return this.a.C(0,b)},
k(a){return this.a.k(0)}}
A.bL.prototype={
m(){return this.a.m()},
gq(){return this.$ti.y[1].a(this.a.gq())},
$iP:1}
A.aZ.prototype={}
A.co.prototype={$ip:1}
A.b_.prototype={
aj(a,b,c){return new A.b_(this.a,this.$ti.h("@<1,2>").v(b).v(c).h("b_<1,2,3,4>"))},
A(a){return this.a.A(a)},
i(a,b){return this.$ti.h("4?").a(this.a.i(0,b))},
j(a,b,c){var s=this.$ti
s.y[2].a(b)
s.y[3].a(c)
this.a.j(0,s.c.a(b),s.y[1].a(c))},
V(a,b){return this.$ti.h("4?").a(this.a.V(0,b))},
P(a,b){this.a.P(0,new A.eg(this,this.$ti.h("~(3,4)").a(b)))},
gM(){var s=this.$ti
return A.k3(this.a.gM(),s.c,s.y[2])},
gp(a){var s=this.a
return s.gp(s)},
gD(a){var s=this.a
return s.gD(s)},
gJ(){return this.a.gJ().X(0,new A.ef(this),this.$ti.h("u<3,4>"))}}
A.eg.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.h("~(1,2)")}}
A.ef.prototype={
$1(a){var s=this.a.$ti
s.h("u<1,2>").a(a)
return new A.u(s.y[2].a(a.a),s.y[3].a(a.b),s.h("u<3,4>"))},
$S(){return this.a.$ti.h("u<3,4>(u<1,2>)")}}
A.de.prototype={
k(a){return"LateInitializationError: "+this.a}}
A.bM.prototype={
gp(a){return this.a.length},
i(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.D(s,b)
return s.charCodeAt(b)}}
A.fe.prototype={}
A.p.prototype={}
A.a4.prototype={
gt(a){var s=this
return new A.aE(s,s.gp(s),A.q(s).h("aE<a4.E>"))},
gD(a){return this.gp(this)===0},
C(a,b){var s,r=this,q=r.gp(r)
for(s=0;s<q;++s){if(J.U(r.O(0,s),b))return!0
if(q!==r.gp(r))throw A.k(A.ad(r))}return!1},
E(a,b){var s,r,q,p=this,o=p.gp(p)
if(b.length!==0){if(o===0)return""
s=A.z(p.O(0,0))
if(o!==p.gp(p))throw A.k(A.ad(p))
for(r=s,q=1;q<o;++q){r=r+b+A.z(p.O(0,q))
if(o!==p.gp(p))throw A.k(A.ad(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.z(p.O(0,q))
if(o!==p.gp(p))throw A.k(A.ad(p))}return r.charCodeAt(0)==0?r:r}},
be(a,b){return this.bk(0,A.q(this).h("O(a4.E)").a(b))},
X(a,b,c){var s=A.q(this)
return new A.I(this,s.v(c).h("1(a4.E)").a(b),s.h("@<a4.E>").v(c).h("I<1,2>"))},
cb(a,b){var s=A.q(this).h("a4.E")
if(b)s=A.aF(this,s)
else{s=A.aF(this,s)
s.$flags=1
s=s}return s}}
A.aE.prototype={
gq(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s,r=this,q=r.a,p=J.e5(q),o=p.gp(q)
if(r.b!==o)throw A.k(A.ad(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.O(q,s);++r.c
return!0},
$iP:1}
A.a0.prototype={
gt(a){return new A.c3(J.bo(this.a),this.b,A.q(this).h("c3<1,2>"))},
gp(a){return J.e8(this.a)},
gD(a){return J.jY(this.a)}}
A.b1.prototype={$ip:1}
A.c3.prototype={
m(){var s=this,r=s.b
if(r.m()){s.a=s.c.$1(r.gq())
return!0}s.a=null
return!1},
gq(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iP:1}
A.I.prototype={
gp(a){return J.e8(this.a)},
O(a,b){return this.b.$1(J.jX(this.a,b))}}
A.ab.prototype={
gt(a){return new A.ck(J.bo(this.a),this.b,this.$ti.h("ck<1>"))},
X(a,b,c){var s=this.$ti
return new A.a0(this,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("a0<1,2>"))}}
A.ck.prototype={
m(){var s,r
for(s=this.a,r=this.b;s.m();)if(r.$1(s.gq()))return!0
return!1},
gq(){return this.a.gq()},
$iP:1}
A.ba.prototype={
gt(a){return new A.cl(J.bo(this.a),this.$ti.h("cl<1>"))}}
A.cl.prototype={
m(){var s,r
for(s=this.a,r=this.$ti.c;s.m();)if(r.b(s.gq()))return!0
return!1},
gq(){return this.$ti.c.a(this.a.gq())},
$iP:1}
A.ae.prototype={}
A.ci.prototype={}
A.by.prototype={}
A.j.prototype={$r:"+(1,2)",$s:1}
A.C.prototype={$r:"+(1,2,3)",$s:2}
A.bN.prototype={
aj(a,b,c){var s=A.q(this)
return A.iF(this,s.c,s.y[1],b,c)},
gD(a){return this.gp(this)===0},
k(a){return A.hQ(this)},
j(a,b,c){var s=A.q(this)
s.c.a(b)
s.y[1].a(c)
A.it()},
V(a,b){A.it()},
gJ(){return new A.bC(this.dm(),A.q(this).h("bC<u<1,2>>"))},
dm(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gJ(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gM(),o=o.gt(o),n=A.q(s),m=n.y[1],n=n.h("u<1,2>")
case 2:if(!o.m()){r=3
break}l=o.gq()
k=s.i(0,l)
r=4
return a.b=new A.u(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
bc(a,b,c,d){var s=A.a3(c,d)
this.P(0,new A.ej(this,A.q(this).v(c).v(d).h("u<1,2>(3,4)").a(b),s))
return s},
$iQ:1}
A.ej.prototype={
$2(a,b){var s=A.q(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.j(0,r.a,r.b)},
$S(){return A.q(this.a).h("~(1,2)")}}
A.w.prototype={
gp(a){return this.b.length},
gbw(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
A(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
i(a,b){if(!this.A(b))return null
return this.b[this.a[b]]},
P(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gbw()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gM(){return new A.cr(this.gbw(),this.$ti.h("cr<1>"))}}
A.cr.prototype={
gp(a){return this.a.length},
gD(a){return 0===this.a.length},
gt(a){var s=this.a
return new A.bd(s,s.length,this.$ti.h("bd<1>"))}}
A.bd.prototype={
gq(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iP:1}
A.bO.prototype={}
A.br.prototype={
gp(a){return this.b},
gD(a){return this.b===0},
gt(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.bd(s,s.length,r.$ti.h("bd<1>"))},
C(a,b){if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.cd.prototype={}
A.fu.prototype={
S(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.c8.prototype={
k(a){return"Null check operator used on a null value"}}
A.dc.prototype={
k(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.dN.prototype={
k(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.f9.prototype={
k(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.bQ.prototype={}
A.cz.prototype={
k(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iaR:1}
A.aL.prototype={
k(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.jC(r==null?"unknown":r)+"'"},
$iaN:1,
gdR(){return this},
$C:"$1",
$R:1,
$D:null}
A.cP.prototype={$C:"$0",$R:0}
A.cQ.prototype={$C:"$2",$R:2}
A.dI.prototype={}
A.dC.prototype={
k(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.jC(s)+"'"}}
A.bp.prototype={
G(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bp))return!1
return this.$_target===b.$_target&&this.a===b.a},
gF(a){return(A.jt(this.a)^A.dw(this.$_target))>>>0},
k(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.dx(this.a)+"'")}}
A.dA.prototype={
k(a){return"RuntimeError: "+this.a}}
A.aD.prototype={
gp(a){return this.a},
gD(a){return this.a===0},
gM(){return new A.b5(this,A.q(this).h("b5<1>"))},
gJ(){return new A.H(this,A.q(this).h("H<1,2>"))},
A(a){var s=this.b
if(s==null)return!1
return s[a]!=null},
H(a,b){A.q(this).h("Q<1,2>").a(b).P(0,new A.eH(this))},
i(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.dE(b)},
dE(a){var s,r,q=this.d
if(q==null)return null
s=this.cM(q,a)
r=this.c4(s,a)
if(r<0)return null
return s[r].b},
j(a,b,c){var s,r,q=this,p=A.q(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.bl(s==null?q.b=q.aT():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.bl(r==null?q.c=q.aT():r,b,c)}else q.dF(b,c)},
dF(a,b){var s,r,q,p,o=this,n=A.q(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.aT()
r=o.c3(a)
q=s[r]
if(q==null)s[r]=[o.aG(a,b)]
else{p=o.c4(q,a)
if(p>=0)q[p].b=b
else q.push(o.aG(a,b))}},
V(a,b){var s=this.d1(this.b,b)
return s},
P(a,b){var s,r,q=this
A.q(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.k(A.ad(q))
s=s.c}},
bl(a,b,c){var s,r=A.q(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.aG(b,c)
else s.b=c},
d1(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.de(s)
delete a[b]
return s.b},
bm(){this.r=this.r+1&1073741823},
aG(a,b){var s=this,r=A.q(s),q=new A.eL(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.bm()
return q},
de(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.bm()},
c3(a){return J.ax(a)&1073741823},
cM(a,b){return a[this.c3(b)]},
c4(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.U(a[r].a,b))return r
return-1},
k(a){return A.hQ(this)},
aT(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$iiB:1}
A.eH.prototype={
$2(a,b){var s=this.a,r=A.q(s)
s.j(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.q(this.a).h("~(1,2)")}}
A.eL.prototype={}
A.b5.prototype={
gp(a){return this.a.a},
gD(a){return this.a.a===0},
gt(a){var s=this.a
return new A.c2(s,s.r,s.e,this.$ti.h("c2<1>"))},
C(a,b){return this.a.A(b)}}
A.c2.prototype={
gq(){return this.d},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.ad(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iP:1}
A.eM.prototype={
gp(a){return this.a.a},
gD(a){return this.a.a===0},
gt(a){var s=this.a
return new A.b6(s,s.r,s.e,this.$ti.h("b6<1>"))}}
A.b6.prototype={
gq(){return this.d},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.ad(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iP:1}
A.H.prototype={
gp(a){return this.a.a},
gD(a){return this.a.a===0},
gt(a){var s=this.a
return new A.c1(s,s.r,s.e,this.$ti.h("c1<1,2>"))}}
A.c1.prototype={
gq(){var s=this.d
s.toString
return s},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.ad(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.u(s.a,s.b,r.$ti.h("u<1,2>"))
r.c=s.c
return!0}},
$iP:1}
A.hp.prototype={
$1(a){return this.a(a)},
$S:14}
A.hq.prototype={
$2(a,b){return this.a(a,b)},
$S:25}
A.hr.prototype={
$1(a){return this.a(A.r(a))},
$S:32}
A.aJ.prototype={
k(a){return this.bP(!1)},
bP(a){var s,r,q,p,o,n=this.cJ(),m=this.aQ(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.D(m,q)
o=m[q]
l=a?l+A.iI(o):l+A.z(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
cJ(){var s,r=this.$s
while($.fV.length<=r)B.a.B($.fV,null)
s=$.fV[r]
if(s==null){s=this.cB()
B.a.j($.fV,r,s)}return s},
cB(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.n(new Array(l),t.f)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.j(k,q,r[s])}}k=A.iE(k,!1,t.K)
k.$flags=3
return k}}
A.bA.prototype={
aQ(){return[this.a,this.b]},
G(a,b){if(b==null)return!1
return b instanceof A.bA&&this.$s===b.$s&&J.U(this.a,b.a)&&J.U(this.b,b.b)},
gF(a){return A.iG(this.$s,this.a,this.b,B.K)}}
A.bB.prototype={
aQ(){return[this.a,this.b,this.c]},
G(a,b){var s=this
if(b==null)return!1
return b instanceof A.bB&&s.$s===b.$s&&J.U(s.a,b.a)&&J.U(s.b,b.b)&&J.U(s.c,b.c)},
gF(a){var s=this
return A.iG(s.$s,s.a,s.b,s.c)}}
A.bV.prototype={
k(a){return"RegExp/"+this.a+"/"+this.b.flags},
gbA(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.iz(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
dB(a){var s=this.b.exec(a)
if(s==null)return null
return new A.ct(s)},
bR(a,b){return new A.dR(this,b,0)},
cI(a,b){var s,r=this.gbA()
if(r==null)r=A.ah(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.ct(s)},
$ifa:1,
$ikv:1}
A.ct.prototype={
gbh(){return this.b.index},
gb6(){var s=this.b
return s.index+s[0].length},
$ibs:1,
$icc:1}
A.dR.prototype={
gt(a){return new A.dS(this.a,this.b,this.c)}}
A.dS.prototype={
gq(){var s=this.d
return s==null?t.cz.a(s):s},
m(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.cI(l,s)
if(p!=null){m.d=p
o=p.gb6()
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
$iP:1}
A.dE.prototype={
gb6(){return this.a+this.c.length},
$ibs:1,
gbh(){return this.a}}
A.e1.prototype={
gt(a){return new A.e2(this.a,this.b,this.c)}}
A.e2.prototype={
m(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.dE(s,o)
q.c=r===q.c?r+1:r
return!0},
gq(){var s=this.d
s.toString
return s},
$iP:1}
A.bt.prototype={
gI(a){return B.fN},
$iF:1}
A.c6.prototype={}
A.di.prototype={
gI(a){return B.fO},
$iF:1}
A.bu.prototype={
gp(a){return a.length},
$iak:1}
A.c4.prototype={
i(a,b){A.bg(b,a,a.length)
return a[b]},
$ip:1,
$id:1,
$iy:1}
A.c5.prototype={$ip:1,$id:1,$iy:1}
A.dj.prototype={
gI(a){return B.fP},
$iF:1}
A.dk.prototype={
gI(a){return B.fQ},
$iF:1}
A.dl.prototype={
gI(a){return B.fR},
i(a,b){A.bg(b,a,a.length)
return a[b]},
$iF:1}
A.dm.prototype={
gI(a){return B.fS},
i(a,b){A.bg(b,a,a.length)
return a[b]},
$iF:1}
A.dn.prototype={
gI(a){return B.fT},
i(a,b){A.bg(b,a,a.length)
return a[b]},
$iF:1}
A.dp.prototype={
gI(a){return B.fV},
i(a,b){A.bg(b,a,a.length)
return a[b]},
$iF:1}
A.dq.prototype={
gI(a){return B.fW},
i(a,b){A.bg(b,a,a.length)
return a[b]},
$iF:1}
A.c7.prototype={
gI(a){return B.fX},
gp(a){return a.length},
i(a,b){A.bg(b,a,a.length)
return a[b]},
$iF:1}
A.dr.prototype={
gI(a){return B.fY},
gp(a){return a.length},
i(a,b){A.bg(b,a,a.length)
return a[b]},
$iF:1}
A.cu.prototype={}
A.cv.prototype={}
A.cw.prototype={}
A.cx.prototype={}
A.au.prototype={
h(a){return A.cE(v.typeUniverse,this,a)},
v(a){return A.j2(v.typeUniverse,this,a)}}
A.dX.prototype={}
A.fY.prototype={
k(a){return A.am(this.a,null)}}
A.dW.prototype={
k(a){return this.a}}
A.cA.prototype={$iaH:1}
A.fA.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:11}
A.fz.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:37}
A.fB.prototype={
$0(){this.a.$0()},
$S:9}
A.fC.prototype={
$0(){this.a.$0()},
$S:9}
A.fW.prototype={
cm(a,b){if(self.setTimeout!=null)self.setTimeout(A.hg(new A.fX(this,b),0),a)
else throw A.k(A.dO("`setTimeout()` not found."))}}
A.fX.prototype={
$0(){this.b.$0()},
$S:0}
A.dT.prototype={
b0(a){var s,r=this,q=r.$ti
q.h("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.bq(a)
else{s=r.a
if(q.h("as<1>").b(a))s.bt(a)
else s.bu(a)}},
b2(a,b){var s
if(b==null)b=A.e9(a)
s=this.a
if(this.b)s.aL(new A.ao(a,b))
else s.aI(new A.ao(a,b))}}
A.h1.prototype={
$1(a){return this.a.$2(0,a)},
$S:3}
A.h2.prototype={
$2(a,b){this.a.$2(1,new A.bQ(a,t.j.a(b)))},
$S:20}
A.he.prototype={
$2(a,b){this.a(A.J(a),b)},
$S:17}
A.a8.prototype={
gq(){var s=this.b
return s==null?this.$ti.c.a(s):s},
d3(a,b){var s,r,q
a=A.J(a)
b=b
s=this.a
for(;;)try{r=s(this,a,b)
return r}catch(q){b=q
a=1}},
m(){var s,r,q,p,o=this,n=null,m=0
for(;;){s=o.d
if(s!=null)try{if(s.m()){o.b=s.gq()
return!0}else o.d=null}catch(r){n=r
m=1
o.d=null}q=o.d3(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.iX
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
o.a=A.iX
throw n
return!1}if(0>=p.length)return A.D(p,-1)
o.a=p.pop()
m=1
continue}throw A.k(A.aS("sync*"))}return!1},
dT(a){var s,r,q=this
if(a instanceof A.bC){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.B(r,q.a)
q.a=s
return 2}else{q.d=J.bo(a)
return 2}},
$iP:1}
A.bC.prototype={
gt(a){return new A.a8(this.a(),this.$ti.h("a8<1>"))}}
A.ao.prototype={
k(a){return A.z(this.a)},
$iK:1,
ga1(){return this.b}}
A.dV.prototype={
b2(a,b){var s=this.a
if((s.a&30)!==0)throw A.k(A.aS("Future already completed"))
s.aI(A.lq(a,b))},
b1(a){return this.b2(a,null)}}
A.cm.prototype={
b0(a){var s,r=this.$ti
r.h("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.k(A.aS("Future already completed"))
s.bq(r.h("1/").a(a))}}
A.bb.prototype={
dH(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.ag(s,t.al.a(this.d),a.a,t.y,t.K)},
dD(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.Q.b(q))p=l.d4(l,q,m,a.b,o,n,t.j)
else p=l.ag(l,t.v.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.eK.b(A.aK(s))){if((r.c&1)!==0)throw A.k(A.cL("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.k(A.cL("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.S.prototype={
ca(a,b,c){var s,r,q,p=this.$ti
p.v(c).h("1/(2)").a(a)
s=$.N
if(s===B.o){if(b!=null&&!t.Q.b(b)&&!t.v.b(b))throw A.k(A.cM(b,"onError",u.c))}else{r=p.c
a=s.aX(s,c.h("@<0/>").v(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.lH(b,s)}q=new A.S(s,c.h("S<0>"))
r=b==null?1:3
this.aH(new A.bb(q,r,a,b,p.h("@<1>").v(c).h("bb<1,2>")))
return q},
bO(a,b,c){var s,r=this.$ti
r.v(c).h("1/(2)").a(a)
s=new A.S($.N,c.h("S<0>"))
this.aH(new A.bb(s,19,a,b,r.h("@<1>").v(c).h("bb<1,2>")))
return s},
d7(a){this.a=this.a&1|16
this.c=a},
ad(a){this.a=a.a&30|this.a&1
this.c=a.c},
aH(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.aH(a)
return}r.ad(s)}q=r.b
q.a6(q,new A.fH(r,a))}},
bE(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.bE(a)
return}m.ad(n)}l.a=m.af(a)
s=m.b
s.a6(s,new A.fL(l,m))}},
a5(){var s=t.F.a(this.c)
this.c=null
return this.af(s)},
af(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
bu(a){var s,r=this
r.$ti.c.a(a)
s=r.a5()
r.a=8
r.c=a
A.bc(r,s)},
cz(a){var s=this.a5()
this.ad(a)
A.bc(this,s)},
aL(a){var s=this.a5()
this.d7(a)
A.bc(this,s)},
bq(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("as<1>").b(a)){this.bt(a)
return}this.cv(a)},
cv(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.a6(s,new A.fJ(r,a))},
bt(a){A.hY(this.$ti.h("as<1>").a(a),this,!1)
return},
aI(a){var s
this.a^=2
s=this.b
s.a6(s,new A.fI(this,a))},
$ias:1}
A.fH.prototype={
$0(){A.bc(this.a,this.b)},
$S:0}
A.fL.prototype={
$0(){A.bc(this.b,this.a.a)},
$S:0}
A.fK.prototype={
$0(){A.hY(this.a.a,this.b,!0)},
$S:0}
A.fJ.prototype={
$0(){this.a.bu(this.b)},
$S:0}
A.fI.prototype={
$0(){this.a.aL(this.b)},
$S:0}
A.fO.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.bL(p,t.fO.a(q.d),t.z)}catch(o){s=A.aK(o)
r=A.bj(o)
if(k.c&&t.n.a(k.b.a.c).a===s){q=k.a
q.c=t.n.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.e9(q)
n=k.a
n.c=new A.ao(q,p)
q=n}q.b=!0
return}if(j instanceof A.S&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.n.a(j.c)
q.b=!0}return}if(j instanceof A.S){m=k.b.a
l=new A.S(m.b,m.$ti)
j.ca(new A.fP(l,m),new A.fQ(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.fP.prototype={
$1(a){this.a.cz(this.b)},
$S:11}
A.fQ.prototype={
$2(a,b){A.ah(a)
t.j.a(b)
this.a.aL(new A.ao(a,b))},
$S:16}
A.fN.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.ag(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.aK(k)
r=A.bj(k)
q=s
p=r
if(p==null)p=A.e9(q)
o=this.a
o.c=new A.ao(q,p)
o.b=!0}},
$S:0}
A.fM.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.n.a(l.a.a.c)
p=l.b
if(p.a.dH(s)&&p.a.e!=null){p.c=p.a.dD(s)
p.b=!1}}catch(o){r=A.aK(o)
q=A.bj(o)
p=t.n.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.e9(p)
m=l.b
m.c=new A.ao(p,n)
p=m}p.b=!0}},
$S:0}
A.dU.prototype={}
A.dD.prototype={
gp(a){var s,r,q=this,p={},o=new A.S($.N,t.fJ)
p.a=0
s=q.$ti
r=s.h("~(1)?").a(new A.fl(p,q))
t.g5.a(new A.fm(p,o))
A.hX(q.a,q.b,r,!1,s.c)
return o}}
A.fl.prototype={
$1(a){this.b.$ti.c.a(a);++this.a.a},
$S(){return this.b.$ti.h("~(1)")}}
A.fm.prototype={
$0(){var s=this.b,r=s.$ti,q=r.h("1/").a(this.a.a),p=s.a5()
r.c.a(q)
s.a=8
s.c=q
A.bc(s,p)},
$S:0}
A.e0.prototype={}
A.fw.prototype={
dK(a,b,c){var s,r,q,p,o=this
c.h("~(0)").a(a)
c.a(b)
try{q=o.ag(o,a,b,t.H,c)
return q}catch(p){s=A.aK(p)
r=A.bj(p)
o.aR(o,s,r)}},
df(a,b){return new A.fx(this,this.bH(this,b.h("0()").a(a),b),b)},
dg(a,b){return new A.fy(this,this.aX(this,b.h("~(0)").a(a),t.H,b),b)},
aR(a,b,c){var s,r,q,p,o,n,m,l
t.j.a(c)
s=null
if(s==null){A.lI(b,c)
return}r=s.gbg()
q=r.gdS()
p=$.N
try{$.N=q
s.dC(r,r.gaV(),a,b,c)
$.N=p}catch(m){o=A.aK(m)
n=A.bj(m)
$.N=p
l=b===o?c:n
q.aR(r,o,l)}},
bL(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.N
if(r===a)return b.$0()
s=r
$.N=a
try{r=b.$0()
return r}finally{$.N=s}q=null.gbg()
return null.dV(q,q.gaV(),a,b)},
ag(a,b,c,d,e){var s,r,q
d.h("@<0>").v(e).h("1(2)").a(b)
e.a(c)
r=$.N
if(r===a)return b.$1(c)
s=r
$.N=a
try{r=b.$1(c)
return r}finally{$.N=s}q=null.gbg()
return null.dC(q,q.gaV(),a,b,c)},
d4(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").v(f).v(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.N
if(r===a)return b.$2(c,d)
s=r
$.N=a
try{r=b.$2(c,d)
return r}finally{$.N=s}q=null.gbg()
return null.dW(q,q.gaV(),a,b,c,d)},
bH(a,b,c){c.h("0()").a(b)
return b},
aX(a,b,c,d){c.h("@<0>").v(d).h("1(2)").a(b)
return b},
bG(a,b,c,d,e){c.h("@<0>").v(d).v(e).h("1(2,3)").a(b)
return b},
cH(a,b,c){return null},
a6(a,b){A.i6(a,t.M.a(b))
return}}
A.fx.prototype={
$0(){var s=this.a
return s.bL(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.fy.prototype={
$1(a){var s=this.c
return this.a.dK(this.b,s.a(a),s)},
$S(){return this.c.h("~(0)")}}
A.h8.prototype={
$0(){A.kc(this.a,this.b)},
$S:0}
A.be.prototype={
gt(a){var s=this,r=new A.cs(s,s.r,s.$ti.h("cs<1>"))
r.c=s.e
return r},
gp(a){return this.a},
gD(a){return this.a===0},
C(a,b){var s,r
if(b!=="__proto__"){s=this.b
if(s==null)return!1
return t.e.a(s[b])!=null}else{r=this.cC(b)
return r}},
cC(a){var s=this.d
if(s==null)return!1
return this.aP(s[B.c.gF(a)&1073741823],a)>=0},
B(a,b){var s,r,q=this
q.$ti.c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.bn(s==null?q.b=A.hZ():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.bn(r==null?q.c=A.hZ():r,b)}else return q.cn(b)},
cn(a){var s,r,q,p=this
p.$ti.c.a(a)
s=p.d
if(s==null)s=p.d=A.hZ()
r=J.ax(a)&1073741823
q=s[r]
if(q==null)s[r]=[p.aU(a)]
else{if(p.aP(q,a)>=0)return!1
q.push(p.aU(a))}return!0},
V(a,b){var s=this.d0(b)
return s},
d0(a){var s,r,q,p,o=this.d
if(o==null)return!1
s=J.ax(a)&1073741823
r=o[s]
q=this.aP(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete o[s]
this.cw(p)
return!0},
bn(a,b){this.$ti.c.a(b)
if(t.e.a(a[b])!=null)return!1
a[b]=this.aU(b)
return!0},
bz(){this.r=this.r+1&1073741823},
aU(a){var s,r=this,q=new A.e_(r.$ti.c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.bz()
return q},
cw(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.bz()},
aP(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.U(a[r].a,b))return r
return-1},
$iiC:1}
A.e_.prototype={}
A.cs.prototype={
gq(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.k(A.ad(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iP:1}
A.A.prototype={
gt(a){return new A.aE(a,this.gp(a),A.bk(a).h("aE<A.E>"))},
O(a,b){return this.i(a,b)},
gD(a){return this.gp(a)===0},
gc5(a){return this.gp(a)!==0},
ai(a,b){var s,r
A.bk(a).h("O(A.E)").a(b)
s=this.gp(a)
for(r=0;r<s;++r){if(b.$1(this.i(a,r)))return!0
if(s!==this.gp(a))throw A.k(A.ad(a))}return!1},
cc(a,b){return new A.ba(a,b.h("ba<0>"))},
X(a,b,c){var s=A.bk(a)
return new A.I(a,s.v(c).h("1(A.E)").a(b),s.h("@<A.E>").v(c).h("I<1,2>"))},
k(a){return A.hL(a,"[","]")},
$ip:1,
$id:1,
$iy:1}
A.G.prototype={
aj(a,b,c){var s=A.q(this)
return A.iF(this,s.h("G.K"),s.h("G.V"),b,c)},
P(a,b){var s,r,q,p=A.q(this)
p.h("~(G.K,G.V)").a(b)
for(s=this.gM(),s=s.gt(s),p=p.h("G.V");s.m();){r=s.gq()
q=this.i(0,r)
b.$2(r,q==null?p.a(q):q)}},
gJ(){return this.gM().X(0,new A.eO(this),A.q(this).h("u<G.K,G.V>"))},
bc(a,b,c,d){var s,r,q,p,o,n=A.q(this)
n.v(c).v(d).h("u<1,2>(G.K,G.V)").a(b)
s=A.a3(c,d)
for(r=this.gM(),r=r.gt(r),n=n.h("G.V");r.m();){q=r.gq()
p=this.i(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.j(0,o.a,o.b)}return s},
A(a){return this.gM().C(0,a)},
gp(a){var s=this.gM()
return s.gp(s)},
gD(a){var s=this.gM()
return s.gD(s)},
k(a){return A.hQ(this)},
$iQ:1}
A.eO.prototype={
$1(a){var s=this.a,r=A.q(s)
r.h("G.K").a(a)
s=s.i(0,a)
if(s==null)s=r.h("G.V").a(s)
return new A.u(a,s,r.h("u<G.K,G.V>"))},
$S(){return A.q(this.a).h("u<G.K,G.V>(G.K)")}}
A.eP.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.z(a)
r.a=(r.a+=s)+": "
s=A.z(b)
r.a+=s},
$S:12}
A.aQ.prototype={
gD(a){return this.gp(this)===0},
X(a,b,c){var s=A.q(this)
return new A.b1(this,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("b1<1,2>"))},
k(a){return A.hL(this,"{","}")},
$ip:1,
$id:1,
$ice:1}
A.cy.prototype={}
A.dY.prototype={
i(a,b){var s,r=this.b
if(r==null)return this.c.i(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.cY(b):s}},
gp(a){return this.b==null?this.c.a:this.a3().length},
gD(a){return this.gp(0)===0},
gM(){if(this.b==null){var s=this.c
return new A.b5(s,A.q(s).h("b5<1>"))}return new A.dZ(this)},
j(a,b,c){var s,r,q=this
A.r(b)
if(q.b==null)q.c.j(0,b,c)
else if(q.A(b)){s=q.b
s[b]=c
r=q.a
if(r==null?s!=null:r!==s)r[b]=null}else q.bQ().j(0,b,c)},
A(a){if(this.b==null)return this.c.A(a)
return Object.prototype.hasOwnProperty.call(this.a,a)},
V(a,b){if(this.b!=null&&!this.A(b))return null
return this.bQ().V(0,b)},
P(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.P(0,b)
s=o.a3()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.h3(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.k(A.ad(o))}},
a3(){var s=t.bM.a(this.c)
if(s==null)s=this.c=A.n(Object.keys(this.a),t.s)
return s},
bQ(){var s,r,q,p,o,n=this
if(n.b==null)return n.c
s=A.a3(t.N,t.z)
r=n.a3()
for(q=0;p=r.length,q<p;++q){o=r[q]
s.j(0,o,n.i(0,o))}if(p===0)B.a.B(r,"")
else B.a.di(r)
n.a=n.b=null
return n.c=s},
cY(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.h3(this.a[a])
return this.b[a]=s}}
A.dZ.prototype={
gp(a){return this.a.gp(0)},
O(a,b){var s=this.a
if(s.b==null)s=s.gM().O(0,b)
else{s=s.a3()
if(!(b>=0&&b<s.length))return A.D(s,b)
s=s[b]}return s},
gt(a){var s=this.a
if(s.b==null){s=s.gM()
s=s.gt(s)}else{s=s.a3()
s=new J.aX(s,s.length,A.a1(s).h("aX<1>"))}return s},
C(a,b){return this.a.A(b)}}
A.cR.prototype={}
A.cT.prototype={}
A.bZ.prototype={
k(a){var s=A.cU(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.dd.prototype={
k(a){return"Cyclic error in JSON stringify"}}
A.eI.prototype={
b4(a,b){var s=A.lF(a,this.gdj().a)
return s},
dk(a,b){var s=A.kL(a,this.gdl().b,null)
return s},
gdl(){return B.cN},
gdj(){return B.cM}}
A.eK.prototype={}
A.eJ.prototype={}
A.fT.prototype={
ce(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.c.a_(a,r,q)
r=q+1
o=A.a7(92)
s.a+=o
o=A.a7(117)
s.a+=o
o=A.a7(100)
s.a+=o
o=p>>>8&15
o=A.a7(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.a7(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.a7(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.c.a_(a,r,q)
r=q+1
o=A.a7(92)
s.a+=o
switch(p){case 8:o=A.a7(98)
s.a+=o
break
case 9:o=A.a7(116)
s.a+=o
break
case 10:o=A.a7(110)
s.a+=o
break
case 12:o=A.a7(102)
s.a+=o
break
case 13:o=A.a7(114)
s.a+=o
break
default:o=A.a7(117)
s.a+=o
o=A.a7(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.a7(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.a7(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.c.a_(a,r,q)
r=q+1
o=A.a7(92)
s.a+=o
o=A.a7(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.c.a_(a,r,m)},
aJ(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.k(new A.dd(a,null))}B.a.B(s,a)},
aF(a){var s,r,q,p,o=this
if(o.cd(a))return
o.aJ(a)
try{s=o.b.$1(a)
if(!o.cd(s)){q=A.iA(a,null,o.gbC())
throw A.k(q)}q=o.a
if(0>=q.length)return A.D(q,-1)
q.pop()}catch(p){r=A.aK(p)
q=A.iA(a,r,o.gbC())
throw A.k(q)}},
cd(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.af.k(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.ce(a)
s.a+='"'
return!0}else if(t.b.b(a)){q.aJ(a)
q.dP(a)
s=q.a
if(0>=s.length)return A.D(s,-1)
s.pop()
return!0}else if(t.I.b(a)){q.aJ(a)
r=q.dQ(a)
s=q.a
if(0>=s.length)return A.D(s,-1)
s.pop()
return r}else return!1},
dP(a){var s,r,q=this.c
q.a+="["
s=J.e5(a)
if(s.gc5(a)){this.aF(s.i(a,0))
for(r=1;r<s.gp(a);++r){q.a+=","
this.aF(s.i(a,r))}}q.a+="]"},
dQ(a){var s,r,q,p,o,n,m=this,l={}
if(a.gD(a)){m.c.a+="{}"
return!0}s=a.gp(a)*2
r=A.iD(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.P(0,new A.fU(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.ce(A.r(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.D(r,n)
m.aF(r[n])}p.a+="}"
return!0}}
A.fU.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.a.j(s,r.a++,a)
B.a.j(s,r.a++,b)},
$S:12}
A.fS.prototype={
gbC(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.fD.prototype={
k(a){return this.R()}}
A.K.prototype={
ga1(){return A.kr(this)}}
A.cN.prototype={
k(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.cU(s)
return"Assertion failed"}}
A.aH.prototype={}
A.aC.prototype={
gaO(){return"Invalid argument"+(!this.a?"(s)":"")},
gaN(){return""},
k(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.z(p),n=s.gaO()+q+o
if(!s.a)return n
return n+s.gaN()+": "+A.cU(s.gbb())},
gbb(){return this.b}}
A.ca.prototype={
gbb(){return A.j5(this.b)},
gaO(){return"RangeError"},
gaN(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.z(q):""
else if(q==null)s=": Not greater than or equal to "+A.z(r)
else if(q>r)s=": Not in inclusive range "+A.z(r)+".."+A.z(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.z(r)
return s}}
A.d7.prototype={
gbb(){return A.J(this.b)},
gaO(){return"RangeError"},
gaN(){if(A.J(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gp(a){return this.f}}
A.cj.prototype={
k(a){return"Unsupported operation: "+this.a}}
A.dM.prototype={
k(a){return"UnimplementedError: "+this.a}}
A.b8.prototype={
k(a){return"Bad state: "+this.a}}
A.cS.prototype={
k(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cU(s)+"."}}
A.dt.prototype={
k(a){return"Out of Memory"},
ga1(){return null},
$iK:1}
A.cg.prototype={
k(a){return"Stack Overflow"},
ga1(){return null},
$iK:1}
A.fG.prototype={
k(a){return"Exception: "+this.a}}
A.eA.prototype={
k(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.b
if(typeof q=="string"){if(q.length>78)q=B.c.a_(q,0,75)+"..."
return r+"\n"+q}else return r}}
A.d.prototype={
X(a,b,c){var s=A.q(this)
return A.dh(this,s.v(c).h("1(d.E)").a(b),s.h("d.E"),c)},
be(a,b){var s=A.q(this)
return new A.ab(this,s.h("O(d.E)").a(b),s.h("ab<d.E>"))},
C(a,b){var s
for(s=this.gt(this);s.m();)if(J.U(s.gq(),b))return!0
return!1},
E(a,b){var s,r,q=this.gt(this)
if(!q.m())return""
s=J.v(q.gq())
if(!q.m())return s
if(b.length===0){r=s
do r+=J.v(q.gq())
while(q.m())}else{r=s
do r=r+b+J.v(q.gq())
while(q.m())}return r.charCodeAt(0)==0?r:r},
cb(a,b){var s=A.q(this).h("d.E")
if(b)s=A.aF(this,s)
else{s=A.aF(this,s)
s.$flags=1
s=s}return s},
gp(a){var s,r=this.gt(this)
for(s=0;r.m();)++s
return s},
gD(a){return!this.gt(this).m()},
O(a,b){var s,r
A.kt(b,"index")
s=this.gt(this)
for(r=b;s.m();){if(r===0)return s.gq();--r}throw A.k(A.ix(b,b-r,this,"index"))},
k(a){return A.kj(this,"(",")")}}
A.u.prototype={
k(a){return"MapEntry("+A.z(this.a)+": "+A.z(this.b)+")"}}
A.a6.prototype={
gF(a){return A.o.prototype.gF.call(this,0)},
k(a){return"null"}}
A.o.prototype={$io:1,
G(a,b){return this===b},
gF(a){return A.dw(this)},
k(a){return"Instance of '"+A.dx(this)+"'"},
gI(a){return A.bG(this)},
toString(){return this.k(this)}}
A.e3.prototype={
k(a){return""},
$iaR:1}
A.bx.prototype={
gp(a){return this.a.length},
k(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$ikz:1}
A.cV.prototype={
k(a){return"Expando:null"}}
A.ea.prototype={
gdN(){var s=A.ar(A.e(A.e(v.G.window).localStorage).getItem("auth.token"))
if(s==null||s.length===0)return null
return s}}
A.en.prototype={
d6(){if(this.f)return
this.f=!0
A.hA(new A.ex(this))},
cW(){var s,r,q,p,o,n,m,l,k,j=this,i=j.b
if(i==null)return
s=j.a
r=A.iS(s)
q=j.d
p=A.a3(t.N,t.k)
o=j.c
n=A.J(A.e(s.childNodes).length)>0?A.T(A.e(s.childNodes).item(0)):null
if(o!=null&&n!=null&&j.r){j.aW(n,i,p,o,s,"0",q)
while(A.J(A.e(s.childNodes).length)>1){m=A.T(A.e(s.childNodes).item(A.J(A.e(s.childNodes).length)-1))
if(m!=null)A.e(s.removeChild(m))
else break}}else{l=j.W(i,"0",q,p)
if(n!=null){A.e(s.replaceChild(l,n))
while(A.J(A.e(s.childNodes).length)>1){m=A.T(A.e(s.childNodes).item(A.J(A.e(s.childNodes).length)-1))
if(m!=null)A.e(s.removeChild(m))
else break}}else A.e(s.appendChild(l))}j.c=i
j.bJ(r,s)
for(s=new A.H(q,A.q(q).h("H<1,2>")).gt(0);s.m();){k=s.d
if(!p.A(k.a))j.ah(k.b)}j.d=p
j.r=!0},
W(a,b,c,d){var s=this,r=t.A
r.a(c)
r.a(d)
A:{if(a instanceof A.aM){r=A.e(A.e(v.G.document).createTextNode(a.a))
break A}if(a instanceof A.b3){r=s.cG(a.a,b,c,d)
break A}if(a instanceof A.ag){r=s.cF(a.a,a.b,a.c,b,c,d)
break A}if(a instanceof A.V){r=s.ae(a,b,c,d)
break A}if(a instanceof A.b2){r=s.ae(a.a,b,c,d)
break A}r=A.bn(A.dO("Unsupported FlintNode type: "+A.bG(a).k(0)))}return r},
cG(a,b,c,d){var s,r,q
t.U.a(a)
s=t.A
s.a(c)
s.a(d)
r=A.e(A.e(v.G.document).createElement("flint-fragment"))
r.setAttribute("style","display: contents;")
for(s=b+".",q=0;q<a.length;++q)A.e(r.appendChild(this.W(a[q],s+q,c,d)))
return r},
cF(a,b,c,d,e,f){var s,r,q,p
t.G.a(b)
t.U.a(c)
s=t.A
s.a(e)
s.a(f)
r=this.cE(a)
if(a==="select"){s=b.i(0,"value")
q=s==null?null:J.v(s)}else q=null
this.ct(r,b)
for(s=d+".",p=0;p<c.length;++p)A.e(r.appendChild(this.W(c[p],s+p,e,f)))
if(q!=null)r.value=q
return r},
cE(a){if(B.fF.C(0,a))return A.e(A.e(v.G.document).createElementNS("http://www.w3.org/2000/svg",a))
return A.e(A.e(v.G.document).createElement(a))},
cA(a,b){return b},
ae(a,b,c,d){var s,r,q,p,o,n,m=this
t.dH.a(a)
s=t.A
s.a(c)
s.a(d)
r=m.cA(a,b)
q=c.i(0,r)
s=q!=null
if(s){p=q.a
if(p instanceof A.W)if(a instanceof A.W)if(A.bG(p)===A.bG(a))t.gU.a(q.a).ga0()}o=s&&A.bG(q.a)===A.bG(a)&&q.a.gaD()&&a.gaD()
n=o?q:new A.cn(a,A.e(A.e(v.G.document).createElement("flint-component")),A.a3(t.N,t.k))
if(s&&!o)m.ah(q)
d.j(0,r,n)
if(o)n.a.aE(a)
n.a.b_(new A.er(m,n))
m.bI(n)
s=m.r&&o
p=n.a
if(s)p.al()
else A.hA(p.gb5())
return n.b},
d5(a){if(a.e)return
a.e=!0
A.hA(new A.ew(this,a))},
bI(a){var s,r,q,p,o,n=this,m=a.d,l=A.a3(t.N,t.k),k=a.b,j=A.iS(k)
a.a.b7()
k.setAttribute("style","display: contents;")
s=n.bB(a.a.U())
r=a.c
q=A.J(A.e(k.childNodes).length)>0?A.T(A.e(k.childNodes).item(0)):null
if(r!=null&&q!=null&&a.f){n.aW(q,s,l,r,k,"c",m)
while(A.J(A.e(k.childNodes).length)>1){p=A.T(A.e(k.childNodes).item(A.J(A.e(k.childNodes).length)-1))
if(p!=null)A.e(k.removeChild(p))
else break}}else{k.textContent=""
A.e(k.appendChild(n.W(s,"c",m,l)))}a.c=s
n.bJ(j,k)
for(k=new A.H(m,A.q(m).h("H<1,2>")).gt(0);k.m();){o=k.d
if(!l.A(o.a))n.ah(o.b)}a.sdh(l)
a.f=!0},
aW(a,b,c,d,e,f,g){var s,r,q,p,o,n,m=this,l=t.A
l.a(g)
l.a(c)
if(d instanceof A.aM&&b instanceof A.aM){l=b.a
if(d.a!==l)a.textContent=l
return a}if(d instanceof A.b3&&b instanceof A.b3){l=A.r(a.tagName)
if(l.toLowerCase()==="flint-fragment"){m.bF(a,d.a,b.a,f,g,c)
return a}}if(d instanceof A.ag&&b instanceof A.ag){l=A.r(a.tagName)
s=b.a
if(l.toLowerCase()===s.toLowerCase()){l=b.b
m.cX(a,d.b,l)
m.bF(a,d.c,b.c,f,g,c)
if(s==="select"){l=l.i(0,"value")
r=l==null?null:J.v(l)
if(r!=null&&A.r(a.value)!==r)a.value=r}return a}}q=m.a4(d)
p=m.a4(b)
if(q!=null&&p!=null){o=m.ae(p,f,g,c)
if(o!==a)A.e(e.replaceChild(o,a))
return o}n=m.W(b,f,g,c)
A.e(e.replaceChild(n,a))
return n},
a4(a){if(a instanceof A.V)return a
if(a instanceof A.b2)return a.a
return null},
bF(a,b,c,d,e,f){var s,r,q,p,o,n,m,l=this,k=t.U
k.a(b)
k.a(c)
k=t.A
k.a(e)
k.a(f)
if(B.a.ai(b,new A.et(l))||B.a.ai(c,new A.eu(l))){l.cZ(a,b,c,d,e,f)
return}s=Math.min(b.length,c.length)
r=A.J(A.e(a.childNodes).length)
for(k=d+".",q=0;q<s;++q){p=k+q
if(q<r){o=A.T(A.e(a.childNodes).item(q))
if(o!=null){if(!(q<b.length))return A.D(b,q)
n=b[q]
if(!(q<c.length))return A.D(c,q)
l.aW(o,c[q],f,n,a,p,e)}}else{if(!(q<c.length))return A.D(c,q)
A.e(a.appendChild(l.W(c[q],p,e,f)))}}n=c.length
q=b.length
if(n>q)for(;q<c.length;++q)A.e(a.appendChild(l.W(c[q],k+q,e,f)))
else if(q>n)while(A.J(A.e(a.childNodes).length)>c.length){m=A.T(A.e(a.childNodes).item(A.J(A.e(a.childNodes).length)-1))
if(m!=null)A.e(a.removeChild(m))
else break}},
cZ(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k=t.U
k.a(b)
k.a(c)
k=t.A
k.a(e)
k.a(f)
s=A.n([],t.eO)
for(k=d+".",r=0;r<c.length;++r){q=k+r
p=c[r]
o=this.a4(p)
if(o!=null)B.a.B(s,this.ae(o,q,e,f))
else B.a.B(s,this.W(p,q,e,f))}for(r=0;r<s.length;++r){n=s[r]
m=r<A.J(A.e(a.childNodes).length)?A.T(A.e(a.childNodes).item(r)):null
if(m!==n)if(m!=null)A.e(a.insertBefore(n,m))
else A.e(a.appendChild(n))}while(A.J(A.e(a.childNodes).length)>s.length){l=A.T(A.e(a.childNodes).item(A.J(A.e(a.childNodes).length)-1))
if(l!=null)A.e(a.removeChild(l))
else break}},
cX(a,b,c){var s,r,q,p,o=t.G
o.a(b)
o.a(c)
for(o=b.gJ(),o=o.gt(o);o.m();){s=o.gq()
r=s.a
q=s.b
if(q==null||J.U(q,!1))continue
if(!c.A(r)||c.i(0,r)==null||J.U(c.i(0,r),!1))this.d2(a,r,q)}for(o=c.gJ(),o=o.gt(o);o.m();){s=o.gq()
r=s.a
p=s.b
if(p==null||J.U(p,!1))continue
if(!J.U(b.i(0,r),p))this.bp(a,r,p)}},
d2(a,b,c){var s
if(b==="_flintStyleCss"||b==="_flintMediaController"||b==="_flintCanvasController"||b==="_flintThreeSceneController")return
if(b==="className"){a.className=""
return}if(b==="style"){a.removeAttribute("style")
return}if(B.c.L(b,"on")){s=$.hE()
A.hK(a)
s=s.a.get(a)
if(s!=null)J.k_(s,B.c.bj(b,2).toLowerCase())
return}if(b==="value"){a.value=""
a.value=""
a.value=""
return}if(b==="checked"){a.checked=!1
a.removeAttribute("checked")
return}a.removeAttribute(b)},
bp(a,b,c){var s,r=this
if(b==="_flintStyleCss"){r.d_(J.v(c))
return}if(b==="_flintMediaController")return
if(b==="_flintCanvasController")return
if(b==="_flintThreeSceneController")return
if(b==="className"){a.className=J.v(c)
return}if(b==="style"){r.cu(a,c)
return}if(r.cr(a,b,c))return
if(r.cs(a,b,c))return
if(B.c.L(b,"on")&&t.Z.b(c)){r.cS(a,B.c.bj(b,2).toLowerCase(),c)
return}s=J.ai(c)
if(s.G(c,!0)){a.setAttribute(b,"")
return}a.setAttribute(b,s.k(c))},
ct(a,b){t.G.a(b).P(0,new A.eo(this,a))},
bJ(a,b){if(a==null)return
if(!a.c8(b))A.hA(new A.ev(a,b))},
ah(a){var s
for(s=a.d,s=new A.b6(s,s.r,s.e,A.q(s).h("b6<2>"));s.m();)this.ah(s.d)
a.a.bf()},
cr(a,b,c){var s,r
if(b==="value"){s=J.v(c)
if(A.r(a.value)!==s)a.value=s
return!0}if(b==="checked"){r=J.ai(c)
a.checked=r.G(c,!0)
if(r.G(c,!0))a.setAttribute(b,"")
return!0}return!1},
cs(a,b,c){var s
if(b==="muted"){s=J.ai(c)
a.muted=s.G(c,!0)
if(s.G(c,!0))a.setAttribute(b,"")
return!0}if(b==="controls"){s=J.ai(c)
a.controls=s.G(c,!0)
if(s.G(c,!0))a.setAttribute(b,"")
return!0}if(b==="autoplay"){s=J.ai(c)
a.autoplay=s.G(c,!0)
if(s.G(c,!0))a.setAttribute(b,"")
return!0}if(b==="loop"){s=J.ai(c)
a.loop=s.G(c,!0)
if(s.G(c,!0))a.setAttribute(b,"")
return!0}if(b==="playsinline"){s=J.ai(c)
a.playsInline=s.G(c,!0)
if(s.G(c,!0))a.setAttribute(b,"")
return!0}return!1},
d_(a){var s,r,q,p
if(B.c.K(a).length===0)return
s="flint-style-"+B.c.gF(a)
r=this.e
if(r.C(0,s))return
r.B(0,s)
r=v.G
q=A.T(A.e(r.document).querySelector("head"))
if(q==null)return
p=A.e(A.e(r.document).createElement("style"))
p.setAttribute("data-flint-style-id",s)
p.textContent=a
A.e(q.appendChild(p))},
cu(a,b){var s,r
if(typeof b=="string"){a.setAttribute("style",b)
return}if(t.G.b(b)){s=b.gJ().be(0,new A.ep())
r=s.$ti
a.setAttribute("style",new A.a0(s,r.h("c(1)").a(new A.eq()),r.h("a0<1,c>")).E(0,"; "))}},
cS(a,b,c){var s,r,q,p=$.hE()
A.hK(a)
s=p.a
r=s.get(a)
if(r==null){r=A.a3(t.N,t.Z)
p.$ti.h("1?").a(r)
s.set(a,r)}q=r.A(b)
r.j(0,b,c)
if(!q)a.addEventListener(b,A.h7(new A.es(a,b)))},
bB(a){var s
if(a instanceof A.x)return a
if(a instanceof A.V)return new A.b2(a)
s=a==null?null:J.v(a)
return new A.aM(s==null?"":s)}}
A.ex.prototype={
$0(){var s=this.a
s.f=!1
s.cW()},
$S:0}
A.er.prototype={
$0(){return this.a.d5(this.b)},
$S:0}
A.ew.prototype={
$0(){var s=this.b
s.e=!1
this.a.bI(s)
if(s.f)s.a.al()},
$S:0}
A.et.prototype={
$1(a){this.a.a4(t.w.a(a))
return!1},
$S:13}
A.eu.prototype={
$1(a){this.a.a4(t.w.a(a))
return!1},
$S:13}
A.eo.prototype={
$2(a,b){A.r(a)
if(b==null||J.U(b,!1))return
this.a.bp(this.b,a,b)},
$S:15}
A.ev.prototype={
$0(){return this.a.c8(this.b)},
$S:0}
A.ep.prototype={
$1(a){return t.d.a(a).b!=null},
$S:2}
A.eq.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.z(a.b)},
$S:5}
A.es.prototype={
$1(a){var s,r,q
A.e(a)
s=$.hE()
r=this.a
A.hK(r)
r=s.a.get(r)
q=r==null?null:J.jV(r,this.b)
if(q!=null)if(t.M.b(q))q.$0()
else q.$1(a)},
$S:8}
A.cn.prototype={
sdh(a){this.d=t.A.a(a)}}
A.dQ.prototype={
c8(a){var s,r,q=this,p=q.cK(a)
if(p==null)return!1
s=A.r(p.tagName).toLowerCase()
if(s==="input"){r=q.b
if(A.r(p.value)!==r)p.value=r
p.focus()
q.bK(p)
return!0}if(s==="textarea"){r=q.b
if(A.r(p.value)!==r)p.value=r
p.focus()
q.bK(p)
return!0}return!1},
cK(a){var s,r,q,p,o,n=this,m=n.cL(a)
if(m!=null)return m
s=n.c
if(s!=null){r=A.T(A.e(v.G.document).getElementById(s))
if(r!=null&&A.e4(a.contains(r))&&n.bx(r))return r}q=A.e(a.querySelectorAll(n.a))
for(s=t.m,p=0;p<A.J(q.length);++p){o=A.T(q.item(p))
if(s.b(o)&&n.bx(o))return o}return null},
cL(a){var s,r,q,p,o,n,m=null,l=this.f
if(l==null||l.length===0)return m
for(s=l.length,r=a,q=0;q<l.length;l.length===s||(0,A.cI)(l),++q,r=n){p=l[q]
o=A.e(r.childNodes)
if(p<0||p>=A.J(o.length))return m
n=A.T(o.item(p))
if(n==null)return m}s=this.by(r,!0)
if(s)return r
return m},
by(a,b){var s,r,q,p=this,o=A.r(a.tagName).toLowerCase()
if(o!==p.a)return!1
if(o==="input"){s=p.e
if(s!=null&&A.r(a.type)!==s)return!1
s=p.d
r=s==null
if(!r&&A.r(a.name)===s)return!0
s=p.c
q=s==null
if(!q&&A.r(a.id)===s)return!0
return b&&r&&q}if(o==="textarea"){s=p.d
r=s==null
if(!r&&A.r(a.name)===s)return!0
s=p.c
q=s==null
if(!q&&A.r(a.id)===s)return!0
return b&&r&&q}return!1},
bx(a){return this.by(a,!1)},
bK(a){var s,r,q=this.r,p=this.w
if(q==null||p==null)return
try{s=A.r(a.tagName).toLowerCase()
if(J.U(s,"input"))a.setSelectionRange(q,p)
else if(J.U(s,"textarea"))a.setSelectionRange(q,p)}catch(r){}}}
A.V.prototype={
gaD(){return!1},
N(a){var s
t.M.a(a).$0()
s=this.b
if(s!=null)s.$0()},
b7(){if(this.c)return
this.c=!0},
a7(){},
al(){},
aE(a){},
bf(){},
b_(a){this.b=t.M.a(a)}}
A.W.prototype={
ga0(){if(!this.f)this.f=!0
return this.e},
gaD(){return!0},
b_(a){this.cj(t.M.a(a))
this.ga0()},
b7(){this.ga0()
this.ck()},
U(){this.ga0()
throw A.k(A.hW(A.bG(this).k(0)+" must override either build() or createState()."))},
a7(){this.ga0()},
al(){this.ga0()},
bf(){},
aE(a){this.d=A.q(this).h("W<W.0>").a(a).d}}
A.hx.prototype={
$1(a){return B.c.K(A.r(a)).length!==0},
$S:4}
A.ht.prototype={
$1(a){A.ar(a)
return a!=null&&B.c.K(a).length!==0},
$S:18}
A.hu.prototype={
$1(a){A.ar(a)
a.toString
return B.c.K(a)},
$S:19}
A.hC.prototype={
$1(a){t.d.a(a)
return a.b!=null&&a.a!=="_cssText"},
$S:2}
A.hD.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.z(a.b)},
$S:5}
A.h9.prototype={
$1(a){t.dv.a(a)
return a.a+":"+A.hB(a.b.T())},
$S:40}
A.ha.prototype={
$1(a){t.ce.a(a)
return a.a.c+":"+A.hB(a.b.T())},
$S:21}
A.hb.prototype={
$1(a){t.ah.a(a)
return a.a.b+":"+A.hB(a.b.T())},
$S:22}
A.hc.prototype={
$1(a){t.d.a(a)
return a.b!=null&&a.a!=="_cssText"},
$S:2}
A.hd.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.z(a.b)+" !important"},
$S:5}
A.x.prototype={}
A.aM.prototype={}
A.b3.prototype={}
A.ag.prototype={}
A.b2.prototype={}
A.bR.prototype={}
A.cZ.prototype={}
A.hk.prototype={
$2(a,b){var s=0,r=A.jg(t.H),q,p=this,o,n,m,l,k,j
var $async$$2=A.jl(function(c,d){if(c===1)return A.j6(d,r)
for(;;)switch(s){case 0:j=new A.cZ()
for(o=p.c,n=0;!1;++n)o[n].$1(j)
o=p.a
m=o.a
m=m==null?null:m.dX(a.a,m.gdU())
if(m==null){m=p.d.i(0,a.a)
l=m}else l=m
s=l==null?3:4
break
case 3:m=new A.S($.N,t.fl)
m.a=8
s=5
return A.i2(m,$async$$2)
case 5:l=d
case 4:if(b!==o.b){s=1
break}if(l==null)throw A.k(A.aS('Flint page "'+a.a+'" was not registered.'))
k=l.$1(a.b)
if(k==null)k=p.f.$1(a.a)
o=p.r
o.b=o.bB(k)
o.d6()
case 1:return A.j7(q,r)}})
return A.j8($async$$2,r)},
$S:23}
A.hj.prototype={
$0(){var s=0,r=A.jg(t.H),q,p=2,o=[],n=this,m,l,k,j,i,h
var $async$$0=A.jl(function(a,b){if(a===1){o.push(b)
s=p}for(;;)switch(s){case 0:j=n.a
i=++j.b
p=4
s=7
return A.i2(A.le(n.b),$async$$0)
case 7:m=b
if(!J.U(i,j.b)){s=1
break}n.c.setAttribute("data-flint-page",B.D.dk(m.a,null))
if(m.b!=null&&m.b.length!==0){j=A.e(v.G.document)
l=m.b
l.toString
j.title=l}s=8
return A.i2(n.d.$2(A.iu(m.a),i),$async$$0)
case 8:p=2
s=6
break
case 4:p=3
h=o.pop()
j=v.G
A.e(A.e(j.window).location).assign(A.r(A.e(A.e(j.window).location).pathname)+A.r(A.e(A.e(j.window).location).search))
s=6
break
case 3:s=2
break
case 6:case 1:return A.j7(q,r)
case 2:return A.j6(o.at(-1),r)}})
return A.j8($async$$0,r)},
$S:24}
A.hh.prototype={
$1(a){A.e(a)
this.a.$0()},
$S:8}
A.hi.prototype={
$1(a){A.e(a)
this.a.$0()},
$S:8}
A.h0.prototype={
$2(a,b){return new A.u(J.v(a),b,t.u)},
$S:10}
A.h5.prototype={
$1(a){var s,r,q,p,o,n,m,l=this,k=l.a
if(A.J(k.status)<200||A.J(k.status)>=300){l.b.b1(new A.b8("HTTP "+A.J(k.status)))
return}try{r=A.r(k.responseText)
q=A.e(A.e(v.G.document).createElement("div"))
q.innerHTML=r
p=A.T(q.querySelector(l.c))
if(p==null)p=A.T(q.querySelector("[data-flint-page]"))
o=p==null?null:A.ar(p.getAttribute("data-flint-page"))
if(o==null||B.c.K(o).length===0)A.bn(A.aS("Missing data-flint-page payload in fetched page."))
n=B.D.b4(o,null)
if(!t.P.b(n))A.bn(A.aS("Invalid fetched Flint page payload."))
l.b.b0(new A.cq(n,A.lW(r)))}catch(m){s=A.aK(m)
l.b.b1(s)}},
$S:7}
A.h6.prototype={
$1(a){this.a.b1(new A.b8("Navigation request failed."))},
$S:7}
A.cq.prototype={}
A.dB.prototype={
dG(a){this.$ti.h("~(1)").a(a)
this.b.B(0,a)
return new A.fk(this,a)},
c7(){var s,r,q
for(s=A.iE(this.b,!0,this.$ti.h("~(1)")),r=s.length,q=0;q<r;++q)s[q].$1(this.a)}}
A.fk.prototype={
$0(){return this.a.b.V(0,this.b)},
$S:0}
A.bw.prototype={
gaD(){return!0},
U(){var s=this.y.a
return this.z.$1(s)},
a7(){this.br()},
al(){this.br()},
aE(a){var s=this.$ti
s.a(a)
this.y=a.y
this.z=s.h("o?(1)").a(a.z)},
bf(){var s=this.as
if(s!=null)s.$0()
this.Q=this.as=null},
br(){var s,r=this
if(r.Q===r.y)return
s=r.as
if(s!=null)s.$0()
s=r.y
r.Q=s
r.as=s.dG(new A.fj(r))}}
A.fj.prototype={
$1(a){var s=this.a
s.$ti.c.a(a)
s.N(new A.fi())},
$S(){return this.a.$ti.h("~(1)")}}
A.fi.prototype={
$0(){},
$S:0}
A.bJ.prototype={
dJ(a){var s=A.ar(A.e(A.e(v.G.window).localStorage).getItem(a))
if(s==null||s.length===0)return null
return B.D.b4(s,null)},
bd(a){var s=this.dJ(a)
if(t.P.b(s))return s
if(t.I.b(s))return s.bc(0,new A.ee(),t.N,t.z)
return B.O}}
A.ee.prototype={
$2(a,b){return new A.u(J.v(a),b,t.u)},
$S:10}
A.dg.prototype={}
A.dP.prototype={}
A.f.prototype={
k(a){return this.a}}
A.m.prototype={
T(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5=this,e6=null,e7=e5.a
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
j=e5.z
j=j==null?e6:j.c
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
b3=A.lO(b1)
b1=A.lE(b1)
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
c7=A.i(e5.bT,!0)
c8=A.i(e5.bU,!0)
c9=A.i(e5.bV,!0)
d0=A.i(e5.bW,!0)
d1=A.i(e5.am,!0)
d2=A.i(e5.bX,!0)
d3=A.i(e5.an,!1)
d4=A.i(e5.bZ,!0)
d5=A.i(e5.c_,!0)
d6=A.i(e5.ao,!1)
d7=e5.ap
if(d7!=null)d7=d7.n()
else d7=e6
d8=e5.b8
d8=d8==null?e6:d8.n()
if(d8==null)d8=e6
d9=e5.b9
d9=d9==null?e6:d9.n()
if(d9==null)d9=e6
e0=A.i(e5.bY,!0)
e1=A.i(e5.ba,!0)
e2=e5.aq
e2=e2 instanceof A.a5?e2.n():A.i(e2,!1)
e3=t.N
e4=t.X
e4=A.b7(A.lZ(A.aB(["padding",e7,"margin",s,"width",r,"height",q,"min-width",p,"max-width",o,"min-height",n,"max-height",m,"display",l,"gap",k,"align-items",j,"justify-items",i,"justify-content",h,"flex",g,"flex-direction",f,"flex-wrap",e,"flex-grow",d,"flex-shrink",c,"flex-basis",b,"grid-template-columns",a,"grid-template-rows",a0,"position",a1,"top",a2,"right",a3,"bottom",a4,"left",a5,"z-index",e5.go,"overflow",a6,"overflow-x",a7,"overflow-y",a8,"box-sizing",a9,"scroll-behavior",b0,"scrollbar-display",b2,"scrollbar-width",b3,"-ms-overflow-style",b1,"aspect-ratio",b4,"object-fit",b5,"transform",b6,"backdrop-filter",b7,"mask-image",b8,"font-family",b9,"font-size",c0,"font-weight",c1,"line-height",c2,"letter-spacing",c3,"color",c4,"text-align",null,"text-transform",c5,"text-decoration",c6,"text-overflow",c7,"white-space",c8,"word-break",c9,"overflow-wrap",d0,"cursor",d1,"resize",d2,"background",d3,"background-clip",d4,"-webkit-background-clip",d5,"border-radius",d6,"border",d7,"border-top",d8,"border-right",null,"border-bottom",d9,"border-left",null,"border-collapse",e0,"outline",e1,"box-shadow",e2,"opacity",e5.ar,"transition",A.i(e5.au,!0),"animation",A.i(e5.c0,!0),"will-change",A.i(e5.c1,!0)],e3,e4)),e3,e4)
e3=e5.aC
if(e3!=null)e4.H(0,e3)
return e4},
gbS(){var s=this,r=A.a3(t.E,t.x),q=s.a9
if(q!=null)r.j(0,B.ax,q)
q=s.aa
if(q!=null)r.j(0,B.ay,q)
q=s.ab
if(q!=null)r.j(0,B.av,q)
q=s.ac
if(q!=null)r.j(0,B.aw,q)
return r},
gbi(){var s=this,r=A.a3(t.N,t.x),q=s.a8
if(q!=null)r.j(0,":hover",q)
q=s.av
if(q!=null)r.j(0,":focus",q)
q=s.aw
if(q!=null)r.j(0,":focus-visible",q)
q=s.az
if(q!=null)r.j(0,":active",q)
return r},
gc9(){var s=A.a3(t.W,t.x),r=this.aA
if(r!=null)s.j(0,B.B,r)
r=this.aB
if(r!=null)s.j(0,B.p,r)
return s},
Z(e0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9=this
if(e0==null)return d9
s=e0.a
if(s==null)s=d9.a
r=e0.b
if(r==null)r=d9.b
q=e0.c
if(q==null)q=d9.c
p=e0.d
if(p==null)p=d9.d
o=e0.e
if(o==null)o=d9.e
n=e0.f
if(n==null)n=d9.f
m=e0.r
if(m==null)m=d9.r
l=e0.w
if(l==null)l=d9.w
k=e0.x
if(k==null)k=d9.x
j=e0.y
if(j==null)j=d9.y
i=e0.z
if(i==null)i=d9.z
h=e0.as
if(h==null)h=d9.as
g=e0.at
if(g==null)g=d9.at
f=e0.ax
if(f==null)f=d9.ax
e=e0.ay
if(e==null)e=d9.ay
d=e0.cy
if(d==null)d=d9.cy
c=e0.dx
if(c==null)c=d9.dx
b=e0.dy
if(b==null)b=d9.dy
a=e0.fr
if(a==null)a=d9.fr
a0=e0.fx
if(a0==null)a0=d9.fx
a1=e0.fy
if(a1==null)a1=d9.fy
a2=e0.go
if(a2==null)a2=d9.go
a3=e0.id
if(a3==null)a3=d9.id
a4=e0.k3
if(a4==null)a4=d9.k3
a5=e0.k4
if(a5==null)a5=d9.k4
a6=e0.p2
if(a6==null)a6=d9.p2
a7=e0.p3
if(a7==null)a7=d9.p3
a8=e0.p4
if(a8==null)a8=d9.p4
a9=e0.RG
if(a9==null)a9=d9.RG
b0=e0.rx
if(b0==null)b0=d9.rx
b1=e0.ry
if(b1==null)b1=d9.ry
b2=e0.to
if(b2==null)b2=d9.to
b3=e0.x1
if(b3==null)b3=d9.x1
b4=e0.x2
if(b4==null)b4=d9.x2
b5=e0.y2
if(b5==null)b5=d9.y2
b6=e0.am
if(b6==null)b6=d9.am
b7=e0.an
if(b7==null)b7=d9.an
b8=e0.ao
if(b8==null)b8=d9.ao
b9=e0.ap
if(b9==null)b9=d9.ap
c0=e0.b8
if(c0==null)c0=d9.b8
c1=e0.b9
if(c1==null)c1=d9.b9
c2=e0.ba
if(c2==null)c2=d9.ba
c3=e0.aq
if(c3==null)c3=d9.aq
c4=e0.ar
if(c4==null)c4=d9.ar
c5=e0.au
if(c5==null)c5=d9.au
c6=e0.a8
if(c6!=null){c7=d9.a8
if(c7!=null)c6=c7.Z(c6)}else c6=d9.a8
c7=e0.av
if(c7==null)c7=d9.av
c8=e0.aw
if(c8==null)c8=d9.aw
c9=e0.az
if(c9==null)c9=d9.az
d0=e0.aA
if(d0==null)d0=d9.aA
d1=e0.aB
if(d1==null)d1=d9.aB
d2=e0.a9
if(d2==null)d2=d9.a9
d3=e0.aa
if(d3==null)d3=d9.aa
d4=e0.ab
if(d4==null)d4=d9.ab
d5=e0.ac
if(d5==null)d5=d9.ac
d6=d9.aC
d7=d6==null
if(d7&&e0.aC==null)d6=null
else{d8=t.N
d8=A.a3(d8,d8)
if(!d7)d8.H(0,d6)
d6=e0.aC
if(d6!=null)d8.H(0,d6)
d6=d8}return A.a(c9,i,d9.c0,d9.p1,a8,b7,d9.bZ,b9,c1,d9.bY,d9.ds,d9.dq,d9.dr,c0,a0,a4,d9.dv,b4,b6,d6,d1,d9.du,k,d9.dz,g,d9.cx,f,d9.ch,d9.CW,e,c7,c8,a9,b0,b1,j,d9.dt,d,d9.db,p,c6,d9.dA,h,d9.Q,a1,b3,d4,d0,b2,r,d9.R8,l,n,d3,m,o,a6,c4,c2,a3,d9.bW,d9.k1,d9.k2,s,c,b8,d9.bX,a,a5,d9.ok,d9.dw,c3,d2,d9.xr,b5,d9.bT,d9.y1,b,a7,c5,d9.c_,d9.bU,q,d9.c1,d9.bV,d5,a2)}}
A.d2.prototype={
k(a){return this.a}}
A.eb.prototype={
k(a){return this.a}}
A.d3.prototype={
k(a){return this.a}}
A.cY.prototype={
n(){return B.a.E(A.n([A.i(1,!0),A.i(1,!0),A.i("auto",!1)],t.s)," ")},
k(a){return this.n()}}
A.a9.prototype={
n(){var s=A.i(this.a,!1),r=this.b
if(r==null)return s
return s+" "+A.lj(r)}}
A.ay.prototype={
R(){return"Breakpoint."+this.b}}
A.dK.prototype={
gb3(){var s,r,q,p,o,n=A.a3(t.N,t.X)
for(s=this.a.gJ(),s=s.gt(s);s.m();){r=s.gq()
q=r.a
q=B.c.K(A.cH(q,".","-"))
p=A.dy("[^a-zA-Z0-9_-]+",!0,!1)
q=A.cH(q,p,"-")
p=A.dy("^-+|-+$",!0,!1)
o=A.cH(q,p,"")
q=o.length===0?"style":o
n.j(0,"--"+q,r.b)}return n}}
A.aj.prototype={
R(){return"FlintThemeMode."+this.b}}
A.b.prototype={
n(){var s="var(--"+A.lJ(A.cH(this.a,".","-")),r=this.b
if(r==null)return s+")"
return s+", "+A.i(r,!1)+")"},
k(a){return this.n()}}
A.d_.prototype={
gaZ(){var s,r,q,p,o,n=this,m="surface",l="flint-color.surface",k="surfaceMuted",j="flint-color.surfaceMuted",i="surfaceBorder",h="flint-color.surfaceBorder",g="text",f="flint-color.text",e="muted",d="color.mutedText",c="color.navText",b="color.docsText",a="color.surfaceInverse",a0="color.textInverse",a1=t.N,a2=t.X,a3=A.a3(a1,a2)
for(s=n.b,r=s.gJ(),q=r.$ti,r=new A.a8(r.a(),q.h("a8<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.j(0,"color."+p.a,p.b)}for(r=n.c.gJ(),q=r.$ti,r=new A.a8(r.a(),q.h("a8<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.j(0,"space."+p.a,p.b)}for(r=n.d.gJ(),q=r.$ti,r=new A.a8(r.a(),q.h("a8<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.j(0,"radius."+p.a,p.b)}for(r=n.e.gJ(),q=r.$ti,r=new A.a8(r.a(),q.h("a8<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.j(0,"shadow."+p.a,p.b)}for(r=B.dr.gJ(),q=r.$ti,r=new A.a8(r.a(),q.h("a8<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.j(0,"font."+p.a,p.b)}a3.H(0,B.b)
o=A.a3(a1,a2)
if(s.A(m)&&!a3.A(l)){o.j(0,l,s.i(0,m))
o.j(0,"flint-color.panel",s.i(0,m))}if(s.A(k)&&!a3.A(j)){o.j(0,j,s.i(0,k))
o.j(0,"flint-color.panelMuted",s.i(0,k))}if(s.A(i)&&!a3.A(h)){o.j(0,h,s.i(0,i))
o.j(0,"flint-color.line",s.i(0,i))}if(s.A(g)&&!a3.A(f)){o.j(0,f,s.i(0,g))
o.j(0,"flint-color.ink",s.i(0,g))}if(s.A(e)){if(!a3.A(d))o.j(0,d,s.i(0,e))
if(!a3.A(c))o.j(0,c,s.i(0,e))}if(s.A(g)&&!a3.A(b))o.j(0,b,s.i(0,g))
if(s.A(g)&&!a3.A(a)){o.j(0,a,s.i(0,g))
o.j(0,"color.tooltipBackground",s.i(0,g))}if(s.A(m)&&!a3.A(a0)){o.j(0,a0,s.i(0,m))
o.j(0,"color.tooltipText",s.i(0,m))}a1=A.b7(a3,a1,a2)
a1.H(0,o)
return new A.dK(a1)}}
A.ez.prototype={}
A.a_.prototype={
gci(){var s=this.a
if(typeof s=="number")return A.z(s)+"%"
return J.v(s)}}
A.aG.prototype={
gak(){var s=this.b,r=A.a1(s),q=r.h("I<1,c>"),p=new A.I(s,r.h("c(1)").a(new A.fo()),q).bk(0,q.h("O(a4.E)").a(new A.fp())).E(0,"\n")
if(p.length===0)return""
return"@keyframes "+this.a+" {\n"+p+"\n}"}}
A.fo.prototype={
$1(a){var s
t.fo.a(a)
s=A.ih(a.b.T())
if(s.length===0)return""
return"  "+a.gci()+" { "+s+"; }"},
$S:27}
A.fp.prototype={
$1(a){return A.r(a).length!==0},
$S:4}
A.fb.prototype={
gak(){var s,r,q,p,o=this,n=o.b,m=o.c
if(m==null)n=null
else{s=m.c===B.p?m.b:m.a
n=s}s=A.n([],t.s)
if(n!=null)s.push(o.aK(":root",n.gaZ().gb3()))
r=m!=null
if(r)s.push(o.aK(':root[data-theme="light"], [data-theme="light"]',m.a.gaZ().gb3()))
if(r)s.push(o.aK(':root[data-theme="dark"], [data-theme="dark"]',m.b.gaZ().gb3()))
m=o.r
if(m!=null)s.push(o.a2("*",m))
m=o.e
if(m!=null)s.push(o.a2("html",m))
m=o.f
if(m!=null)s.push(o.a2("body",m))
m=o.w
if(m!=null)s.push(o.a2("a",m))
for(m=B.dN.gJ(),r=m.$ti,m=new A.a8(m.a(),r.h("a8<1>")),r=r.c;m.m();){q=m.b
if(q==null)q=r.a(q)
s.push(o.a2(q.a,q.b))}for(m=o.y,r=m.length,p=0;p<m.length;m.length===r||(0,A.cI)(m),++p)s.push(m[p].gak())
return new A.ab(s,t.h.a(new A.fc()),t.B).E(0,"\n")},
a2(a,b){var s,r=b.T(),q=A.ih(t.G.a(r)),p=A.lN(a,r.i(0,"scrollbar-display"))
if(B.c.K(q).length===0)return p
s=A.n([a+" { "+q+"; }"],t.s)
if(p.length!==0)s.push(p)
return B.a.E(s,"\n")},
aK(a,b){var s=A.ih(t.G.a(b))
if(B.c.K(s).length===0)return""
return a+" { "+s+"; }"}}
A.fc.prototype={
$1(a){return B.c.K(A.r(a)).length!==0},
$S:4}
A.hy.prototype={
$1(a){var s
t.d.a(a)
if(a.b!=null){s=a.a
s=s!=="_cssText"&&s!=="scrollbar-display"}else s=!1
return s},
$S:2}
A.hz.prototype={
$1(a){var s
t.d.a(a)
s=a.a
return s+": "+A.i(a.b,B.fE.C(0,s))},
$S:5}
A.l.prototype={
n(){var s,r,q,p,o=this,n=o.a
n=A.i(n==null?0:n,!1)
s=o.b
s=A.i(s==null?0:s,!1)
r=o.c
r=A.i(r==null?0:r,!1)
q=o.d
p=A.n([n,s,r,A.i(q==null?0:q,!1)],t.s)
if(B.a.dn(p,new A.el(p)))return B.a.gc2(p)
n=p[0]
s=p[2]
if(n===s&&p[1]===p[3])return n+" "+p[1]
r=p[1]
if(r===p[3])return n+" "+r+" "+s
return B.a.E(p," ")}}
A.el.prototype={
$1(a){return A.r(a)===B.a.gc2(this.a)},
$S:4}
A.X.prototype={
k(a){return this.a}}
A.ap.prototype={
n(){var s=this.c
if(s==="none")return"none"
return A.i(this.a,!1)+" "+s+" "+A.i(this.b,!1)},
k(a){return this.n()}}
A.a5.prototype={
n(){var s,r=this
if(r===B.fG)return"none"
s=A.n([],t.s)
s.push(A.i(0,!1))
s.push(A.i(r.b,!1))
s.push(A.i(r.c,!1))
s.push(A.i(r.d,!1))
s.push(A.i(r.e,!1))
return B.a.E(s," ")}}
A.al.prototype={
k(a){return this.a}}
A.fq.prototype={
$1(a){return t.dl.a(a).a},
$S:28}
A.fn.prototype={
k(a){return this.a}}
A.d0.prototype={
k(a){return this.a}}
A.ed.prototype={
k(a){return"border-box"}}
A.fd.prototype={
k(a){return"smooth"}}
A.ek.prototype={
k(a){return this.a}}
A.du.prototype={
k(a){return this.a}}
A.fs.prototype={
k(a){return"none"}}
A.em.prototype={
k(a){return"wrap"}}
A.ft.prototype={
k(a){return this.a}}
A.av.prototype={
k(a){return this.a}}
A.fr.prototype={
$1(a){return t.bc.a(a).a},
$S:29}
A.hS.prototype={
k(a){return this.a}}
A.b0.prototype={
R(){return"Display."+this.b}}
A.cX.prototype={
R(){return"FlexDirection."+this.b}}
A.cJ.prototype={
R(){return"AlignItems."+this.b}}
A.c_.prototype={
R(){return"JustifyContent."+this.b}}
A.c9.prototype={
R(){return"Position."+this.b}}
A.bq.prototype={}
A.fh.prototype={}
A.aA.prototype={}
A.R.prototype={}
A.d5.prototype={}
A.eF.prototype={
$1(a){return new A.ag("path",t.fd.a(a).b,B.ag)},
$S:30}
A.bP.prototype={}
A.d6.prototype={}
A.df.prototype={}
A.dz.prototype={}
A.dL.prototype={
R(){return"Tone."+this.b}}
A.ei.prototype={
R(){return"ComponentSize."+this.b}}
A.bK.prototype={
R(){return"ButtonVariant."+this.b}}
A.ey.prototype={
da(){var s=this.c
if(this.b==null||s==null||s.length===0)return null
return A.lV(A.ar(A.e(A.e(v.G.window).localStorage).getItem(s)))},
dc(){var s,r
try{s=A.e4(A.e(A.e(v.G.window).matchMedia("(prefers-color-scheme: dark)")).matches)?B.p:B.B
return s}catch(r){return null}},
bo(a){var s,r=A.T(A.e(v.G.document).documentElement)
if(r!=null)r.setAttribute("data-theme",a.c)
s=this.d
if(s!=null)s.setAttribute("data-theme",a.c)}}
A.cK.prototype={
U(){var s,r,q,p,o,n,m,l=null,k="color.muted",j=[]
for(s=this.y,r=l,q=0;q<20;++q){p=B.d3[q]
o=p.a
n=p.c
if(n!==r){j.push(new A.ag("p",A.aV(B.b,l,new A.m(B.a6,B.bM,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,10,700,l,l,new A.b(k,l),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),B.b,B.b),A.bI(n,B.f)))
r=n}m=o===s?new A.m(new A.l(8,12,8,12),l,l,l,l,l,l,l,B.j,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,13,600,l,l,new A.b("color.primary",l),l,l,l,l,l,l,l,l,l,new A.f("rgba(5, 150, 105, 0.08)"),8,l,new A.ap(1,new A.f("rgba(5, 150, 105, 0.2)"),"solid"),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.a5,l,l,l,l,l):new A.m(B.z,l,l,l,l,l,l,l,B.j,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,13,l,l,l,new A.b(k,l),l,l,l,l,l,l,l,l,l,l,8,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
j.push(A.at(p.b,B.f,m,"/fullstack/api/"+o,l))}s=A.a(l,l,l,l,l,new A.b("color.panel",l),l,A.ac(new A.b("color.line",l),"solid",1),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,2,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,0,l,l,l,l,l,l,l,B.a7,l,12,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.X("100%"),l,l,l,l)
p=A.a(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.i,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
return A.t(j,s.Z(p))}}
A.d4.prototype={
U(){var s,r=null,q=A.a(r,r,r,r,r,new A.b("color.panel",r),r,A.ac(new A.b("color.line",r),"solid",1),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,2,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,0,r,r,r,r,r,r,r,B.a7,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new A.X("100%"),r,r,r,r),p=A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.i,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
q=q.Z(p)
p=[]
for(s=0;s<10;++s)p.push(this.d9(B.cR[s]))
return A.t(p,q)},
d9(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="/fullstack/guides/",b="color.primary",a="rgba(5, 150, 105, 0.08)",a0="color.muted"
t.g4.a(a1)
s=a1.a
r=a1.b
q=a1.c
if(q==null){p=s===e.y?A.a(d,d,d,d,d,new A.f(a),d,A.ac(new A.f("rgba(5, 150, 105, 0.2)"),"solid",1),d,d,d,d,d,d,d,d,d,new A.b(b,d),d,d,B.a5,d,B.j,d,d,d,d,d,d,d,d,d,d,13,600,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.l(8,12,8,12),d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d):A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.b(a0,d),d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,13,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.z,d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
return A.at(r,B.f,p,c+s,d)}o=e.Q.i(0,s)===!0
p=J.e6(q)
n=p.ai(q,new A.eD(e))
m=A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.i,d,d,d,d,d,d,d,d,d,d,d,d,2,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
l=n?600:500
k=n?new A.b(b,d):new A.b(a0,d)
l=A.a(d,B.d,d,d,d,new A.f("rgba(0, 0, 0, 0)"),d,B.ar,d,d,d,d,d,d,d,d,d,k,d,d,d,d,B.e,d,d,d,d,d,d,d,d,d,d,13,l,6,d,d,d,d,d,d,B.cO,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.z,d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.X("100%"),d,d,d,d)
k=A.L(r,A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d))
l=[A.aY(d,[k,A.az(B.cp,n?new A.b(b,d):new A.b(a0,d),14)],l,new A.eE(e,o,s),B.b,B.t,B.az)]
if(o){k=A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.i,d,d,d,d,d,d,d,d,d,d,d,d,1,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.l(d,d,d,12),d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
j=[]
for(p=p.gt(q),i=e.y;p.m();){h=p.gq()
g=h.a
f=g===i?new A.m(new A.l(6,12,6,12),d,d,d,d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,12,600,d,d,new A.b(b,d),d,d,d,d,d,d,d,d,d,new A.f(a),6,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.bw,d,d,d,d,d):new A.m(B.bX,d,d,d,d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,12,d,d,d,new A.b(a0,d),d,d,d,d,d,d,d,d,d,d,6,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
j.push(A.at(h.b,B.f,f,c+g,d))}l.push(A.t(j,k))}return A.t(l,m)}}
A.eD.prototype={
$1(a){return t.fz.a(a).a===this.a.y},
$S:31}
A.eE.prototype={
$1(a){var s
A.ah(a)
s=this.a
return s.N(new A.eC(s,this.b,this.c))},
$S:1}
A.eC.prototype={
$0(){var s=!this.b
this.a.Q.j(0,this.c,s)
return s},
$S:0}
A.bv.prototype={
U(){var s,r,q,p,o,n=this,m=null,l=n.y,k=t.fF.a(l.i(0,"project")),j=k==null?m:k.aj(0,t.N,t.z)
if(j==null)j=B.O
k=j.i(0,"title")
s=k==null?m:J.v(k)
if(s==null)s="Flint build"
r=n.cR(j.i(0,"images"))
q=n.cT(j.i(0,"links"))
k=j.i(0,"built_with")
p=k==null?m:J.v(k)
if(p==null)p=""
k=A.a(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.i,m,m,m,m,m,m,m,m,m,m,m,m,24,m,m,m,m,m,m,m,m,m,m,m,m,m,new A.l(m,B.C,m,B.C),m,m,1050,A.a(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new A.l(48,16,48,16),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m,m,m,B.an,m,m,m,new A.l(34,16,34,16),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new A.X("100%"),m,m,m,m)
o=[n.cP(j,s,p,q)]
if(r.length!==0)o.push(n.cQ(s,r))
o.push(n.cD(j,q))
return new A.cf(l,A.t(o,k),m)},
cP(a,b,c,d){var s,r,q,p,o,n,m,l,k,j,i=null,h="color.muted"
t.P.a(a)
t.p.a(d)
s=A.a(i,i,i,i,i,new A.b("color.panel",i),i,A.ac(new A.b("color.line",i),"solid",1),i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.i,i,i,i,i,i,i,i,i,i,i,i,i,18,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,A.a(i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,new A.l(40,40,40,40),i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i,i,i,i,i,i,i,new A.l(24,24,24,24),i,24,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
r=A.a(i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.e,i,i,i,i,i,i,B.x,i,i,i,i,i,10,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
q=[this.bD("Built with Flint")]
if(c.length!==0)q.push(this.bD(c))
r=A.aa(q,r)
q=A.h4("h1",b,i,B.b,B.b,A.a(i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,new A.b("color.text",i),i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,32,800,i,i,i,i,i,i,i,i,i,i,i,i,i,1.12,new A.l(0,0,0,0),i,i,i,A.a(i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,44,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i),i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i))
p=a.i(0,"description")
p=p==null?i:J.v(p)
if(p==null)p=""
p=A.ch(p,A.a(i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,new A.b(h,i),i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,16,i,i,i,i,i,i,i,i,i,i,i,i,i,i,1.75,new A.l(0,0,0,0),i,i,780,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i))
o=A.a(i,B.d,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.e,i,i,i,i,i,i,B.x,i,i,i,i,i,14,i,i,i,i,i,i,B.w,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
n=a.i(0,"author")
n=n==null?i:J.v(n)
if(n==null)n="Flint developer"
n=A.L("By "+n,A.a(i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,new A.b(h,i),i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,13,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i))
m=A.a(i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,B.e,i,i,i,i,i,i,B.x,i,i,i,i,i,10,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i,i)
l=[]
for(k=d.length,j=0;j<d.length;d.length===k||(0,A.cI)(d),++j)l.push(this.bv(d[j]))
return A.t([r,q,p,A.aa([n,A.aa(l,m)],o)],s)},
cQ(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g=null
t.dy.a(b)
s=A.a(g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,B.i,g,g,g,g,g,g,g,g,g,g,g,g,14,g,"1fr",g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,A.a(g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,"repeat(3, minmax(0, 1fr))",g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g),g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g)
r=[]
for(q=a+" screenshot ",p=t.N,o=t.X,n=t.eh,m=t.ct,l=m.h("a4.E"),k=0;k<b.length;k=j){j=k+1
i=A.aB(["src",b[k],"alt",q+j,"loading","lazy","style",B.dQ],p,o)
h=A.aF(new A.I(B.f,n.a(A.hf()),m),l)
h.$flags=1
r.push(new A.bP("div",A.aV(B.b,g,new A.m(g,g,g,g,g,g,210,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,B.an,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,new A.b("color.panelStrong",g),18,g,new A.ap(1,new A.b("color.line",g),"solid"),g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g,g),B.b,B.b),A.bI(g,[new A.ag("img",i,h)])))}return A.t(r,s)},
cD(a,b){var s,r,q,p,o,n,m=null,l="solid",k="color.line",j="color.text",i="color.muted",h=t.P
h.a(a)
t.p.a(b)
s=A.a(m,B.ap,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.e,m,m,m,B.H,m,m,m,m,m,m,m,m,18,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.a(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.a9,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m)
r=A.a(m,m,m,m,m,new A.b("color.panel",m),m,A.ac(new A.b(k,m),l,1),m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.i,m,B.aC,m,m,m,m,m,m,m,m,m,m,14,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new A.l(22,22,22,22),m,18,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m)
q=A.iP("What the app does",A.a(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new A.b(j,m),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,22,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new A.l(0,0,0,0),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m))
p=a.i(0,"what_it_does")
p=p==null?m:J.v(p)
if(p==null)p=""
r=A.t([q,A.ch(p,A.a(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new A.b(i,m),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,15,m,m,m,m,m,m,m,m,m,m,m,m,m,m,1.75,new A.l(0,0,0,0),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m))],r)
p=A.a(m,m,m,m,m,new A.b("color.panelStrong",m),m,A.ac(new A.b(k,m),l,1),m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.i,m,m,m,m,m,m,m,m,m,m,m,m,12,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,A.a(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new A.X("min(300px, 100%)"),m,m,m,m),m,m,m,m,m,m,m,m,m,new A.l(18,18,18,18),m,16,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new A.X("100%"),m,m,m,m)
q=[A.iP("Project links",A.a(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new A.b(j,m),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,16,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new A.l(0,0,0,0),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m))]
o=b.length
if(o===0)q.push(A.ch("No external links were added.",A.a(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new A.b(i,m),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,13,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new A.l(0,0,0,0),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m)))
else for(n=0;n<b.length;b.length===o||(0,A.cI)(b),++n)q.push(this.bv(h.a(b[n])))
h=A.a(m,B.d,m,m,m,new A.f("rgba(14, 165, 233, 0.09)"),m,A.ac(new A.f("rgba(125, 211, 252, 0.32)"),l,1),m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.k,m,m,m,m,m,m,m,m,m,m,m,m,8,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new A.l(9,12,9,12),m,10,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m)
q.push(A.at(m,[A.az(B.ae,m,15),A.L("Back to showcase",m)],h,"/showcase",m))
return A.aa([r,A.t(q,p)],s)},
bv(a){var s,r,q,p,o=null
t.P.a(a)
s=a.i(0,"url")
s=s==null?o:J.v(s)
if(s==null)s="#"
r=A.a(o,B.d,o,o,o,new A.f("rgba(52, 211, 153, 0.1)"),o,A.ac(new A.f("rgba(52, 211, 153, 0.36)"),"solid",1),o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.k,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.l(9,13,9,13),o,10,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
q=A.az(B.cq,o,15)
p=a.i(0,"label")
p=p==null?o:J.v(p)
return A.at(o,[q,A.L(p==null?"Open link":p,o)],r,s,"_blank")},
bD(a){var s=null,r=A.a(s,s,s,s,s,new A.f("rgba(5, 150, 105, 0.08)"),s,A.ac(new A.f("rgba(5, 150, 105, 0.24)"),"solid",1),s,s,s,s,s,s,s,s,s,s,s,s,B.bp,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.l(5,10,5,10),s,999,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return A.t([A.L(a,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.primary",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,11,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],r)},
cR(a){var s
if(t.b.b(a)){s=J.im(a,new A.ff(),t.N)
s=A.aF(s,s.$ti.h("a4.E"))
return s}return B.d9},
cT(a){var s,r
if(t.b.b(a)){s=J.k0(a,t.I)
r=s.$ti
r=A.dh(s,r.h("Q<c,@>(d.E)").a(new A.fg()),r.h("d.E"),t.P)
s=A.aF(r,A.q(r).h("d.E"))
return s}return B.d8}}
A.ff.prototype={
$1(a){return J.v(a)},
$S:33}
A.fg.prototype={
$1(a){return t.I.a(a).aj(0,t.N,t.z)},
$S:34}
A.cW.prototype={
gaY(){var s=this.d.i(0,"flashSuccess")
s=s==null?null:J.v(s)
return s==null?"":s},
gaM(){var s=this.d.i(0,"flashError")
s=s==null?null:J.v(s)
return s==null?"":s},
U(){var s,r,q,p=this
if(p.gaY().length===0&&p.gaM().length===0)return A.ho("span",[],A.a3(t.N,t.X))
s=$.jS()
r=[]
if(p.gaY().length!==0){q=$.jR()
r.push(A.t([A.ch(p.gaY(),$.il())],q))}if(p.gaM().length!==0){q=$.jO()
r.push(A.t([A.ch(p.gaM(),$.il())],q))}return A.t(r,s)}}
A.d1.prototype={
U(){var s=null,r="100%",q="color.line",p="color.muted",o=A.a(s,s,s,s,s,new A.b("color.panel",s),s,s,s,s,s,s,s,A.ac(new A.b(q,s),"solid",1),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.bV,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.X(r),s,s,s,s),n=A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.e,s,s,s,B.H,s,s,s,s,s,s,s,s,36,s,s,s,s,s,s,s,s,s,s,s,s,s,B.c_,s,s,1152,s,s,s,s,s,s,s,s,s,s,B.c3,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.X(r),s,s,s,s),m=A.a(s,B.d,s,s,s,new A.f("rgba(16, 185, 129, 0.12)"),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.e,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.r,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,8,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s),l=t.L
l=A.aa([A.t([A.aa([A.t([A.jo(26)],m),A.t([A.L("Flint Dart",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,16,900,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.L("Full-Stack Dart Framework & Ecosystem",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,11,700,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],B.bJ)],B.bj),A.ch("Build production backends, reactive Web UI, typed Dart/Flutter clients, AI agents, and native MCP servers in one unified Dart stack.",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,13,s,s,s,s,s,s,s,s,s,s,s,s,s,s,1.6,B.n,s,s,380,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],B.bI),this.aS("Flint Packages",A.n([B.ec,B.ep,B.e7,B.eb,B.es,B.ew,B.eP],l)),this.aS("Updates & Resources",A.n([B.ee,B.eo,B.f6,B.eG,B.f_],l)),this.aS("Community",A.n([B.eE,B.f4,B.ev,B.ek,B.ex],l))],B.bx)
m=A.a(s,B.d,s,s,s,s,s,s,s,s,s,s,s,A.ac(new A.b(q,s),"solid",1),s,s,s,s,s,s,s,s,B.e,s,s,s,s,s,s,B.x,s,s,s,s,s,14,s,s,s,s,s,s,B.w,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.bU,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.X(r),s,s,s,s)
return A.t([A.t([l,A.t([A.L("Copyright 2026 Flint Dart. Maintained by Eulogia Technologies.",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.aa([A.L("v1.6.8",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,600,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.L("\u2022",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,10,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.L("MIT License",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,600,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.L("\u2022",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,10,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.L("Built with Dart",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,600,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],B.bK)],m)],n)],o)},
aS(a,b){var s,r,q,p,o=null
t.gk.a(b)
s=[A.L(a,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b("color.text",o),o,o,o,o,B.j,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.v,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))]
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.cI)(b),++q){p=b[q]
s.push(A.at(p.b,B.f,new A.m(o,o,o,o,o,o,o,o,B.j,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,13,o,o,o,new A.b("color.muted",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),p.a,o))}return A.t(s,B.bk)}}
A.ds.prototype={
gbs(){var s,r,q
if(!J.U(this.d.i(0,"canWriteBlog"),!0)){s=t.cq.a(A.kq(["admin","contributor"],t.N))
r=B.E.bd("auth.user").i(0,"role")
q=r==null?null:J.v(r)
s=q!=null&&s.C(0,q)}else s=!0
return s},
U(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="/",c="flintDartVersion",b="Fullstack",a="/fullstack",a0="/mcp",a1="/client",a2="/hardware",a3="Overview",a4="Features",a5="pub.dev \u2197",a6="Flint Dart \u2197",a7="color.line",a8="color.panel",a9="color.text",b0="color.muted",b1=A.ac(new A.b(a7,e),"solid",1),b2=A.i(18,!1),b3=A.a(e,e,e,e,e,new A.f("rgba(255, 255, 255, 0.9)"),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),b4=t.f
b3=A.a(e,e,e,e,new A.fn("blur("+b2+")"),new A.b(a8,e),e,e,b1,e,e,e,e,e,e,e,e,e,e,e,A.a(e,e,e,e,e,A.ec(A.n([A.iw(90,B.d0),B.Y],b4)),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,b3,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.e1,e,e,e,e,e,e,e,e,e,e,e,e,0,e,e,e,e,e,e,e,e,50)
s=f.gY()
r=s!=="ecosystem"
b1=f.d
b2=b1.i(0,c)
q="v"+A.z(b2==null?"1.6.8":b2)
if(s==="fullstack"){b2=b1.i(0,c)
q="v"+A.z(b2==null?"1.6.8":b2)
p=a
o=b
n=B.y}else if(s==="mcp"){b2=b1.i(0,"flintMcpVersion")
q="v"+A.z(b2==null?"0.3.0":b2)
p=a0
o="MCP Server"
n=B.a3}else if(s==="client"){b2=b1.i(0,"flintClientVersion")
q="v"+A.z(b2==null?"0.1.0":b2)
p=a1
o="Client SDK"
n=B.M}else{m="v0.1.0"
if(s==="ai"){q=m
o="AI Engine"
p="/ai"
n=B.a2}else if(s==="hardware"){q=m
p=a2
o="Hardware (R&D)"
n=B.Z}else{p=d
o="Dart Framework"
n=B.y}}b2=A.a(e,B.d,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.e,e,e,e,e,e,e,e,e,e,e,e,e,10,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,0,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)
l=A.a(e,B.d,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.e,e,e,e,e,e,e,e,e,e,e,e,e,12,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)
k=A.Z(new A.f("rgba(56, 189, 248, 0.34)"))
k=A.a(e,B.d,e,e,e,A.ec(A.n([A.iw(135,B.dg),new A.b(a8,e)],b4)),e,k,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,38,e,e,B.r,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new A.b("radius.md",e),e,e,e,e,e,new A.b("shadow.glow",e),e,e,e,e,e,e,e,e,e,e,38,e,e,e,e)
k=A.t([A.jo(30)],k)
b4=A.a(e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.i,e,e,e,e,e,e,e,e,e,e,e,e,2,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)
j=A.a(e,B.d,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.e,e,e,e,e,e,e,e,e,e,e,e,e,6,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)
i=A.L("Flint",A.a(e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new A.b(a9,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,15,800,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e))
h=A.a(e,e,e,e,e,new A.f("rgba(52, 211, 153, 0.12)"),e,A.Z(new A.f("rgba(52, 211, 153, 0.3)")),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.bT,e,999,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)
j=A.aa([i,A.t([A.L(q,B.bu)],h)],j)
b4=[A.at(e,[k,A.t([j,A.L(o,A.a(e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,r?n:new A.b(b0,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,11,800,e,e,e,e,e,e,e,e,e,e,0.3,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e))],b4)],l,p,e)]
if(r){l=A.a(e,B.d,e,e,e,new A.f("rgba(255, 255, 255, 0.05)"),e,A.Z(new A.b(a7,e)),e,e,e,e,e,e,e,e,e,new A.b(b0,e),e,e,e,e,B.m,e,e,e,e,e,e,e,e,e,e,11,700,4,e,e,e,e,A.a(e,e,e,e,e,new A.f("rgba(255, 255, 255, 0.1)"),e,e,e,e,e,e,e,e,e,e,e,new A.b(a9,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.bW,e,999,e,e,e,e,e,e,A.a(e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.k,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e)
b4.push(A.at(e,[A.az(B.ae,e,12),A.L("Flint Dart",e)],l,d,e))}if(J.U(b1.i(0,"showGuideMenu"),!0))b4.push(f.cO())
if(J.U(b1.i(0,"showApiMenu"),!0))b4.push(f.cq())
b1=A.aa(b4,b2)
s=f.gY()
if(s==="fullstack")g=A.n([f.u(a,a3),f.u("/fullstack#features",a4),f.u("/fullstack/guides","Guides"),f.u("/fullstack/api","API"),f.u("/fullstack/whats-new","What's New"),f.u("/fullstack/changelog","Changelog"),f.u(a0,"Flint MCP"),f.u(d,"Home \u2197")],t.Y)
else if(s==="mcp")g=A.n([f.u(a0,a3),f.u("/mcp#quickstart","Quick Start"),f.u("/mcp#oauth","OAuth 2.1"),f.u("/mcp#tools","Tools & OpenAPI"),f.u("https://pub.dev/packages/flint_mcp",a5),f.u(d,a6)],t.Y)
else if(s==="client")g=A.n([f.u(a1,a3),f.u("/client#features",a4),f.u("/client#caching","Caching"),f.u("/client#channels","Real-Time"),f.u("https://pub.dev/packages/flint_client",a5),f.u(d,a6)],t.Y)
else if(s==="ai")g=A.n([f.u("/ai",a3),f.u("/ai#agents","Agents"),f.u("/ai#tools","Tool Policies"),f.u("/ai#chat","Streaming"),f.u("https://pub.dev/packages/flint_ai",a5),f.u(d,a6)],t.Y)
else{b2=t.Y
g=s==="hardware"?A.n([f.u(a2,a3),f.u("/hardware#sensors","Sensors"),f.u("/hardware#statemachine","State Machine"),f.u("/hardware#wokwi","Wokwi Simulator"),f.u("https://pub.dev/packages/flint_hardware",a5),f.u(d,a6)],b2):A.n([f.u(a,b),f.u("/guides","Guides"),f.u("/api","API"),f.u(a0,"MCP"),f.u(a1,"Client"),f.u("/ai","AI"),f.u("/examples","Examples"),f.u("/blog","Blog")],b2)}b1=[A.t([b1,A.aa(g,A.a(e,B.d,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.m,e,e,e,e,e,e,e,e,e,e,e,e,6,e,e,e,e,e,e,e,e,e,e,A.a(e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)),f.cU()],B.bD)]
if(f.e)b1.push(f.cV())
if(f.f)b1.push(f.cN())
if(f.r)b1.push(f.cp())
return A.t(b1,b3)},
gY(){var s,r="ecosystem",q=this.d,p=q.i(0,"activePillar"),o=p==null?null:J.v(p)
if(o!=null&&o.length!==0)return o
q=q.i(0,"currentPath")
s=q==null?null:J.v(q)
if(s==null)s=""
if(s==="/examples"||B.c.L(s,"/examples/"))return r
if(B.c.L(s,"/fullstack")||B.c.L(s,"/guides")||B.c.L(s,"/api")||B.c.L(s,"/whats-new")||B.c.L(s,"/changelog")||B.c.L(s,"/ui"))return"fullstack"
if(B.c.L(s,"/client"))return"client"
if(B.c.L(s,"/mcp"))return"mcp"
if(B.c.L(s,"/ai"))return"ai"
if(B.c.L(s,"/hardware"))return"hardware"
return r},
cO(){var s=null,r=A.aB(["aria-label",this.f?"Close guide navigation":"Open guide navigation"],t.N,t.X),q=A.Z(new A.f("rgba(52, 211, 153, 0.34)")),p=this.f,o=p?new A.f("rgba(52, 211, 153, 0.16)"):new A.b("color.panel",s)
q=A.a(s,B.d,s,s,s,o,s,q,s,s,s,s,s,s,s,s,s,new A.b("color.primary",s),s,s,B.bE,s,B.k,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.r,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.m,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,B.n,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s)
return A.aY(A.az(p?B.I:B.ad,s,17),B.f,q,new A.f0(this),r,B.t,B.u)},
cq(){var s=null,r=A.aB(["aria-label",this.r?"Close API navigation":"Open API navigation"],t.N,t.X),q=A.Z(new A.f("rgba(56, 189, 248, 0.34)")),p=this.r,o=p?new A.f("rgba(14, 165, 233, 0.18)"):new A.b("color.panel",s)
q=A.a(s,B.d,s,s,s,o,s,q,s,s,s,s,s,s,s,s,s,new A.b("color.accent",s),s,s,B.bA,s,B.k,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.r,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.m,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,B.n,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s)
return A.aY(A.az(p?B.I:B.ac,s,17),B.f,q,new A.eV(this),r,B.t,B.u)},
u(a,b){var s=null,r=A.a(s,s,s,s,s,new A.f("rgba(255, 255, 255, 0.06)"),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return A.at(b,B.f,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.a5(0,0,3,new A.f("rgba(56, 189, 248, 0.28)")),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,13,700,s,s,s,s,s,r,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.bZ,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,new A.av("all 160ms ease"),s,s,s,s,s,s,s),a,s)},
cU(){var s,r,q,p=this,o=null,n="radius.md",m="rgba(52, 211, 153, 0.34)",l="rgba(52, 211, 153, 0.1)",k="color.primary",j="auth.user",i=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,o,o,o,o,o,o,10,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),h=[]
if(p.gbs())h.push(A.at("Write",B.f,A.a(o,o,o,o,o,new A.f(l),o,A.Z(new A.f(m)),o,o,o,o,o,o,o,o,o,new A.b(k,o),o,o,o,o,B.m,o,o,o,o,o,o,o,o,o,o,13,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.k,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,B.z,o,new A.b(n,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),"/blog/write",o))
h.push(p.dd())
s=p.d
if(J.U(s.i(0,"isAuthenticated"),!0)||B.aA.gdN()!=null){r=A.a(o,B.d,o,o,o,new A.f(l),o,A.Z(new A.f(m)),o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.m,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,B.a8,o,new A.b("radius.pill",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
q=A.t(B.f,A.a(o,o,o,o,o,new A.f("#6ee7b7"),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,9999,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o))
s=s.i(0,"currentUserLabel")
s=s==null?o:J.v(s)
if(s==null){s=B.E.bd(j).i(0,"name")
s=s==null?o:J.v(s)}if(s==null){s=B.E.bd(j).i(0,"email")
s=s==null?o:J.v(s)}if(s==null)s="Signed in"
h.push(A.t([q,A.L(s,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b(k,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))],r))}h.push(A.at("GitHub",B.f,A.a(o,o,o,o,o,new A.f("rgba(2, 132, 199, 0.08)"),o,A.Z(new A.f("rgba(2, 132, 199, 0.28)")),o,o,o,o,o,o,o,o,o,new A.b("color.accent",o),o,o,B.bB,o,o,o,o,o,o,o,o,o,o,o,o,13,800,o,o,o,o,o,A.a(o,o,o,o,o,new A.f("rgba(2, 132, 199, 0.14)"),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.z,o,new A.b(n,o),o,o,o,o,o,o,o,o,o,o,o,o,o,new A.av("all 160ms ease"),o,o,o,o,o,o,o),"https://github.com/flint-dart/flint_dart","_blank"))
h.push(A.aY("Menu",B.f,A.a(o,o,o,o,o,new A.b("color.panel",o),o,A.Z(new A.f("rgba(51, 65, 85, 0.95)")),o,o,o,o,o,o,o,o,o,new A.b("color.muted",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.m,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,56,o,o,o,o,o,o,o,B.a8,o,new A.b(n,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),new A.f2(p),B.b,B.t,B.u))
return A.aa(h,i)},
bN(a){return new A.bw($.hG().a,new A.f8(a),null,t.ch)},
dd(){return this.bN(!1)},
cV(){var s,r,q,p=this,o=null,n="/fullstack",m="Overview",l="Features",k="Examples",j="/",i="Flint Dart Home",h="/mcp",g="Flint MCP",f="/client",e="Client SDK",d="/ai",c="AI Engine",b="/questions",a="Questions",a0="pub.dev Package",a1="Fullstack Framework",a2="radius.md",a3="color.panel",a4="color.muted",a5="color.line",a6=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.S,o,o,0,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,100),a7=A.ho("button",B.f,A.aB(["type","button","aria-label","Close navigation","onClick",new A.f5(p),"style",B.P],t.N,t.X)),a8=A.Z(new A.f("rgba(71, 85, 105, 0.8)")),a9=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.a5(18,44,-28,new A.f("rgba(15, 23, 42, 0.22)")),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
a9=A.a(o,o,o,o,o,new A.b(a3,o),o,a8,o,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.a5(18,54,-24,new A.f("rgba(0, 0, 0, 0.58)")),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,a9,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bR,B.R,new A.b(a2,o),o,12,o,o,o,o,o,o,o,o,o,12,o,o,o,o,new A.X("min(360px, calc(100% - 24px))"),o,o,o,o)
a8=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,o,o,o,o,o,o,12,o,o,o,o,o,o,B.w,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
s=A.L("Navigation",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b("color.text",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,14,900,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))
r=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
a8=A.aa([s,A.aa([p.bN(!0),A.aY("Close",B.f,A.a(o,o,o,o,o,new A.b(a3,o),o,A.Z(new A.f("rgba(51, 65, 85, 0.95)")),o,o,o,o,o,o,o,o,o,new A.b(a4,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,58,o,o,o,o,o,o,o,B.bY,o,new A.b(a2,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),new A.f6(p),B.b,B.t,B.u)],r)],a8)
r=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.i,o,o,o,o,o,o,o,o,o,o,o,o,6,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bS,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
s=[]
if(p.gY()==="fullstack")B.a.H(s,[A.L("FLINT FULLSTACK",B.bq),p.l(n,m),p.l("/fullstack#features",l),p.l("/fullstack/guides","Guides"),p.l("/fullstack/api","API Reference"),p.l("/fullstack/whats-new","What's New"),p.l("/fullstack/changelog","Changelog"),p.l("/fullstack/examples",k),A.t(B.f,A.a(o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.A,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),A.L("PACKAGES",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b(a4,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,11,800,o,o,o,o,o,o,o,o,o,o,0.5,o,o,o,B.v,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(j,i),p.l(h,g),p.l(f,e),p.l(d,c),p.l("/blog","Blog"),p.l(b,a)])
else if(p.gY()==="mcp")B.a.H(s,[A.L("FLINT MCP SERVER",B.bv),p.l(h,m),p.l("/mcp#quickstart","Quick Start"),p.l("/mcp#oauth","OAuth 2.1 & PKCE"),p.l("/mcp#tools","Tools & OpenAPI Actions"),p.l("https://pub.dev/packages/flint_mcp",a0),A.t(B.f,A.a(o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.A,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(j,i),p.l(n,a1),p.l(f,e),p.l(d,c)])
else if(p.gY()==="client")B.a.H(s,[A.L("FLINT CLIENT SDK",B.bh),p.l(f,m),p.l("/client#features",l),p.l("/client#caching","Caching"),p.l("/client#channels","Real-Time Channels"),p.l("https://pub.dev/packages/flint_client",a0),A.t(B.f,A.a(o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.A,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(j,i),p.l(n,a1),p.l(h,g),p.l(d,c)])
else if(p.gY()==="ai")B.a.H(s,[A.L("FLINT AI ENGINE",B.bo),p.l(d,m),p.l("/ai#agents","Agents & Workflows"),p.l("/ai#tools","Tool Policies"),p.l("/ai#chat","Streaming Chat"),p.l("https://pub.dev/packages/flint_ai",a0),A.t(B.f,A.a(o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.A,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(j,i),p.l(n,a1),p.l(h,g),p.l(f,e)])
else if(p.gY()==="hardware")B.a.H(s,[A.L("FLINT HARDWARE (R&D)",B.bm),p.l("/hardware",m),p.l("/hardware#sensors","Sensors & IMU"),p.l("/hardware#statemachine","State Machine"),p.l("/hardware#wokwi","Wokwi Simulator"),p.l("https://pub.dev/packages/flint_hardware",a0),A.t(B.f,A.a(o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.A,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(j,i),p.l(n,a1),p.l(h,g),p.l(f,e),p.l(d,c)])
else{q=[p.l(j,"Flint Dart"),p.l(n,"Fullstack"),p.l("/guides","Guides"),p.l("/api","API"),p.l(h,"MCP"),p.l(f,"Client"),p.l(d,"AI"),p.l("/examples",k),p.l("/blog","Blog"),p.l(b,a)]
if(p.gbs())q.push(p.l("/blog/write","Write Blog Post"))
B.a.H(s,q)}return A.t([a7,A.t([a8,A.t(s,r)],a9)],a6)},
cN(){var s,r,q=null,p="radius.md",o="color.panel",n=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.m,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,B.S,q,q,0,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,100),m=t.N,l=A.ho("button",B.f,A.aB(["type","button","aria-label","Close guide navigation","onClick",new A.eY(this),"style",B.P],m,t.X)),k=A.Z(new A.f("rgba(71, 85, 105, 0.8)")),j=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a5(18,44,-28,new A.f("rgba(15, 23, 42, 0.22)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
j=A.a(q,q,q,q,q,new A.b(o,q),q,k,q,q,q,q,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a5(18,54,-24,new A.f("rgba(0, 0, 0, 0.58)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,q,q,j,q,q,q,new A.X("calc(100vh - 104px)"),q,q,q,q,q,q,q,B.am,q,q,q,B.n,B.R,new A.b(p,q),q,16,q,q,q,q,q,q,q,q,q,82,q,q,q,q,q,q,q,q,q)
k=A.a(q,B.d,q,q,q,q,q,q,A.ac(new A.f("rgba(30, 41, 59, 1)"),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,B.w,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.l(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a(q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.aa([A.az(B.ad,B.G,16),A.L("Guides",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,14,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],s)
r=A.a(q,B.d,q,q,q,new A.b(o,q),q,A.Z(new A.f("rgba(51, 65, 85, 0.95)")),q,q,q,q,q,q,q,q,q,new A.b("color.muted",q),q,q,q,q,B.k,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,B.r,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.n,q,new A.b(p,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,q,q)
k=A.aa([s,A.aY(A.az(B.I,q,16),B.f,r,new A.eZ(this),B.dS,B.t,B.u)],k)
r=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.l(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=this.d.i(0,"initialSection")
s=s==null?q:J.v(s)
if(s==null)s="introduction"
m=A.a3(m,t.y)
if(B.a.C(B.dc,s))m.j(0,"start",!0)
if(B.a.C(B.dj,s))m.j(0,"routing",!0)
if(B.a.C(B.df,s))m.j(0,"middleware",!0)
if(B.a.C(B.d1,s))m.j(0,"auth",!0)
if(B.a.C(B.cP,s))m.j(0,"data",!0)
if(B.a.C(B.d2,s))m.j(0,"ui",!0)
if(B.a.C(B.cQ,s))m.j(0,"background",!0)
if(B.a.C(B.cV,s))m.j(0,"reference",!0)
return A.t([l,A.t([k,A.t([new A.d4(s,!0,m,q)],r)],j)],n)},
cp(){var s,r,q=null,p="radius.md",o="color.panel",n=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.m,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,B.S,q,q,0,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,100),m=A.ho("button",B.f,A.aB(["type","button","aria-label","Close API navigation","onClick",new A.eS(this),"style",B.P],t.N,t.X)),l=A.Z(new A.f("rgba(71, 85, 105, 0.8)")),k=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a5(18,44,-28,new A.f("rgba(15, 23, 42, 0.22)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
k=A.a(q,q,q,q,q,new A.b(o,q),q,l,q,q,q,q,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a5(18,54,-24,new A.f("rgba(0, 0, 0, 0.58)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,q,q,k,q,q,q,new A.X("calc(100vh - 104px)"),q,q,q,q,q,q,q,B.am,q,q,q,B.n,B.R,new A.b(p,q),q,16,q,q,q,q,q,q,q,q,q,82,q,q,q,q,q,q,q,q,q)
l=A.a(q,B.d,q,q,q,q,q,q,A.ac(new A.f("rgba(30, 41, 59, 1)"),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,B.w,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.l(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a(q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.aa([A.az(B.ac,B.L,16),A.L("API",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,14,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],s)
r=A.a(q,B.d,q,q,q,new A.b(o,q),q,A.Z(new A.f("rgba(51, 65, 85, 0.95)")),q,q,q,q,q,q,q,q,q,new A.b("color.muted",q),q,q,q,q,B.k,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,B.r,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.n,q,new A.b(p,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,q,q)
l=A.aa([s,A.aY(A.az(B.I,q,16),B.f,r,new A.eT(this),B.dR,B.t,B.u)],l)
r=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.l(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=this.d.i(0,"initialSection")
s=s==null?q:J.v(s)
return A.t([m,A.t([l,A.t([new A.cK(s==null?"flint-class":s,!0,q)],r)],k)],n)},
l(a,b){var s=null
return A.at(b,B.f,A.a(s,s,s,s,s,new A.b("color.panel",s),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,B.j,s,s,s,s,s,s,s,s,s,s,14,800,s,s,s,s,s,A.a(s,s,s,s,s,new A.f("rgba(255, 255, 255, 0.07)"),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.bL,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),a,s)}}
A.f0.prototype={
$1(a){var s
A.ah(a)
s=this.a
return s.N(new A.f_(s))},
$S:1}
A.f_.prototype={
$0(){var s=this.a
s.e=!1
s.f=!s.f},
$S:0}
A.eV.prototype={
$1(a){var s
A.ah(a)
s=this.a
return s.N(new A.eU(s))},
$S:1}
A.eU.prototype={
$0(){var s=this.a
s.f=s.e=!1
s.r=!s.r},
$S:0}
A.f2.prototype={
$1(a){var s
A.ah(a)
s=this.a
return s.N(new A.f1(s))},
$S:1}
A.f1.prototype={
$0(){var s=this.a
s.r=s.f=!1
s.e=!0},
$S:0}
A.f8.prototype={
$1(a){var s=null,r=t.W.a(a)===B.p,q=r?"Switch to light mode":"Switch to dark mode",p=A.aB(["aria-label",q,"title",q],t.N,t.X),o=this.a,n=o?B.C:38,m=o?B.a6:B.n,l=A.Z(new A.b("color.line",s)),k=o?8:s
n=A.a(s,B.d,s,s,s,new A.b("color.panel",s),s,l,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,B.k,s,s,s,s,s,s,s,s,s,s,s,s,k,s,s,s,38,A.a(s,s,s,s,s,new A.b("color.panelStrong",s),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.primary",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,B.r,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,m,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,new A.av("all 160ms ease"),s,s,n,s,s,s,s)
m=[A.az(r?B.cn:B.co,s,17)]
if(o){o=r?"Light mode":"Dark mode"
m.push(A.L(o,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)))}return A.aY(s,m,n,new A.f7(),p,B.t,B.u)},
$S:35}
A.f7.prototype={
$1(a){var s,r,q,p
A.ah(a)
s=$.hG()
r=s.a
q=r.a===B.p?B.B:B.p
r.a=r.$ti.c.a(q)
r.c7()
p=s.c
if(s.b!=null&&p!=null&&p.length!==0)A.e(A.e(v.G.window).localStorage).setItem(p,q.c)
s.bo(q)
return q},
$S:1}
A.f5.prototype={
$1(a){var s=this.a
return s.N(new A.f4(s))},
$S:3}
A.f4.prototype={
$0(){return this.a.e=!1},
$S:0}
A.f6.prototype={
$1(a){var s
A.ah(a)
s=this.a
return s.N(new A.f3(s))},
$S:1}
A.f3.prototype={
$0(){return this.a.e=!1},
$S:0}
A.eY.prototype={
$1(a){var s=this.a
return s.N(new A.eX(s))},
$S:3}
A.eX.prototype={
$0(){return this.a.f=!1},
$S:0}
A.eZ.prototype={
$1(a){var s
A.ah(a)
s=this.a
return s.N(new A.eW(s))},
$S:1}
A.eW.prototype={
$0(){return this.a.f=!1},
$S:0}
A.eS.prototype={
$1(a){var s=this.a
return s.N(new A.eR(s))},
$S:3}
A.eR.prototype={
$0(){return this.a.r=!1},
$S:0}
A.eT.prototype={
$1(a){var s
A.ah(a)
s=this.a
return s.N(new A.eQ(s))},
$S:1}
A.eQ.prototype={
$0(){return this.a.r=!1},
$S:0}
A.cf.prototype={
aE(a){t.D.a(a)
this.sdI(a.y)
this.z=a.z},
U(){var s=$.jQ(),r=this.y
return A.t([new A.ds(r,null),new A.cW(r,null),A.t([this.z],B.bn),new A.d1(null)],s)},
sdI(a){this.y=t.P.a(a)}}
A.hJ.prototype={}
A.fE.prototype={}
A.cp.prototype={$iky:1}
A.fF.prototype={
$1(a){return this.a.$1(A.e(a))},
$S:7}
A.hv.prototype={
$1(a){return new A.bv(t.P.a(a),null)},
$S:36};(function aliases(){var s=J.aP.prototype
s.cl=s.k
s=A.d.prototype
s.bk=s.be
s=A.V.prototype
s.ck=s.b7
s.cj=s.b_})();(function installTearOffs(){var s=hunkHelpers._static_1,r=hunkHelpers._static_0,q=hunkHelpers._instance_0u,p=hunkHelpers.installStaticTearOff
s(A,"m0","kH",6)
s(A,"m1","kI",6)
s(A,"m2","kJ",6)
r(A,"jn","lS",0)
s(A,"m7","lc",14)
q(A.V.prototype,"gb5","a7",0)
q(A.W.prototype,"gb5","a7",0)
s(A,"hf","mv",38)
q(A.bw.prototype,"gb5","a7",0)
s(A,"jx","lk",39)
p(A,"mt",1,null,["$2$unitlessNumber","$1"],["i",function(a){return A.i(a,!1)}],26,0)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.o,null)
q(A.o,[A.hM,J.d8,A.cd,J.aX,A.d,A.bL,A.G,A.aL,A.K,A.A,A.fe,A.aE,A.c3,A.ck,A.cl,A.ae,A.ci,A.aJ,A.bN,A.bd,A.aQ,A.fu,A.f9,A.bQ,A.cz,A.eL,A.c2,A.b6,A.c1,A.bV,A.ct,A.dS,A.dE,A.e2,A.au,A.dX,A.fY,A.fW,A.dT,A.a8,A.ao,A.dV,A.bb,A.S,A.dU,A.dD,A.e0,A.fw,A.e_,A.cs,A.cR,A.cT,A.fT,A.fD,A.dt,A.cg,A.fG,A.eA,A.u,A.a6,A.e3,A.bx,A.cV,A.ea,A.en,A.cn,A.dQ,A.x,A.bR,A.cZ,A.cq,A.dB,A.bJ,A.f,A.m,A.d2,A.eb,A.d3,A.cY,A.a9,A.dK,A.b,A.d_,A.ez,A.a_,A.aG,A.fb,A.l,A.X,A.ap,A.a5,A.al,A.fn,A.d0,A.ed,A.fd,A.ek,A.du,A.fs,A.em,A.ft,A.av,A.hS,A.aA,A.R,A.ey,A.hJ,A.cp])
q(J.d8,[J.da,J.bT,J.bX,J.bW,J.bY,J.bU,J.b4])
q(J.bX,[J.aP,J.B,A.bt,A.c6])
q(J.aP,[J.dv,J.b9,J.aO])
r(J.d9,A.cd)
r(J.eG,J.B)
q(J.bU,[J.bS,J.db])
q(A.d,[A.bz,A.p,A.a0,A.ab,A.ba,A.cr,A.dR,A.e1,A.bC])
r(A.aZ,A.bz)
r(A.co,A.aZ)
q(A.G,[A.b_,A.aD,A.dY])
q(A.aL,[A.cQ,A.ef,A.cP,A.dI,A.hp,A.hr,A.fA,A.fz,A.h1,A.fP,A.fl,A.fy,A.eO,A.et,A.eu,A.ep,A.eq,A.es,A.hx,A.ht,A.hu,A.hC,A.hD,A.h9,A.ha,A.hb,A.hc,A.hd,A.hh,A.hi,A.h5,A.h6,A.fj,A.fo,A.fp,A.fc,A.hy,A.hz,A.el,A.fq,A.fr,A.eF,A.eD,A.eE,A.ff,A.fg,A.f0,A.eV,A.f2,A.f8,A.f7,A.f5,A.f6,A.eY,A.eZ,A.eS,A.eT,A.fF,A.hv])
q(A.cQ,[A.eg,A.ej,A.eH,A.hq,A.h2,A.he,A.fQ,A.eP,A.fU,A.eo,A.hk,A.h0,A.ee])
q(A.K,[A.de,A.aH,A.dc,A.dN,A.dA,A.dW,A.bZ,A.cN,A.aC,A.cj,A.dM,A.b8,A.cS])
r(A.by,A.A)
r(A.bM,A.by)
q(A.p,[A.a4,A.b5,A.eM,A.H])
r(A.b1,A.a0)
q(A.a4,[A.I,A.dZ])
q(A.aJ,[A.bA,A.bB])
r(A.j,A.bA)
r(A.C,A.bB)
r(A.w,A.bN)
q(A.aQ,[A.bO,A.cy])
r(A.br,A.bO)
r(A.c8,A.aH)
q(A.dI,[A.dC,A.bp])
q(A.c6,[A.di,A.bu])
q(A.bu,[A.cu,A.cw])
r(A.cv,A.cu)
r(A.c4,A.cv)
r(A.cx,A.cw)
r(A.c5,A.cx)
q(A.c4,[A.dj,A.dk])
q(A.c5,[A.dl,A.dm,A.dn,A.dp,A.dq,A.c7,A.dr])
r(A.cA,A.dW)
q(A.cP,[A.fB,A.fC,A.fX,A.fH,A.fL,A.fK,A.fJ,A.fI,A.fO,A.fN,A.fM,A.fm,A.fx,A.h8,A.ex,A.er,A.ew,A.ev,A.hj,A.fk,A.fi,A.eC,A.f_,A.eU,A.f1,A.f4,A.f3,A.eX,A.eW,A.eR,A.eQ])
r(A.cm,A.dV)
r(A.be,A.cy)
r(A.dd,A.bZ)
r(A.eI,A.cR)
q(A.cT,[A.eK,A.eJ])
r(A.fS,A.fT)
q(A.aC,[A.ca,A.d7])
q(A.x,[A.V,A.aM,A.b3,A.ag,A.b2])
q(A.V,[A.W,A.cW,A.ds])
q(A.W,[A.bw,A.cK,A.d4,A.bv,A.d1,A.cf])
r(A.dP,A.bJ)
r(A.dg,A.dP)
q(A.fD,[A.ay,A.aj,A.b0,A.cX,A.cJ,A.c_,A.c9,A.dL,A.ei,A.bK])
q(A.ag,[A.bq,A.fh,A.d5,A.bP,A.d6,A.df,A.dz])
r(A.fE,A.dD)
s(A.by,A.ci)
s(A.cu,A.A)
s(A.cv,A.ae)
s(A.cw,A.A)
s(A.cx,A.ae)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{h:"int",E:"double",bm:"num",c:"String",O:"bool",a6:"Null",y:"List",o:"Object",Q:"Map",M:"JSObject"},mangledNames:{},types:["~()","~(o)","O(u<c,o?>)","~(@)","O(c)","c(u<c,o?>)","~(~())","~(M)","a6(M)","a6()","u<c,@>(@,@)","a6(@)","~(o?,o?)","O(x)","@(@)","~(c,o?)","a6(o,aR)","~(h,@)","O(c?)","c(c?)","a6(@,aR)","c(u<aj,m>)","c(u<ay,m>)","as<~>(bR,h)","as<~>()","@(@,c)","c(o?{unitlessNumber:O})","c(a_)","c(al)","c(av)","ag(R)","O(+(c,c))","@(c)","c(@)","Q<c,@>(Q<@,@>)","bq(aj)","bv(Q<c,@>)","a6(~())","x(o?)","c(o)","c(u<c,m>)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.j&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.C&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.l0(v.typeUniverse,JSON.parse('{"dv":"aP","b9":"aP","aO":"aP","mD":"bt","da":{"O":[],"F":[]},"bT":{"F":[]},"bX":{"M":[]},"aP":{"M":[]},"B":{"y":["1"],"p":["1"],"M":[],"d":["1"]},"d9":{"cd":[]},"eG":{"B":["1"],"y":["1"],"p":["1"],"M":[],"d":["1"]},"aX":{"P":["1"]},"bU":{"E":[],"bm":[]},"bS":{"E":[],"h":[],"bm":[],"F":[]},"db":{"E":[],"bm":[],"F":[]},"b4":{"c":[],"fa":[],"F":[]},"bz":{"d":["2"]},"bL":{"P":["2"]},"aZ":{"bz":["1","2"],"d":["2"],"d.E":"2"},"co":{"aZ":["1","2"],"bz":["1","2"],"p":["2"],"d":["2"],"d.E":"2"},"b_":{"G":["3","4"],"Q":["3","4"],"G.K":"3","G.V":"4"},"de":{"K":[]},"bM":{"A":["h"],"ci":["h"],"y":["h"],"p":["h"],"d":["h"],"A.E":"h"},"p":{"d":["1"]},"a4":{"p":["1"],"d":["1"]},"aE":{"P":["1"]},"a0":{"d":["2"],"d.E":"2"},"b1":{"a0":["1","2"],"p":["2"],"d":["2"],"d.E":"2"},"c3":{"P":["2"]},"I":{"a4":["2"],"p":["2"],"d":["2"],"d.E":"2","a4.E":"2"},"ab":{"d":["1"],"d.E":"1"},"ck":{"P":["1"]},"ba":{"d":["1"],"d.E":"1"},"cl":{"P":["1"]},"by":{"A":["1"],"ci":["1"],"y":["1"],"p":["1"],"d":["1"]},"j":{"bA":[],"aJ":[]},"C":{"bB":[],"aJ":[]},"bN":{"Q":["1","2"]},"w":{"bN":["1","2"],"Q":["1","2"]},"cr":{"d":["1"],"d.E":"1"},"bd":{"P":["1"]},"bO":{"aQ":["1"],"ce":["1"],"p":["1"],"d":["1"]},"br":{"bO":["1"],"aQ":["1"],"ce":["1"],"p":["1"],"d":["1"]},"c8":{"aH":[],"K":[]},"dc":{"K":[]},"dN":{"K":[]},"cz":{"aR":[]},"aL":{"aN":[]},"cP":{"aN":[]},"cQ":{"aN":[]},"dI":{"aN":[]},"dC":{"aN":[]},"bp":{"aN":[]},"dA":{"K":[]},"aD":{"G":["1","2"],"iB":["1","2"],"Q":["1","2"],"G.K":"1","G.V":"2"},"b5":{"p":["1"],"d":["1"],"d.E":"1"},"c2":{"P":["1"]},"eM":{"p":["1"],"d":["1"],"d.E":"1"},"b6":{"P":["1"]},"H":{"p":["u<1,2>"],"d":["u<1,2>"],"d.E":"u<1,2>"},"c1":{"P":["u<1,2>"]},"bA":{"aJ":[]},"bB":{"aJ":[]},"bV":{"kv":[],"fa":[]},"ct":{"cc":[],"bs":[]},"dR":{"d":["cc"],"d.E":"cc"},"dS":{"P":["cc"]},"dE":{"bs":[]},"e1":{"d":["bs"],"d.E":"bs"},"e2":{"P":["bs"]},"bt":{"M":[],"F":[]},"c6":{"M":[]},"di":{"M":[],"F":[]},"bu":{"ak":["1"],"M":[]},"c4":{"A":["E"],"y":["E"],"ak":["E"],"p":["E"],"M":[],"d":["E"],"ae":["E"]},"c5":{"A":["h"],"y":["h"],"ak":["h"],"p":["h"],"M":[],"d":["h"],"ae":["h"]},"dj":{"A":["E"],"y":["E"],"ak":["E"],"p":["E"],"M":[],"d":["E"],"ae":["E"],"F":[],"A.E":"E"},"dk":{"A":["E"],"y":["E"],"ak":["E"],"p":["E"],"M":[],"d":["E"],"ae":["E"],"F":[],"A.E":"E"},"dl":{"A":["h"],"y":["h"],"ak":["h"],"p":["h"],"M":[],"d":["h"],"ae":["h"],"F":[],"A.E":"h"},"dm":{"A":["h"],"y":["h"],"ak":["h"],"p":["h"],"M":[],"d":["h"],"ae":["h"],"F":[],"A.E":"h"},"dn":{"A":["h"],"y":["h"],"ak":["h"],"p":["h"],"M":[],"d":["h"],"ae":["h"],"F":[],"A.E":"h"},"dp":{"A":["h"],"y":["h"],"ak":["h"],"p":["h"],"M":[],"d":["h"],"ae":["h"],"F":[],"A.E":"h"},"dq":{"A":["h"],"y":["h"],"ak":["h"],"p":["h"],"M":[],"d":["h"],"ae":["h"],"F":[],"A.E":"h"},"c7":{"A":["h"],"y":["h"],"ak":["h"],"p":["h"],"M":[],"d":["h"],"ae":["h"],"F":[],"A.E":"h"},"dr":{"A":["h"],"y":["h"],"ak":["h"],"p":["h"],"M":[],"d":["h"],"ae":["h"],"F":[],"A.E":"h"},"dW":{"K":[]},"cA":{"aH":[],"K":[]},"a8":{"P":["1"]},"bC":{"d":["1"],"d.E":"1"},"ao":{"K":[]},"cm":{"dV":["1"]},"S":{"as":["1"]},"be":{"aQ":["1"],"iC":["1"],"ce":["1"],"p":["1"],"d":["1"]},"cs":{"P":["1"]},"A":{"y":["1"],"p":["1"],"d":["1"]},"G":{"Q":["1","2"]},"aQ":{"ce":["1"],"p":["1"],"d":["1"]},"cy":{"aQ":["1"],"ce":["1"],"p":["1"],"d":["1"]},"dY":{"G":["c","@"],"Q":["c","@"],"G.K":"c","G.V":"@"},"dZ":{"a4":["c"],"p":["c"],"d":["c"],"d.E":"c","a4.E":"c"},"bZ":{"K":[]},"dd":{"K":[]},"E":{"bm":[]},"h":{"bm":[]},"y":{"p":["1"],"d":["1"]},"cc":{"bs":[]},"c":{"fa":[]},"cN":{"K":[]},"aH":{"K":[]},"aC":{"K":[]},"ca":{"K":[]},"d7":{"K":[]},"cj":{"K":[]},"dM":{"K":[]},"b8":{"K":[]},"cS":{"K":[]},"dt":{"K":[]},"cg":{"K":[]},"e3":{"aR":[]},"bx":{"kz":[]},"V":{"x":[]},"W":{"V":[],"x":[]},"ag":{"x":[]},"aM":{"x":[]},"b3":{"x":[]},"b2":{"x":[]},"bw":{"W":["@"],"V":[],"x":[],"W.0":"@"},"dg":{"bJ":[]},"dP":{"bJ":[]},"bq":{"x":[]},"fh":{"x":[]},"d5":{"x":[]},"bP":{"x":[]},"d6":{"x":[]},"df":{"x":[]},"dz":{"x":[]},"cK":{"W":["@"],"V":[],"x":[],"W.0":"@"},"d4":{"W":["@"],"V":[],"x":[],"W.0":"@"},"bv":{"W":["@"],"V":[],"x":[],"W.0":"@"},"cW":{"V":[],"x":[]},"d1":{"W":["@"],"V":[],"x":[],"W.0":"@"},"ds":{"V":[],"x":[]},"cf":{"W":["@"],"V":[],"x":[],"W.0":"@"},"fE":{"dD":["1"]},"cp":{"ky":["1"]},"kh":{"y":["h"],"p":["h"],"d":["h"]},"kF":{"y":["h"],"p":["h"],"d":["h"]},"kE":{"y":["h"],"p":["h"],"d":["h"]},"kf":{"y":["h"],"p":["h"],"d":["h"]},"kC":{"y":["h"],"p":["h"],"d":["h"]},"kg":{"y":["h"],"p":["h"],"d":["h"]},"kD":{"y":["h"],"p":["h"],"d":["h"]},"kd":{"y":["E"],"p":["E"],"d":["E"]},"ke":{"y":["E"],"p":["E"],"d":["E"]}}'))
A.l_(v.typeUniverse,JSON.parse('{"by":1,"bu":1,"cy":1,"cR":2,"cT":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.af
return{n:s("ao"),E:s("ay"),e8:s("bM"),q:s("w<c,c>"),J:s("w<c,o?>"),R:s("br<c>"),x:s("m"),V:s("p<@>"),C:s("K"),dH:s("V"),ex:s("V(Q<c,@>)"),w:s("x"),eh:s("x(o?)"),W:s("aj"),Z:s("aN"),fd:s("R"),c:s("d<@>"),Y:s("B<x>"),l:s("B<R>"),eO:s("B<M>"),r:s("B<a_>"),f:s("B<o>"),L:s("B<+(c,c)>"),s:s("B<c>"),O:s("B<aG>"),t:s("B<@>"),dC:s("B<h>"),d4:s("B<c?>"),T:s("bT"),m:s("M"),g:s("aO"),aU:s("ak<@>"),fo:s("a_"),U:s("y<x>"),p:s("y<Q<c,@>>"),gk:s("y<+(c,c)>"),dy:s("y<c>"),b:s("y<@>"),ah:s("u<ay,m>"),ce:s("u<aj,m>"),dv:s("u<c,m>"),u:s("u<c,@>"),d:s("u<c,o?>"),A:s("Q<c,cn>"),P:s("Q<c,@>"),I:s("Q<@,@>"),G:s("Q<c,o?>"),ct:s("I<o?,x>"),a:s("a6"),K:s("o"),gT:s("mE"),bQ:s("+()"),fz:s("+(c,c)"),g4:s("+(c,c,y<+(c,c)>?)"),cz:s("cc"),cq:s("ce<c>"),D:s("cf"),j:s("aR"),ch:s("bw<aj>"),gU:s("W<@>"),N:s("c"),dl:s("al"),bc:s("av"),dm:s("F"),eK:s("aH"),ak:s("b9"),B:s("ab<c>"),cp:s("cm<cq>"),k:s("cn"),bJ:s("S<cq>"),_:s("S<@>"),fJ:s("S<h>"),fl:s("S<V(Q<c,@>)?>"),y:s("O"),al:s("O(o)"),h:s("O(c)"),i:s("E"),z:s("@"),fO:s("@()"),v:s("@(o)"),Q:s("@(o,aR)"),S:s("h"),eH:s("as<a6>?"),an:s("M?"),bM:s("y<@>?"),fF:s("Q<@,@>?"),X:s("o?"),dk:s("c?"),F:s("bb<@,@>?"),e:s("e_?"),fQ:s("O?"),cD:s("E?"),h6:s("h?"),cg:s("bm?"),g5:s("~()?"),bX:s("~(M)?"),o:s("bm"),H:s("~"),M:s("~()"),cA:s("~(c,@)"),as:s("~(h,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.cJ=J.d8.prototype
B.a=J.B.prototype
B.q=J.bS.prototype
B.af=J.bU.prototype
B.c=J.b4.prototype
B.cK=J.aO.prototype
B.cL=J.bX.prototype
B.ao=J.dv.prototype
B.U=J.b9.prototype
B.d=new A.cJ("center",2,"center")
B.ap=new A.cJ("flex-start",0,"start")
B.l=new A.f("transparent")
B.aq=new A.ap(1,B.l,"solid")
B.aM=new A.f("rgba(0, 0, 0, 0)")
B.ar=new A.ap(0,B.aM,"solid")
B.av=new A.ay(1024,2,"lg")
B.aw=new A.ay(1280,3,"xl")
B.ax=new A.ay(640,0,"sm")
B.ay=new A.ay(768,1,"md")
B.fZ=new A.bK(0,"solid")
B.u=new A.bK(2,"outline")
B.az=new A.bK(3,"ghost")
B.E=new A.dg()
B.aA=new A.ea()
B.aB=new A.ed()
B.aC=new A.cY()
B.x=new A.em()
B.V=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.aD=function() {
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
B.aI=function(getTagFallback) {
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
B.aE=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.aH=function(hooks) {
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
B.aG=function(hooks) {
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
B.aF=function(hooks) {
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
B.W=function(hooks) { return hooks; }

B.D=new A.eI()
B.aJ=new A.dt()
B.aK=new A.fd()
B.K=new A.fe()
B.X=new A.fs()
B.o=new A.fw()
B.F=new A.e3()
B.y=new A.f("#34d399")
B.Y=new A.f("rgba(5, 7, 13, 0.94)")
B.Z=new A.f("#f97316")
B.G=new A.f("#a7f3d0")
B.L=new A.f("#bae6fd")
B.a2=new A.f("#a78bfa")
B.M=new A.f("#38bdf8")
B.a3=new A.f("#10b981")
B.bd=new A.ei(2,"md")
B.be=new A.ek("pointer")
B.bf=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.v=new A.l(null,null,4,null)
B.bh=new A.m(null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.M,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.e=new A.b0("flex",3,"flex")
B.bj=new A.m(null,null,null,null,null,null,null,null,B.e,12,B.d,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.i=new A.b0("grid",5,"grid")
B.bk=new A.m(null,null,null,null,150,null,null,null,B.i,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bl=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"scale(1)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bm=new A.m(null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.Z,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.J=new A.X("100%")
B.H=new A.cX("column",2,"column")
B.bn=new A.m(null,null,B.J,null,null,null,null,null,B.e,null,B.d,null,null,null,B.H,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bo=new A.m(null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.a2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.N=new A.f("rgba(52, 211, 153, 0.08)")
B.ba=new A.f("rgba(52, 211, 153, 0.24)")
B.au=new A.ap(1,B.ba,"solid")
B.bp=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.N,null,null,B.au,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bq=new A.m(null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.c0=new A.l(null,12,null,12)
B.br=new A.m(B.c0,null,null,null,null,null,34,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bs=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(16px)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bt=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bu=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,10,800,null,null,B.y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bv=new A.m(null,B.v,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.a3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bw=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.G,null,null,null,null,null,null,null,null,null,B.N,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.w=new A.c_("space-between",5,"between")
B.bx=new A.m(null,null,null,null,null,null,null,null,B.e,36,null,null,B.w,null,null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.c4=new A.l(null,8,null,8)
B.by=new A.m(B.c4,null,null,null,null,null,28,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.a4=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(0)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.a_=new A.f("rgba(15, 23, 42, 0.72)")
B.bA=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.L,null,null,null,null,null,null,null,null,null,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aT=new A.f("rgba(52, 211, 153, 0.1)")
B.aU=new A.f("rgba(52, 211, 153, 0.2)")
B.at=new A.ap(1,B.aU,"solid")
B.a5=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.G,null,null,null,null,null,null,null,null,null,B.aT,null,null,B.at,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aX=new A.f("rgba(14, 165, 233, 0.1)")
B.b1=new A.f("rgba(56, 189, 248, 0.32)")
B.as=new A.ap(1,B.b1,"solid")
B.bB=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.L,null,null,null,null,null,null,null,null,null,B.aX,null,null,B.as,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bC=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"scale(0.95)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bN=new A.l(14,20,14,20)
B.bO=new A.l(14,36,14,36)
B.bz=new A.m(B.bO,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bP=new A.l(14,56,14,56)
B.bi=new A.m(B.bP,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bQ=new A.l(14,80,14,80)
B.bg=new A.m(B.bQ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bD=new A.m(B.bN,null,B.J,null,null,B.J,null,null,B.e,16,B.d,null,B.w,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.bz,B.bi,B.bg,null)
B.bE=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.G,null,null,null,null,null,null,null,null,null,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.c2=new A.l(null,18,null,18)
B.bF=new A.m(B.c2,null,null,null,null,null,46,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.c1=new A.l(null,14,null,14)
B.bG=new A.m(B.c1,null,null,null,null,null,40,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bH=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(-16px)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bI=new A.m(null,null,null,null,260,380,null,null,B.i,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bJ=new A.m(null,null,null,null,null,null,null,null,B.i,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bK=new A.m(null,null,null,null,null,null,null,null,B.e,12,B.d,null,null,null,null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.j=new A.b0("block",0,"block")
B.k=new A.b0("inline-flex",4,"inlineFlex")
B.m=new A.b0("none",6,"none")
B.n=new A.l(0,0,0,0)
B.a6=new A.l(0,12,0,12)
B.bL=new A.l(11,12,11,12)
B.bM=new A.l(12,null,4,null)
B.a7=new A.l(16,16,16,16)
B.bR=new A.l(18,18,18,18)
B.bS=new A.l(18,null,null,null)
B.bT=new A.l(1,5,1,5)
B.bU=new A.l(20,null,20,null)
B.bV=new A.l(48,null,0,null)
B.bW=new A.l(4,8,4,8)
B.bX=new A.l(6,12,6,12)
B.bY=new A.l(6,8,6,8)
B.a8=new A.l(7,10,7,10)
B.bZ=new A.l(8,10,8,10)
B.z=new A.l(8,12,8,12)
B.A=new A.l(8,null,8,null)
B.C=new A.X("auto")
B.c_=new A.l(null,B.C,null,B.C)
B.c3=new A.l(null,20,null,20)
B.a9=new A.cX("row",0,"row")
B.p=new A.aj("dark",1,"dark")
B.B=new A.aj("light",0,"light")
B.aj={bg:0,text:1,muted:2,panel:3,panelStrong:4,line:5,primary:6,accent:7,warning:8}
B.b6=new A.f("#f8fafc")
B.a0=new A.f("#0f172a")
B.aW=new A.f("#475569")
B.a1=new A.f("#ffffff")
B.b_=new A.f("#f1f5f9")
B.b0=new A.f("rgba(148, 163, 184, 0.42)")
B.aP=new A.f("#059669")
B.b8=new A.f("#0284c7")
B.aL=new A.f("#b45309")
B.dP=new A.w(B.aj,[B.b6,B.a0,B.aW,B.a1,B.b_,B.b0,B.aP,B.b8,B.aL],t.J)
B.dY={pageX:0,sectionY:1}
B.fM=new A.X("min(1152px, calc(100% - 32px))")
B.ai=new A.w(B.dY,[B.fM,64],t.J)
B.dX={md:0,pill:1}
B.ah=new A.w(B.dX,[8,9999],t.J)
B.al={sm:0,glow:1}
B.aO=new A.f("rgba(15, 23, 42, 0.18)")
B.fK=new A.a5(14,34,-24,B.aO)
B.aZ=new A.f("rgba(2, 132, 199, 0.2)")
B.fI=new A.a5(18,54,-30,B.aZ)
B.dt=new A.w(B.al,[B.fK,B.fI],t.J)
B.e_={sans:0,mono:1}
B.c8=new A.d0('Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif')
B.c9=new A.d0('ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace')
B.dr=new A.w(B.e_,[B.c8,B.c9],t.J)
B.Q={}
B.b=new A.w(B.Q,[],t.J)
B.h0=new A.dK(B.b)
B.c7=new A.d_(B.dP,B.ai,B.ah,B.dt)
B.aV=new A.f("#05070d")
B.b7=new A.f("#a8b3c5")
B.b9=new A.f("#111827")
B.aN=new A.f("rgba(51, 65, 85, 0.82)")
B.aR=new A.f("#f59e0b")
B.dO=new A.w(B.aj,[B.aV,B.a1,B.b7,B.a0,B.b9,B.aN,B.y,B.M,B.aR],t.J)
B.aQ=new A.f("rgba(2, 6, 23, 0.42)")
B.fH=new A.a5(14,34,-24,B.aQ)
B.b2=new A.f("rgba(56, 189, 248, 0.42)")
B.fJ=new A.a5(18,54,-30,B.b2)
B.ds=new A.w(B.al,[B.fH,B.fJ],t.J)
B.c6=new A.d_(B.dO,B.ai,B.ah,B.ds)
B.c5=new A.ez(B.c7,B.c6,B.p)
B.aa=new A.d3("88% 8%")
B.ab=new A.d3("18% 0%")
B.h={d:0}
B.dD=new A.w(B.h,["M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z"],t.J)
B.cz=new A.R(B.dD)
B.dJ=new A.w(B.h,["M12 2V3.5M12 20.5V22M19.0708 19.0713L18.0101 18.0106M5.98926 5.98926L4.9286 4.9286M22 12H20.5M3.5 12H2M19.0713 4.92871L18.0106 5.98937M5.98975 18.0107L4.92909 19.0714"],t.J)
B.cF=new A.R(B.dJ)
B.dh=s([B.cz,B.cF],t.l)
B.cn=new A.aA("sun03",B.dh)
B.dz=new A.w(B.h,["M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"],t.J)
B.cv=new A.R(B.dz)
B.dB=new A.w(B.h,["M12 22C15.3137 22 18 17.5228 18 12C18 6.47715 15.3137 2 12 2"],t.J)
B.cx=new A.R(B.dB)
B.dI=new A.w(B.h,["M10 14.5C10 15.3284 9.32843 16 8.5 16C7.67157 16 7 15.3284 7 14.5C7 13.6716 7.67157 13 8.5 13C9.32843 13 10 13.6716 10 14.5Z"],t.J)
B.cE=new A.R(B.dI)
B.dK=new A.w(B.h,["M11.125 7H11M11.25 7C11.25 7.13807 11.1381 7.25 11 7.25C10.8619 7.25 10.75 7.13807 10.75 7C10.75 6.86193 10.8619 6.75 11 6.75C11.1381 6.75 11.25 6.86193 11.25 7Z"],t.J)
B.cG=new A.R(B.dK)
B.dk=s([B.cv,B.cx,B.cE,B.cG],t.l)
B.co=new A.aA("moon",B.dk)
B.dE=new A.w(B.h,["M8 17H16"],t.J)
B.cA=new A.R(B.dE)
B.dL=new A.w(B.h,["M8 13H12"],t.J)
B.cH=new A.R(B.dL)
B.dG=new A.w(B.h,["M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z"],t.J)
B.cC=new A.R(B.dG)
B.db=s([B.cA,B.cH,B.cC],t.l)
B.ac=new A.aA("file02",B.db)
B.dM=new A.w(B.h,["M15.5 7H8.5M12.499 11H8.49902"],t.J)
B.cI=new A.R(B.dM)
B.dA=new A.w(B.h,["M20 22H6C4.89543 22 4 21.1046 4 20M4 20C4 18.8954 4.89543 18 6 18H20V6C20 4.11438 20 3.17157 19.4142 2.58579C18.8284 2 17.8856 2 16 2H10C7.17157 2 5.75736 2 4.87868 2.87868C4 3.75736 4 5.17157 4 8V20Z"],t.J)
B.cw=new A.R(B.dA)
B.dC=new A.w(B.h,["M19.5 18C19.5 18 18.5 18.7628 18.5 20C18.5 21.2372 19.5 22 19.5 22"],t.J)
B.cy=new A.R(B.dC)
B.cW=s([B.cI,B.cw,B.cy],t.l)
B.ad=new A.aA("book02",B.cW)
B.dy=new A.w(B.h,["M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9"],t.J)
B.cu=new A.R(B.dy)
B.cU=s([B.cu],t.l)
B.cp=new A.aA("chevronDown",B.cU)
B.dF=new A.w(B.h,["M14.9961 17H16.9961C19.7575 17 21.9961 14.7614 21.9961 12C21.9961 9.23858 19.7575 7 16.9961 7H14.9961M8.99609 17H6.99609C4.23467 17 1.99609 14.7614 1.99609 12C1.99609 9.23858 4.23467 7 6.99609 7H8.99609"],t.J)
B.cB=new A.R(B.dF)
B.dH=new A.w(B.h,["M8.49609 12H15.4961"],t.J)
B.cD=new A.R(B.dH)
B.cY=s([B.cB,B.cD],t.l)
B.cq=new A.aA("link",B.cY)
B.dv=new A.w(B.h,["M18 6L12 12M12 12L6 18M12 12L18 18M12 12L6 6"],t.J)
B.cr=new A.R(B.dv)
B.cT=s([B.cr],t.l)
B.I=new A.aA("x",B.cT)
B.dw=new A.w(B.h,["M5.5 12.002H19"],t.J)
B.cs=new A.R(B.dw)
B.dx=new A.w(B.h,["M10.9999 18.002C10.9999 18.002 4.99998 13.583 4.99997 12.0019C4.99996 10.4208 11 6.00195 11 6.00195"],t.J)
B.ct=new A.R(B.dx)
B.dp=s([B.cs,B.ct],t.l)
B.ae=new A.aA("arrowLeft02",B.dp)
B.cM=new A.eJ(null)
B.cN=new A.eK(null)
B.cO=new A.c_("flex-start",0,"start")
B.r=new A.c_("center",2,"center")
B.cP=s(["models","models-and-database","database","database-api","orm","orm-query","orm-relations","table-sync","seeders","cache","storage"],t.s)
B.cQ=s(["websockets","jobs-and-workers","isolate","isolate-tasks","logging"],t.s)
B.fb=new A.C("flint-story","Flint Story",null)
B.el=new A.j("flint-vs-jaspr","Flint vs Jaspr")
B.di=s([B.el],t.L)
B.fr=new A.C("comparisons","Comparisons",B.di)
B.eI=new A.j("introduction","Introduction")
B.ej=new A.j("getting-started","Getting Started")
B.eH=new A.j("installation","Install")
B.eR=new A.j("create-run","Create & Run")
B.ez=new A.j("cli","CLI")
B.e2=new A.j("project-structure","Project Structure")
B.eD=new A.j("building-a-feature","Building A Feature")
B.ed=new A.j("common-patterns","Common Patterns")
B.f0=new A.j("testing","Testing")
B.dl=s([B.eI,B.ej,B.eH,B.eR,B.ez,B.e2,B.eD,B.ed,B.f0],t.L)
B.fD=new A.C("start","Start",B.dl)
B.eU=new A.j("routing","Overview")
B.f9=new A.j("route-params","Route Params")
B.eJ=new A.j("query-params","Query Params")
B.f2=new A.j("request-response","Request & Response")
B.er=new A.j("request-body","Request Body")
B.eL=new A.j("file-uploads","File Uploads")
B.eV=new A.j("route-groups","Route Groups")
B.da=s([B.eU,B.f9,B.eJ,B.f2,B.er,B.eL,B.eV],t.L)
B.fi=new A.C("routing","Routing",B.da)
B.eN=new A.j("middleware","Overview")
B.e4=new A.j("validation","Input Validation")
B.dm=s([B.eN,B.e4],t.L)
B.fp=new A.C("middleware","Middleware",B.dm)
B.eu=new A.j("authentication","Overview")
B.eq=new A.j("sessions","Sessions & Cookies")
B.e6=new A.j("sessions-and-cookies","Session Details")
B.eX=new A.j("security","Security")
B.eS=new A.j("security-and-utilities","Security Utilities")
B.f7=new A.j("errors","Errors & Exceptions")
B.eh=new A.j("helpers","Helpers & Utils")
B.d4=s([B.eu,B.eq,B.e6,B.eX,B.eS,B.f7,B.eh],t.L)
B.fh=new A.C("authentication","Auth & Security",B.d4)
B.eO=new A.j("models","Overview")
B.ef=new A.j("models-and-database","Models And Database")
B.eB=new A.j("database","Database")
B.eW=new A.j("database-api","Database API")
B.eQ=new A.j("orm","ORM")
B.ea=new A.j("orm-query","Query")
B.e3=new A.j("orm-relations","Relations")
B.eA=new A.j("table-sync","Table Sync")
B.eY=new A.j("seeders","Seeders")
B.ey=new A.j("cache","Caching")
B.eZ=new A.j("storage","Storage")
B.dd=s([B.eO,B.ef,B.eB,B.eW,B.eQ,B.ea,B.e3,B.eA,B.eY,B.ey,B.eZ],t.L)
B.ff=new A.C("data","Data",B.dd)
B.e8=new A.j("build-and-rendering","Build & Rendering")
B.em=new A.j("frontend-ui","Frontend UI")
B.eT=new A.j("ui-widgets","UI Widgets & State")
B.f3=new A.j("views","Views")
B.e9=new A.j("templates","Template Engine")
B.en=new A.j("theme-mode","Light & Dark Mode")
B.cS=s([B.e8,B.em,B.eT,B.f3,B.e9,B.en],t.L)
B.fe=new A.C("ui","Web UI",B.cS)
B.f5=new A.j("websockets","WebSockets")
B.f1=new A.j("jobs-and-workers","Jobs & Workers")
B.e5=new A.j("isolate","Isolate Tasks")
B.ei=new A.j("isolate-tasks","Isolate Details")
B.eK=new A.j("logging","Logging")
B.d5=s([B.f5,B.f1,B.e5,B.ei,B.eK],t.L)
B.fA=new A.C("background","Realtime & Workers",B.d5)
B.et=new A.j("architecture","Architecture")
B.eM=new A.j("mail","Mail")
B.f8=new A.j("ai","AI Runtime")
B.eg=new A.j("swagger-docs","Swagger Docs")
B.eF=new A.j("swagger-and-api-docs","Swagger Details")
B.eC=new A.j("deployment","Deployment")
B.d_=s([B.et,B.eM,B.f8,B.eg,B.eF,B.eC],t.L)
B.fv=new A.C("reference","Reference",B.d_)
B.cR=s([B.fb,B.fr,B.fD,B.fi,B.fp,B.fh,B.ff,B.fe,B.fA,B.fv],A.af("B<+(c,c,y<+(c,c)>?)>"))
B.cV=s(["mail","ai","swagger-docs","swagger-and-api-docs","deployment"],t.s)
B.aS=new A.f("rgba(16, 185, 129, 0.12)")
B.ca=new A.a9(B.aS,null)
B.cd=new A.a9(B.l,30)
B.cX=s([B.ca,B.cd],t.f)
B.aY=new A.f("rgba(14, 165, 233, 0.14)")
B.cj=new A.a9(B.aY,null)
B.cf=new A.a9(B.l,34)
B.cZ=s([B.cj,B.cf],t.f)
B.b3=new A.f("rgba(56, 189, 248, 0.08)")
B.cg=new A.a9(B.b3,null)
B.ck=new A.a9(B.N,null)
B.cb=new A.a9(B.Y,null)
B.d0=s([B.cg,B.ck,B.cb],t.f)
B.d1=s(["authentication","sessions","sessions-and-cookies","security","security-and-utilities","errors","helpers"],t.s)
B.d2=s(["build-and-rendering","frontend-ui","ui-widgets","views","templates","theme-mode"],t.s)
B.fj=new A.C("flint-class","Flint Class","Core Framework")
B.fk=new A.C("request","Request","Core Framework")
B.fx=new A.C("response","Response","Core Framework")
B.fa=new A.C("router","Router","Core Framework")
B.fq=new A.C("middleware","Middleware","Core Framework")
B.fu=new A.C("model","Model","Database")
B.fc=new A.C("query-builder","Query Builder","Database")
B.ft=new A.C("migration","Migration","Database")
B.fy=new A.C("schema","Schema","Database")
B.fn=new A.C("auth","Auth Manager","Authentication")
B.fm=new A.C("guards","Auth Guards","Authentication")
B.fg=new A.C("providers","Auth Providers","Authentication")
B.fw=new A.C("components","Components","Flint UI")
B.fd=new A.C("layout","Layout","Flint UI")
B.fo=new A.C("forms","Forms","Flint UI")
B.fl=new A.C("cache","Cache","Utilities")
B.fz=new A.C("session","Session","Utilities")
B.fB=new A.C("storage","Storage","Utilities")
B.fs=new A.C("mail","Mail","Utilities")
B.fC=new A.C("validation","Validation","Utilities")
B.d3=s([B.fj,B.fk,B.fx,B.fa,B.fq,B.fu,B.fc,B.ft,B.fy,B.fn,B.fm,B.fg,B.fw,B.fd,B.fo,B.fl,B.fz,B.fB,B.fs,B.fC],A.af("B<+(c,c,c)>"))
B.d7=s([],A.af("B<~(cZ)>"))
B.ag=s([],t.Y)
B.d8=s([],A.af("B<Q<c,@>>"))
B.d9=s([],t.s)
B.h_=s([],t.O)
B.d6=s([],A.af("B<mG>"))
B.f=s([],A.af("B<o?>"))
B.dc=s(["introduction","getting-started","installation","create-run","cli","project-structure","building-a-feature","common-patterns","testing"],t.s)
B.b4=new A.f("rgba(56, 189, 248, 0.16)")
B.ch=new A.a9(B.b4,null)
B.ce=new A.a9(B.l,32)
B.de=s([B.ch,B.ce],t.f)
B.df=s(["middleware","validation"],t.s)
B.b5=new A.f("rgba(56, 189, 248, 0.24)")
B.ci=new A.a9(B.b5,null)
B.bb=new A.f("rgba(52, 211, 153, 0.18)")
B.cl=new A.a9(B.bb,null)
B.dg=s([B.ci,B.cl],t.f)
B.dj=s(["routing","route-params","query-params","request-response","request-body","file-uploads","route-groups"],t.s)
B.bc=new A.f("rgba(52, 211, 153, 0.12)")
B.cm=new A.a9(B.bc,null)
B.cc=new A.a9(B.l,28)
B.dn=s([B.cm,B.cc],t.f)
B.dZ={display:0,"max-width":1}
B.dq=new A.w(B.dZ,["block","100%"],t.J)
B.dV={display:0,"flex-direction":1}
B.du=new A.w(B.dV,["flex","row"],t.J)
B.dN=new A.w(B.Q,[],A.af("w<c,m>"))
B.O=new A.w(B.Q,[],A.af("w<c,@>"))
B.dT={position:0,inset:1,display:2,width:3,height:4,padding:5,margin:6,border:7,"border-radius":8,background:9,appearance:10,cursor:11}
B.P=new A.w(B.dT,["absolute","0","block","100%","100%","0","0","0","0","rgba(2, 6, 23, 0.78)","none","pointer"],t.q)
B.dU={width:0,height:1,"min-height":2,"object-fit":3,display:4}
B.dQ=new A.w(B.dU,["100%","100%","210px","cover","block"],t.q)
B.ak={"aria-label":0}
B.dR=new A.w(B.ak,["Close API navigation"],t.J)
B.dS=new A.w(B.ak,["Close guide navigation"],t.J)
B.am=new A.du("auto")
B.an=new A.du("hidden")
B.R=new A.c9("absolute",2,"absolute")
B.S=new A.c9("fixed",3,"fixed")
B.e1=new A.c9("sticky",4,"sticky")
B.e7=new A.j("/client","Flint Client SDK")
B.eb=new A.j("/ai","Flint AI Engine")
B.ec=new A.j("/fullstack","Flint Dart (Fullstack)")
B.ee=new A.j("/fullstack/whats-new","What's New")
B.ek=new A.j("https://github.com/flint-dart/flint_dart/discussions","Discussions")
B.eo=new A.j("/fullstack/changelog","Fullstack Changelog")
B.ep=new A.j("/mcp","Flint MCP Server")
B.es=new A.j("/examples","Examples")
B.ev=new A.j("https://github.com/flint-dart/flint_dart/issues","Issues")
B.ew=new A.j("/fullstack/guides","Guides")
B.ex=new A.j("https://github.com/flint-dart/flint_dart/pulls","Pull requests")
B.eE=new A.j("/showcase","Built with Flint")
B.eG=new A.j("/blog","Blog")
B.eP=new A.j("/fullstack/api","API Reference")
B.f_=new A.j("/dart","Dart Lessons")
B.f4=new A.j("/showcase/submit","Submit a build")
B.f6=new A.j("/questions","Questions")
B.e0={flex:0,"flex-grow":1,"flex-shrink":2,"font-weight":3,"line-height":4,opacity:5,"z-index":6}
B.fE=new A.br(B.e0,7,t.R)
B.dW={svg:0,path:1,line:2,polyline:3,polygon:4,circle:5,rect:6,ellipse:7,title:8,g:9}
B.fF=new A.br(B.dW,10,t.R)
B.fG=new A.a5(1,0,0,B.l)
B.fL=new A.X("100vh")
B.t=new A.dL(0,"neutral")
B.h1=new A.dL(1,"primary")
B.T=new A.ft("ease")
B.fN=A.aw("mz")
B.fO=A.aw("mA")
B.fP=A.aw("kd")
B.fQ=A.aw("ke")
B.fR=A.aw("kf")
B.fS=A.aw("kg")
B.fT=A.aw("kh")
B.fU=A.aw("o")
B.fV=A.aw("kC")
B.fW=A.aw("kD")
B.fX=A.aw("kE")
B.fY=A.aw("kF")})();(function staticFields(){$.fR=null
$.an=A.n([],t.f)
$.iH=null
$.iq=null
$.ip=null
$.jr=null
$.jm=null
$.jv=null
$.hm=null
$.hs=null
$.ic=null
$.fV=A.n([],A.af("B<y<o>?>"))
$.bD=null
$.cF=null
$.cG=null
$.i5=!1
$.N=B.o
$.ji=A.eN(t.N)
$.jh=A.eN(t.N)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"mC","jD",()=>A.hn("_$dart_dartClosure"))
s($,"mB","ij",()=>A.hn("_$dart_dartClosure_dartJSInterop"))
s($,"mW","jP",()=>A.n([new J.d9()],A.af("B<cd>")))
s($,"mH","jE",()=>A.aI(A.fv({
toString:function(){return"$receiver$"}})))
s($,"mI","jF",()=>A.aI(A.fv({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"mJ","jG",()=>A.aI(A.fv(null)))
s($,"mK","jH",()=>A.aI(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"mN","jK",()=>A.aI(A.fv(void 0)))
s($,"mO","jL",()=>A.aI(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"mM","jJ",()=>A.aI(A.iQ(null)))
s($,"mL","jI",()=>A.aI(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"mQ","jN",()=>A.aI(A.iQ(void 0)))
s($,"mP","jM",()=>A.aI(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"mR","ik",()=>A.kG())
s($,"mV","hF",()=>A.jt(B.fU))
s($,"mT","hE",()=>new A.cV(new WeakMap(),A.af("cV<Q<c,aN>>")))
s($,"n_","jT",()=>{var r=null
return A.a(r,B.d,r,r,r,r,r,A.Z(B.l),r,r,r,r,r,r,r,r,r,r,B.be,r,r,r,B.k,r,r,r,r,r,r,r,r,r,r,r,600,8,r,r,r,r,r,r,B.r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"none",r,r,r,r,r,r,8,r,r,r,r,r,r,r,r,B.X,r,r,r,r,A.kA(A.n([A.hU("color",120,B.T),A.hU("background",120,B.T),A.hU("border-color",120,B.T)],A.af("B<av>"))),r,r,r,r,r,r,r)})
s($,"n1","hG",()=>new A.ey(new A.dB(B.B,A.eN(A.af("~(aj)")),A.af("dB<aj>"))))
s($,"n0","jU",()=>{var r,q=null,p=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.aB,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),o=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.aK,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),n=A.dJ("bg",q),m=t.f,l=A.a(q,q,q,q,q,A.ec(A.n([A.eB(B.ab,B.cZ),A.eB(B.aa,B.cX),A.hH("#f8fafc")],m)),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
m=A.a(q,q,q,q,q,A.ec(A.n([A.eB(B.ab,B.de),A.eB(B.aa,B.dn),A.hH("#05070d")],m)),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
l=A.a(q,q,q,q,q,n,q,q,q,q,q,q,q,q,q,q,q,A.dJ("text",q),q,q,m,q,q,q,q,q,q,q,q,q,q,q,A.kB("font.sans",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,l,q,B.n,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
m=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hH("inherit"),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.X,q,q,q,q,q,q,q,q,q,q,q,q)
n=t.r
r=A.af("B<al>")
return A.iK(p,l,o,A.n([A.dF("flint-docs-rise",A.n([A.hO(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dH(22),q,q,q,q,q,q,q,q)),A.hP(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dH(0),q,q,q,q,q,q,q,q))],n)),A.dF("flint-docs-float",A.n([A.c0(0,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hT(A.n([A.dH(0),A.dG(0)],r)),q,q,q,q,q,q,q,q)),A.c0(50,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hT(A.n([A.dH(-16),A.dG("3deg")],r)),q,q,q,q,q,q,q,q)),A.c0(100,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hT(A.n([A.dH(0),A.dG(0)],r)),q,q,q,q,q,q,q,q))],n)),A.dF("flint-docs-orbit",A.n([A.hO(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dG(0),q,q,q,q,q,q,q,q)),A.hP(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dG("360deg"),q,q,q,q,q,q,q,q))],n)),A.dF("flint-docs-scan",A.n([A.hO(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.iO(A.iM(-120)),q,q,q,q,q,q,q,q)),A.hP(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.iO(A.iM(120)),q,q,q,q,q,q,q,q))],n)),A.dF("flint-docs-pulse",A.n([A.c0(0,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.42,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.c0(50,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.86,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.c0(100,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.42,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],n))],t.O),m,"flint-docs-root",q,B.c5)})
s($,"mZ","jS",()=>{var r=null,q=A.hI(16,0)
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.i,r,r,r,r,r,r,r,r,r,r,r,r,8,r,r,r,r,r,r,r,r,r,r,r,r,r,A.ka(0,r,16),r,r,1152,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mY","jR",()=>{var r=null,q=A.hI(16,12),p=A.ac(A.eh(52,211,153,0.4),"solid",1)
return A.a(r,r,r,r,r,A.eh(52,211,153,0.1),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mU","jO",()=>{var r=null,q=A.hI(16,12),p=A.ac(A.eh(248,113,113,0.4),"solid",1)
return A.a(r,r,r,r,r,A.eh(248,113,113,0.1),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mS","il",()=>{var r=null
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.dJ("text",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,14,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.k9(0),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mX","jQ",()=>{var r=null
return A.a(r,r,r,r,r,A.dJ("bg",r),r,r,r,r,r,r,r,r,r,r,r,A.dJ("text",r),r,r,r,r,B.e,r,r,r,B.H,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.fL,0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.J,r,r,r,r)})})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bt,SharedArrayBuffer:A.bt,ArrayBufferView:A.c6,DataView:A.di,Float32Array:A.dj,Float64Array:A.dk,Int16Array:A.dl,Int32Array:A.dm,Int8Array:A.dn,Uint16Array:A.dp,Uint32Array:A.dq,Uint8ClampedArray:A.c7,CanvasPixelArray:A.c7,Uint8Array:A.dr})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.bu.$nativeSuperclassTag="ArrayBufferView"
A.cu.$nativeSuperclassTag="ArrayBufferView"
A.cv.$nativeSuperclassTag="ArrayBufferView"
A.c4.$nativeSuperclassTag="ArrayBufferView"
A.cw.$nativeSuperclassTag="ArrayBufferView"
A.cx.$nativeSuperclassTag="ArrayBufferView"
A.c5.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$2$1=function(a){return this(a)}
Function.prototype.$2$0=function(){return this()}
Function.prototype.$1$0=function(){return this()}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.mo
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()
//# sourceMappingURL=showcase_detail.f896677ff2c6.dart.js.map
