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
if(a[b]!==s){A.ms(b)}a[b]=r}var q=a[b]
a[c]=function(){return q}
return q}}function makeConstList(a,b){if(b!=null)A.r(a,b)
a.$flags=7
return a}function convertToFastObject(a){function t(){}t.prototype=a
new t()
return a}function convertAllToFastObject(a){for(var s=0;s<a.length;++s){convertToFastObject(a[s])}}var y=0
function instanceTearOffGetter(a,b){var s=null
return a?function(c){if(s===null)s=A.ib(b)
return new s(c,this)}:function(){if(s===null)s=A.ib(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.ib(a).prototype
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
ih(a,b,c,d){return{i:a,p:b,e:c,x:d}},
id(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.ie==null){A.mf()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.p(A.hX("Return interceptor for "+A.A(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.fR
if(o==null)o=$.fR=A.hn(n)
p=q[o]}if(p!=null)return p
p=A.ml(a)
if(p!=null)return p
if(typeof a=="function")return B.f2
s=Object.getPrototypeOf(a)
if(s==null)return B.aX
if(s===Object.prototype)return B.aX
if(typeof q=="function"){o=$.fR
if(o==null)o=$.fR=A.hn(n)
Object.defineProperty(q,o,{value:B.ab,enumerable:false,writable:true,configurable:true})
return B.ab}return B.ab},
ki(a,b){if(a<0||a>4294967295)throw A.p(A.ce(a,0,4294967295,"length",null))
return J.kk(new Array(a),b)},
kj(a,b){if(a<0)throw A.p(A.cL("Length must be a non-negative integer: "+a,null))
return A.r(new Array(a),b.h("F<0>"))},
kk(a,b){var s=A.r(a,b.h("F<0>"))
s.$flags=1
return s},
iz(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
kl(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.iz(r))break;++b}return b},
km(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.H(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.iz(q))break}return b},
ao(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bV.prototype
return J.dc.prototype}if(typeof a=="string")return J.b9.prototype
if(a==null)return J.bW.prototype
if(typeof a=="boolean")return J.db.prototype
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aU.prototype
if(typeof a=="symbol")return J.c0.prototype
if(typeof a=="bigint")return J.bZ.prototype
return a}if(a instanceof A.v)return a
return J.id(a)},
hl(a){if(typeof a=="string")return J.b9.prototype
if(a==null)return a
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aU.prototype
if(typeof a=="symbol")return J.c0.prototype
if(typeof a=="bigint")return J.bZ.prototype
return a}if(a instanceof A.v)return a
return J.id(a)},
hm(a){if(a==null)return a
if(Array.isArray(a))return J.F.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aU.prototype
if(typeof a=="symbol")return J.c0.prototype
if(typeof a=="bigint")return J.bZ.prototype
return a}if(a instanceof A.v)return a
return J.id(a)},
mb(a){if(typeof a=="string")return J.b9.prototype
if(a==null)return a
if(!(a instanceof A.v))return J.bd.prototype
return a},
mc(a){if(a==null)return a
if(!(a instanceof A.v))return J.bd.prototype
return a},
a1(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.ao(a).E(a,b)},
jV(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.mi(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.hl(a).k(a,b)},
jW(a,b){return J.mb(a).bZ(a,b)},
jX(a,b){return J.hm(a).P(a,b)},
aE(a){return J.ao(a).gD(a)},
bL(a){return J.hm(a).gu(a)},
e6(a){return J.hl(a).gp(a)},
jY(a){return J.ao(a).gH(a)},
jZ(a,b,c){return J.hm(a).Z(a,b,c)},
k_(a,b){return J.mc(a).a_(a,b)},
E(a){return J.ao(a).i(a)},
d9:function d9(){},
db:function db(){},
bW:function bW(){},
c_:function c_(){},
aV:function aV(){},
dv:function dv(){},
bd:function bd(){},
aU:function aU(){},
bZ:function bZ(){},
c0:function c0(){},
F:function F(a){this.$ti=a},
da:function da(){},
eE:function eE(a){this.$ti=a},
b3:function b3(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bX:function bX(){},
bV:function bV(){},
dc:function dc(){},
b9:function b9(){}},A={hN:function hN(){},
kn(a){return new A.df("Field '"+a+"' has been assigned during initialization.")},
b_(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
hW(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
ia(a,b,c){return a},
ig(a){var s,r
for(s=$.aw.length,r=0;r<s;++r)if(a===$.aw[r])return!0
return!1},
eO(a,b,c,d){if(t.r.b(a))return new A.b5(a,b,c.h("@<0>").v(d).h("b5<1,2>"))
return new A.a7(a,b,c.h("@<0>").v(d).h("a7<1,2>"))},
kg(){return new A.bc("No element")},
df:function df(a){this.a=a},
bP:function bP(a){this.a=a},
fd:function fd(){},
u:function u(){},
af:function af(){},
aK:function aK(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
a7:function a7(a,b,c){this.a=a
this.b=b
this.$ti=c},
b5:function b5(a,b,c){this.a=a
this.b=b
this.$ti=c},
c7:function c7(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
P:function P(a,b,c){this.a=a
this.b=b
this.$ti=c},
ah:function ah(a,b,c){this.a=a
this.b=b
this.$ti=c},
cm:function cm(a,b,c){this.a=a
this.b=b
this.$ti=c},
ak:function ak(){},
ck:function ck(){},
bC:function bC(){},
iv(){throw A.p(A.dO("Cannot modify unmodifiable Map"))},
jC(a){var s=A.jB(a)
if(s!=null)return s
return"minified:"+a},
mi(a,b){var s
if(b!=null){s=b.x
if(s!=null)return s}return t.aU.b(a)},
A(a){var s
if(typeof a=="string")return a
if(typeof a=="number"){if(a!==0)return""+a}else if(!0===a)return"true"
else if(!1===a)return"false"
else if(a==null)return"null"
s=J.E(a)
return s},
dw(a){var s,r=$.iH
if(r==null)r=$.iH=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
dx(a){var s,r,q,p
if(a instanceof A.v)return A.av(A.bn(a),null)
s=J.ao(a)
if(s===B.f1||s===B.f3||t.ak.b(a)){r=B.ac(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.av(A.bn(a),null)},
iI(a){var s,r,q
if(a==null||typeof a=="number"||A.i5(a))return J.E(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aQ)return a.i(0)
if(a instanceof A.aO)return a.bW(!0)
s=$.jP()
for(r=0;r<1;++r){q=s[r].dO(a)
if(q!=null)return q}return"Instance of '"+A.dx(a)+"'"},
ac(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.A.bT(s,10)|55296)>>>0,s&1023|56320)}throw A.p(A.ce(a,0,1114111,null,null))},
kq(a){var s=a.$thrownJsError
if(s==null)return null
return A.bm(s)},
iJ(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a9(a,s)
a.$thrownJsError=s
s.stack=b.i(0)}},
H(a,b){if(a==null)J.e6(a)
throw A.p(A.hj(a,b))},
hj(a,b){var s,r="index"
if(!A.jc(b))return new A.aG(!0,b,r,null)
s=A.M(J.e6(a))
if(b<0||b>=s)return A.iy(b,s,a,r)
return A.kr(b,r)},
p(a){return A.a9(a,new Error())},
a9(a,b){var s
if(a==null)a=new A.aM()
b.dartException=a
s=A.mu
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
mu(){return J.E(this.dartException)},
bq(a,b){throw A.a9(a,b==null?new Error():b)},
e5(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.bq(A.lc(a,b,c),s)},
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
return new A.cl("'"+s+"': Cannot "+o+" "+l+k+n)},
hE(a){throw A.p(A.am(a))},
aN(a){var s,r,q,p,o,n
a=A.jw(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.r([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.fu(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
fv(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
iP(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
hO(a,b){var s=b==null,r=s?null:b.method
return new A.dd(a,r,s?null:b.receiver)},
aP(a){var s
if(a==null)return new A.f8(a)
if(a instanceof A.bS){s=a.a
return A.b2(a,s==null?A.ai(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.b2(a,a.dartException)
return A.lX(a)},
b2(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
lX(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.A.bT(r,16)&8191)===10)switch(q){case 438:return A.b2(a,A.hO(A.A(s)+" (Error "+q+")",null))
case 445:case 5007:A.A(s)
return A.b2(a,new A.cc())}}if(a instanceof TypeError){p=$.jE()
o=$.jF()
n=$.jG()
m=$.jH()
l=$.jK()
k=$.jL()
j=$.jJ()
$.jI()
i=$.jN()
h=$.jM()
g=p.R(s)
if(g!=null)return A.b2(a,A.hO(A.y(s),g))
else{g=o.R(s)
if(g!=null){g.method="call"
return A.b2(a,A.hO(A.y(s),g))}else if(n.R(s)!=null||m.R(s)!=null||l.R(s)!=null||k.R(s)!=null||j.R(s)!=null||m.R(s)!=null||i.R(s)!=null||h.R(s)!=null){A.y(s)
return A.b2(a,new A.cc())}}return A.b2(a,new A.dN(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.cj()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.b2(a,new A.aG(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.cj()
return a},
bm(a){var s
if(a instanceof A.bS)return a.b
if(a==null)return new A.cz(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.cz(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
jt(a){if(a==null)return J.aE(a)
if(typeof a=="object")return A.dw(a)
return J.aE(a)},
m9(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.j(0,a[s],a[r])}return b},
ma(a,b){var s,r=a.length
for(s=0;s<r;++s)b.B(0,a[s])
return b},
lq(a,b,c,d,e,f){t.Z.a(a)
switch(A.M(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.p(new A.fG("Unsupported number of arguments for wrapped closure"))},
he(a,b){var s=a.$identity
if(!!s)return s
s=A.m4(a,b)
a.$identity=s
return s},
m4(a,b){var s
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
k6(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.dC().constructor.prototype):Object.create(new A.br(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.it(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.k2(a1,h,g)
s[a]=p
for(o=p,n=1;n<d.length;++n){m=d[n]
if(typeof m=="string"){l=i[m]
k=m
m=l}else k=""
j=c[n]
if(j!=null){if(q)m=A.it(k,m,g,f)
s[j]=m}if(n===e)o=m}s.$C=o
s.$R=a2.rC
s.$D=a2.dV
return r},
k2(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.p("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.k0)}throw A.p("Error in functionType of tearoff")},
k3(a,b,c,d){var s=A.is
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
it(a,b,c,d){if(c)return A.k5(a,b,d)
return A.k3(b.length,d,a,b)},
k4(a,b,c,d){var s=A.is,r=A.k1
switch(b?-1:a){case 0:throw A.p(new A.dA("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
k5(a,b,c){var s,r
if($.iq==null)$.iq=A.ip("interceptor")
if($.ir==null)$.ir=A.ip("receiver")
s=b.length
r=A.k4(s,c,a,b)
return r},
ib(a){return A.k6(a)},
k0(a,b){return A.cE(v.typeUniverse,A.bn(a.a),b)},
is(a){return a.a},
k1(a){return a.b},
ip(a){var s,r,q,p=new A.br("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.p(A.cL("Field name "+a+" not found.",null))},
hn(a){return v.getIsolateTag(a)},
ml(a){var s,r,q,p,o,n=A.y($.jr.$1(a)),m=$.hk[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hs[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.az($.jl.$2(a,n))
if(q!=null){m=$.hk[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hs[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.hw(s)
$.hk[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.hs[n]=s
return s}if(p==="-"){o=A.hw(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.ju(a,s)
if(p==="*")throw A.p(A.hX(n))
if(v.leafTags[n]===true){o=A.hw(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.ju(a,s)},
ju(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.ih(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
hw(a){return J.ih(a,!1,null,!!a.$ias)},
mn(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.hw(s)
else return J.ih(s,c,null,null)},
mf(){if(!0===$.ie)return
$.ie=!0
A.mg()},
mg(){var s,r,q,p,o,n,m,l
$.hk=Object.create(null)
$.hs=Object.create(null)
A.me()
s=v.interceptorsByTag
r=Object.getOwnPropertyNames(s)
if(typeof window!="undefined"){window
q=function(){}
for(p=0;p<r.length;++p){o=r[p]
n=$.jv.$1(o)
if(n!=null){m=A.mn(o,s[o],n)
if(m!=null){Object.defineProperty(n,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
q.prototype=n}}}}for(p=0;p<r.length;++p){o=r[p]
if(/^[A-Za-z_]/.test(o)){l=s[o]
s["!"+o]=l
s["~"+o]=l
s["-"+o]=l
s["+"+o]=l
s["*"+o]=l}}},
me(){var s,r,q,p,o,n,m=B.bd()
m=A.bI(B.be,A.bI(B.bf,A.bI(B.ad,A.bI(B.ad,A.bI(B.bg,A.bI(B.bh,A.bI(B.bi(B.ac),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.jr=new A.hp(p)
$.jl=new A.hq(o)
$.jv=new A.hr(n)},
bI(a,b){return a(b)||b},
m7(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
iA(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.p(A.ix("Illegal RegExp pattern ("+String(o)+")",a))},
jq(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
jw(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
cI(a,b,c){var s
if(typeof b=="string")return A.mq(a,b,c)
if(b instanceof A.bY){s=b.gbI()
s.lastIndex=0
return a.replace(s,A.jq(c))}return A.mp(a,b,c)},
mp(a,b,c){var s,r,q,p
for(s=J.jW(b,a),s=s.gu(s),r=0,q="";s.m();){p=s.gt()
q=q+a.substring(r,p.gbp())+c
r=p.gb9()}s=q+a.substring(r)
return s.charCodeAt(0)==0?s:s},
mq(a,b,c){var s,r,q
if(b===""){if(a==="")return c
s=a.length
for(r=c,q=0;q<s;++q)r=r+a[q]+c
return r.charCodeAt(0)==0?r:r}if(a.indexOf(b,0)<0)return a
if(a.length<500||c.indexOf("$",0)>=0)return a.split(b).join(c)
return a.replace(new RegExp(A.jw(b),"g"),A.jq(c))},
n:function n(a,b){this.a=a
this.b=b},
G:function G(a,b,c){this.a=a
this.b=b
this.c=c},
bQ:function bQ(){},
ei:function ei(a,b,c){this.a=a
this.b=b
this.c=c},
o:function o(a,b,c){this.a=a
this.b=b
this.$ti=c},
cr:function cr(a,b){this.a=a
this.$ti=b},
bg:function bg(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bR:function bR(){},
bu:function bu(a,b,c){this.a=a
this.b=b
this.$ti=c},
cg:function cg(){},
fu:function fu(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cc:function cc(){},
dd:function dd(a,b,c){this.a=a
this.b=b
this.c=c},
dN:function dN(a){this.a=a},
f8:function f8(a){this.a=a},
bS:function bS(a,b){this.a=a
this.b=b},
cz:function cz(a){this.a=a
this.b=null},
aQ:function aQ(){},
cP:function cP(){},
cQ:function cQ(){},
dI:function dI(){},
dC:function dC(){},
br:function br(a,b){this.a=a
this.b=b},
dA:function dA(a){this.a=a},
aI:function aI(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eF:function eF(a){this.a=a},
eJ:function eJ(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
ba:function ba(a,b){this.a=a
this.$ti=b},
c5:function c5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
eK:function eK(a,b){this.a=a
this.$ti=b},
bb:function bb(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
L:function L(a,b){this.a=a
this.$ti=b},
c4:function c4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
hp:function hp(a){this.a=a},
hq:function hq(a){this.a=a},
hr:function hr(a){this.a=a},
aO:function aO(){},
bD:function bD(){},
bE:function bE(){},
bY:function bY(a,b){var _=this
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
bj(a,b,c){if(a>>>0!==a||a>=c)throw A.p(A.hj(b,a))},
bx:function bx(){},
ca:function ca(){},
di:function di(){},
by:function by(){},
c8:function c8(){},
c9:function c9(){},
dj:function dj(){},
dk:function dk(){},
dl:function dl(){},
dm:function dm(){},
dn:function dn(){},
dp:function dp(){},
dq:function dq(){},
cb:function cb(){},
dr:function dr(){},
cu:function cu(){},
cv:function cv(){},
cw:function cw(){},
cx:function cx(){},
hS(a,b){var s=b.c
return s==null?b.c=A.cC(a,"aA",[b.x]):s},
iL(a){var s=a.w
if(s===6||s===7)return A.iL(a.x)
return s===11||s===12},
kv(a){return a.as},
aj(a){return A.fZ(v.typeUniverse,a,!1)},
bk(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.bk(a1,s,a3,a4)
if(r===s)return a2
return A.iZ(a1,r,!0)
case 7:s=a2.x
r=A.bk(a1,s,a3,a4)
if(r===s)return a2
return A.iY(a1,r,!0)
case 8:q=a2.y
p=A.bH(a1,q,a3,a4)
if(p===q)return a2
return A.cC(a1,a2.x,p)
case 9:o=a2.x
n=A.bk(a1,o,a3,a4)
m=a2.y
l=A.bH(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.i0(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.bH(a1,j,a3,a4)
if(i===j)return a2
return A.j_(a1,k,i)
case 11:h=a2.x
g=A.bk(a1,h,a3,a4)
f=a2.y
e=A.lS(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.iX(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.bH(a1,d,a3,a4)
o=a2.x
n=A.bk(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.i1(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.p(A.cO("Attempted to substitute unexpected RTI kind "+a0))}},
bH(a,b,c,d){var s,r,q,p,o=b.length,n=A.h_(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.bk(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
lT(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.h_(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.bk(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
lS(a,b,c,d){var s,r=b.a,q=A.bH(a,r,c,d),p=b.b,o=A.bH(a,p,c,d),n=b.c,m=A.lT(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.dX()
s.a=q
s.b=o
s.c=m
return s},
r(a,b){a[v.arrayRti]=b
return a},
jp(a){var s=a.$S
if(s!=null){if(typeof s=="number")return A.md(s)
return a.$S()}return null},
mh(a,b){var s
if(A.iL(b))if(a instanceof A.aQ){s=A.jp(a)
if(s!=null)return s}return A.bn(a)},
bn(a){if(a instanceof A.v)return A.w(a)
if(Array.isArray(a))return A.a8(a)
return A.i4(J.ao(a))},
a8(a){var s=a[v.arrayRti],r=t.b
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
w(a){var s=a.$ti
return s!=null?s:A.i4(a)},
i4(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.ln(a,s)},
ln(a,b){var s=a instanceof A.aQ?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.l0(v.typeUniverse,s.name)
b.$ccache=r
return r},
md(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.fZ(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
bJ(a){return A.bl(A.w(a))},
i8(a){var s
if(a instanceof A.aO)return A.m8(a.$r,a.aU())
s=a instanceof A.aQ?A.jp(a):null
if(s!=null)return s
if(t.dm.b(a))return J.jY(a).a
if(Array.isArray(a))return A.a8(a)
return A.bn(a)},
bl(a){var s=a.r
return s==null?a.r=new A.fY(a):s},
m8(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.H(q,0)
s=A.cE(v.typeUniverse,A.i8(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.H(q,r)
s=A.j1(v.typeUniverse,s,A.i8(q[r]))}return A.cE(v.typeUniverse,s,a)},
aD(a){return A.bl(A.fZ(v.typeUniverse,a,!1))},
lm(a){var s=this
s.b=A.lP(s)
return s.b(a)},
lP(a){var s,r,q,p,o
if(a===t.K)return A.lw
if(A.bo(a))return A.lA
s=a.w
if(s===6)return A.lh
if(s===1)return A.je
if(s===7)return A.lr
r=A.lO(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.bo)){a.f="$i"+q
if(q==="B")return A.lu
if(a===t.m)return A.lt
return A.lz}}else if(s===10){p=A.m7(a.x,a.y)
o=p==null?A.je:p
return o==null?A.ai(o):o}return A.lf},
lO(a){if(a.w===8){if(a===t.S)return A.jc
if(a===t.i||a===t.o)return A.lv
if(a===t.N)return A.ly
if(a===t.y)return A.i5}return null},
ll(a){var s=this,r=A.le
if(A.bo(s))r=A.l8
else if(s===t.K)r=A.ai
else if(A.bK(s)){r=A.lg
if(s===t.h6)r=A.i2
else if(s===t.dk)r=A.az
else if(s===t.u)r=A.l3
else if(s===t.cg)r=A.j4
else if(s===t.cD)r=A.l5
else if(s===t.an)r=A.V}else if(s===t.S)r=A.M
else if(s===t.N)r=A.y
else if(s===t.y)r=A.e4
else if(s===t.o)r=A.l6
else if(s===t.i)r=A.l4
else if(s===t.m)r=A.e
s.a=r
return s.a(a)},
lf(a){var s=this
if(a==null)return A.bK(s)
return A.mj(v.typeUniverse,A.mh(a,s),s)},
lh(a){if(a==null)return!0
return this.x.b(a)},
lz(a){var s,r=this
if(a==null)return A.bK(r)
s=r.f
if(a instanceof A.v)return!!a[s]
return!!J.ao(a)[s]},
lu(a){var s,r=this
if(a==null)return A.bK(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.v)return!!a[s]
return!!J.ao(a)[s]},
lt(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.v)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
jd(a){if(typeof a=="object"){if(a instanceof A.v)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
le(a){var s=this
if(a==null){if(A.bK(s))return a}else if(s.b(a))return a
throw A.a9(A.j8(a,s),new Error())},
lg(a){var s=this
if(a==null||s.b(a))return a
throw A.a9(A.j8(a,s),new Error())},
j8(a,b){return new A.cA("TypeError: "+A.iS(a,A.av(b,null)))},
iS(a,b){return A.cW(a)+": type '"+A.av(A.i8(a),null)+"' is not a subtype of type '"+b+"'"},
ay(a,b){return new A.cA("TypeError: "+A.iS(a,b))},
lr(a){var s=this
return s.x.b(a)||A.hS(v.typeUniverse,s).b(a)},
lw(a){return a!=null},
ai(a){if(a!=null)return a
throw A.a9(A.ay(a,"Object"),new Error())},
lA(a){return!0},
l8(a){return a},
je(a){return!1},
i5(a){return!0===a||!1===a},
e4(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a9(A.ay(a,"bool"),new Error())},
l3(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a9(A.ay(a,"bool?"),new Error())},
l4(a){if(typeof a=="number")return a
throw A.a9(A.ay(a,"double"),new Error())},
l5(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a9(A.ay(a,"double?"),new Error())},
jc(a){return typeof a=="number"&&Math.floor(a)===a},
M(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a9(A.ay(a,"int"),new Error())},
i2(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a9(A.ay(a,"int?"),new Error())},
lv(a){return typeof a=="number"},
l6(a){if(typeof a=="number")return a
throw A.a9(A.ay(a,"num"),new Error())},
j4(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a9(A.ay(a,"num?"),new Error())},
ly(a){return typeof a=="string"},
y(a){if(typeof a=="string")return a
throw A.a9(A.ay(a,"String"),new Error())},
az(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a9(A.ay(a,"String?"),new Error())},
e(a){if(A.jd(a))return a
throw A.a9(A.ay(a,"JSObject"),new Error())},
V(a){if(a==null)return a
if(A.jd(a))return a
throw A.a9(A.ay(a,"JSObject?"),new Error())},
ji(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.av(a[q],b)
return s},
lF(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.ji(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.av(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
j9(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.r([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.b.B(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.H(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.av(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.av(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.av(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.av(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.av(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
av(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.av(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.av(a.x,b)+">"
if(l===8){p=A.lW(a.x)
o=a.y
return o.length>0?p+("<"+A.ji(o,b)+">"):p}if(l===10)return A.lF(a,b)
if(l===11)return A.j9(a,b,null)
if(l===12)return A.j9(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.H(b,n)
return b[n]}return"?"},
lW(a){var s=A.jB(a)
if(s!=null)return s
return"minified:"+a},
l1(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
l0(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.fZ(a,b,!1)
else if(typeof m=="number"){s=m
r=A.cD(a,5,"#")
q=A.h_(s)
for(p=0;p<s;++p)q[p]=r
o=A.cC(a,b,q)
n[b]=o
return o}else return m},
l_(a,b){return A.j2(a.tR,b)},
kZ(a,b){return A.j2(a.eT,b)},
fZ(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.j0(a,null,b,!1)
r.set(b,s)
return s},
cE(a,b,c){var s,r,q=b.z
if(q==null)q=b.z=new Map()
s=q.get(c)
if(s!=null)return s
r=A.j0(a,b,c,!0)
q.set(c,r)
return r},
j1(a,b,c){var s,r,q,p=b.Q
if(p==null)p=b.Q=new Map()
s=c.as
r=p.get(s)
if(r!=null)return r
q=A.i0(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
j0(a,b,c,d){return A.kR(A.kL(a,b,c,d))},
b1(a,b){b.a=A.ll
b.b=A.lm
return b},
cD(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.aB(null,null)
s.w=b
s.as=c
r=A.b1(a,s)
a.eC.set(c,r)
return r},
iZ(a,b,c){var s,r=b.as+"?",q=a.eC.get(r)
if(q!=null)return q
s=A.kX(a,b,r,c)
a.eC.set(r,s)
return s},
kX(a,b,c,d){var s,r,q
if(d){s=b.w
r=!0
if(!A.bo(b))if(!(b===t.a||b===t.T))if(s!==6)r=s===7&&A.bK(b.x)
if(r)return b
else if(s===1)return t.a}q=new A.aB(null,null)
q.w=6
q.x=b
q.as=c
return A.b1(a,q)},
iY(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.kV(a,b,r,c)
a.eC.set(r,s)
return s},
kV(a,b,c,d){var s,r
if(d){s=b.w
if(A.bo(b)||b===t.K)return b
else if(s===1)return A.cC(a,"aA",[b])
else if(b===t.a||b===t.T)return t.eH}r=new A.aB(null,null)
r.w=7
r.x=b
r.as=c
return A.b1(a,r)},
kY(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.aB(null,null)
s.w=13
s.x=b
s.as=q
r=A.b1(a,s)
a.eC.set(q,r)
return r},
cB(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
kU(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
cC(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.cB(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.aB(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.b1(a,r)
a.eC.set(p,q)
return q},
i0(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.cB(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.aB(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.b1(a,o)
a.eC.set(q,n)
return n},
j_(a,b,c){var s,r,q="+"+(b+"("+A.cB(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.aB(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.b1(a,s)
a.eC.set(q,r)
return r},
iX(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.cB(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.cB(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.kU(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aB(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.b1(a,p)
a.eC.set(r,o)
return o},
i1(a,b,c,d){var s,r=b.as+("<"+A.cB(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.kW(a,b,c,r,d)
a.eC.set(r,s)
return s},
kW(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.h_(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.bk(a,b,r,0)
m=A.bH(a,c,r,0)
return A.i1(a,n,m,c!==m)}}l=new A.aB(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.b1(a,l)},
kL(a,b,c,d){return{u:a,e:b,r:c,s:[],p:0,n:d}},
kR(a){var s,r,q,p,o,n,m,l=a.r,k=a.s
for(s=l.length,r=0;r<s;){q=l.charCodeAt(r)
if(q>=48&&q<=57)r=A.kN(r+1,q,l,k)
else if((((q|32)>>>0)-97&65535)<26||q===95||q===36||q===124)r=A.iU(a,r,l,k,!1)
else if(q===46)r=A.iU(a,r,l,k,!0)
else{++r
switch(q){case 44:break
case 58:k.push(!1)
break
case 33:k.push(!0)
break
case 59:k.push(A.bi(a.u,a.e,k.pop()))
break
case 94:k.push(A.kY(a.u,k.pop()))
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
case 62:A.kP(a,k)
break
case 38:A.kO(a,k)
break
case 63:p=a.u
k.push(A.iZ(p,A.bi(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.iY(p,A.bi(p,a.e,k.pop()),a.n))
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
A.iV(a.u,a.e,o)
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
return A.bi(a.u,a.e,m)},
kN(a,b,c,d){var s,r,q=b-48
for(s=c.length;a<s;++a){r=c.charCodeAt(a)
if(!(r>=48&&r<=57))break
q=q*10+(r-48)}d.push(q)
return a},
iU(a,b,c,d,e){var s,r,q,p,o,n,m=b+1
for(s=c.length;m<s;++m){r=c.charCodeAt(m)
if(r===46){if(e)break
e=!0}else{if(!((((r|32)>>>0)-97&65535)<26||r===95||r===36||r===124))q=r>=48&&r<=57
else q=!0
if(!q)break}}p=c.substring(b,m)
if(e){s=a.u
o=a.e
if(o.w===9)o=o.x
n=A.l1(s,o.x)[p]
if(n==null)A.bq('No "'+p+'" in "'+A.kv(o)+'"')
d.push(A.cE(s,o,n))}else d.push(p)
return m},
kP(a,b){var s,r=a.u,q=A.iT(a,b),p=b.pop()
if(typeof p=="string")b.push(A.cC(r,p,q))
else{s=A.bi(r,a.e,p)
switch(s.w){case 11:b.push(A.i1(r,s,q,a.n))
break
default:b.push(A.i0(r,s,q))
break}}},
kM(a,b){var s,r,q,p=a.u,o=b.pop(),n=null,m=null
if(typeof o=="number")switch(o){case-1:n=b.pop()
break
case-2:m=b.pop()
break
default:b.push(o)
break}else b.push(o)
s=A.iT(a,b)
o=b.pop()
switch(o){case-3:o=b.pop()
if(n==null)n=p.sEA
if(m==null)m=p.sEA
r=A.bi(p,a.e,o)
q=new A.dX()
q.a=s
q.b=n
q.c=m
b.push(A.iX(p,r,q))
return
case-4:b.push(A.j_(p,b.pop(),s))
return
default:throw A.p(A.cO("Unexpected state under `()`: "+A.A(o)))}},
kO(a,b){var s=b.pop()
if(0===s){b.push(A.cD(a.u,1,"0&"))
return}if(1===s){b.push(A.cD(a.u,4,"1&"))
return}throw A.p(A.cO("Unexpected extended operation "+A.A(s)))},
iT(a,b){var s=b.splice(a.p)
A.iV(a.u,a.e,s)
a.p=b.pop()
return s},
bi(a,b,c){if(typeof c=="string")return A.cC(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.kQ(a,b,c)}else return c},
iV(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.bi(a,b,c[s])},
kS(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.bi(a,b,c[s])},
kQ(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.p(A.cO("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.p(A.cO("Bad index "+c+" for "+b.i(0)))},
mj(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.a4(a,b,null,c,null)
r.set(c,s)}return s},
a4(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.bo(d))return!0
s=b.w
if(s===4)return!0
if(A.bo(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.a4(a,c[b.x],c,d,e))return!0
q=d.w
p=t.a
if(b===p||b===t.T){if(q===7)return A.a4(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.a4(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.a4(a,b.x,c,d,e))return!1
return A.a4(a,A.hS(a,b),c,d,e)}if(s===6)return A.a4(a,p,c,d,e)&&A.a4(a,b.x,c,d,e)
if(q===7){if(A.a4(a,b,c,d.x,e))return!0
return A.a4(a,b,c,A.hS(a,d),e)}if(q===6)return A.a4(a,b,c,p,e)||A.a4(a,b,c,d.x,e)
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
if(!A.a4(a,j,c,i,e)||!A.a4(a,i,e,j,c))return!1}return A.jb(a,b.x,c,d.x,e)}if(q===11){if(b===t.g)return!0
if(p)return!1
return A.jb(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.ls(a,b,c,d,e)}if(o&&q===10)return A.lx(a,b,c,d,e)
return!1},
jb(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.a4(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.a4(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.a4(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.a4(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.a4(a3,e[a+2],a7,g,a5))return!1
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
for(o=0;o<q;++o)p[o]=A.cE(a,b,r[o])
return A.j3(a,p,null,c,d.y,e)}return A.j3(a,b.y,null,c,d.y,e)},
j3(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.a4(a,b[s],d,e[s],f))return!1
return!0},
lx(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.a4(a,r[s],c,q[s],e))return!1
return!0},
bK(a){var s=a.w,r=!0
if(!(a===t.a||a===t.T))if(!A.bo(a))if(s!==6)r=s===7&&A.bK(a.x)
return r},
bo(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
j2(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
h_(a){return a>0?new Array(a):v.typeUniverse.sEA},
aB:function aB(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dX:function dX(){this.c=this.b=this.a=null},
fY:function fY(a){this.a=a},
dW:function dW(){},
cA:function cA(a){this.a=a},
kF(){var s,r,q
if(self.scheduleImmediate!=null)return A.m_()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.he(new A.fA(s),1)).observe(r,{childList:true})
return new A.fz(s,r,q)}else if(self.setImmediate!=null)return A.m0()
return A.m1()},
kG(a){self.scheduleImmediate(A.he(new A.fB(t.M.a(a)),0))},
kH(a){self.setImmediate(A.he(new A.fC(t.M.a(a)),0))},
kI(a){t.M.a(a)
A.kT(0,a)},
kT(a,b){var s=new A.fW()
s.cp(a,b)
return s},
jf(a){return new A.dT(new A.Y($.Q,a.h("Y<0>")),a.h("dT<0>"))},
j7(a,b){a.$2(0,null)
b.b=!0
return b.a},
i3(a,b){A.l9(a,b)},
j6(a,b){b.b4(a)},
j5(a,b){b.b6(A.aP(a),A.bm(a))},
l9(a,b){var s,r,q=new A.h1(b),p=new A.h2(b)
if(a instanceof A.Y)a.bV(q,p,t.z)
else{s=t.z
if(a instanceof A.Y)a.ce(q,p,s)
else{r=new A.Y($.Q,t._)
r.a=8
r.c=a
r.bV(q,p,s)}}},
jk(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.Q
return r.bN(r,t.as.a(new A.hd(s)),t.H,t.S,t.z)},
iW(a,b,c){return 0},
e7(a){var s
if(t.C.b(a)){s=a.ga8()
if(s!=null)return s}return B.U},
lo(a,b){var s=$.Q
if(s===B.y)return null
s.cK(s,a,b)
return null},
lp(a,b){if($.Q!==B.y)A.lo(a,b)
if(b==null)if(t.C.b(a)){b=a.ga8()
if(b==null){A.iJ(a,B.U)
b=B.U}}else b=B.U
else if(t.C.b(a))A.iJ(a,b)
return new A.ax(a,b)},
hZ(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.kw()
b.aM(new A.ax(new A.aG(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.bL(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.ad()
b.ap(n.a)
A.bf(b,p)
return}b.a^=2
o=b.b
o.ae(o,new A.fK(n,b))},
bf(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.n,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.aV(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.bf(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.Q
if(h!==i)$.Q=i
else h=null
d=d.c
if((d&15)===8)new A.fO(q,e,n).$0()
else if(o){if((d&1)!==0)new A.fN(q,j).$0()}else if((d&2)!==0)new A.fM(e,q).$0()
if(h!=null)$.Q=h
d=q.c
if(d instanceof A.Y){p=q.a.$ti
p=p.h("aA<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.au(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.hZ(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.au(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
lG(a,b){var s=t.Q
if(s.b(a))return b.bN(b,s.a(a),t.z,t.K,t.j)
s=t.v
if(s.b(a))return b.b0(b,s.a(a),t.z,t.K)
throw A.p(A.cM(a,"onError",u.c))},
lC(){var s,r
for(s=$.bG;s!=null;s=$.bG){$.cH=null
r=s.b
$.bG=r
if(r==null)$.cG=null
s.a.$0()}},
lR(){$.i6=!0
try{A.lC()}finally{$.cH=null
$.i6=!1
if($.bG!=null)$.im().$1(A.jm())}},
jj(a){var s=new A.dU(a),r=$.cG
if(r==null){$.bG=$.cG=s
if(!$.i6)$.im().$1(A.jm())}else $.cG=r.b=s},
lJ(a){var s,r,q,p=$.bG
if(p==null){A.jj(a)
$.cH=$.cG
return}s=new A.dU(a)
r=$.cH
if(r==null){s.b=p
$.bG=$.cH=s}else{q=r.b
s.b=q
$.cH=r.b=s
if(q==null)$.cG=s}},
hA(a){var s=$.Q
if(B.y===s){A.i7(B.y,a)
return}A.i7(s,s.bO(s,a,t.H))
return},
mD(a,b){A.ia(a,"stream",t.K)
return new A.e0(b.h("e0<0>"))},
lH(a,b){A.lJ(new A.h7(a,b))},
i7(a,b){if(B.y!==a)b=a.dg(b,t.H)
A.jj(b)},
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
hd:function hd(a){this.a=a},
ad:function ad(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bF:function bF(a,b){this.a=a
this.$ti=b},
ax:function ax(a,b){this.a=a
this.b=b},
dV:function dV(){},
cn:function cn(a,b){this.a=a
this.$ti=b},
be:function be(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
Y:function Y(a,b){var _=this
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
fi:function fi(a,b){this.a=a
this.b=b},
fj:function fj(a,b){this.a=a
this.b=b},
e0:function e0(a){this.$ti=a},
fw:function fw(){},
fx:function fx(a,b,c){this.a=a
this.b=b
this.c=c},
fy:function fy(a,b,c){this.a=a
this.b=b
this.c=c},
h7:function h7(a,b){this.a=a
this.b=b},
ko(a,b){return new A.aI(a.h("@<0>").v(b).h("aI<1,2>"))},
aJ(a,b,c){return b.h("@<0>").v(c).h("iC<1,2>").a(A.m9(a,new A.aI(b.h("@<0>").v(c).h("aI<1,2>"))))},
aa(a,b){return new A.aI(a.h("@<0>").v(b).h("aI<1,2>"))},
eL(a){return new A.bh(a.h("bh<0>"))},
kp(a,b){return b.h("iD<0>").a(A.ma(a,new A.bh(b.h("bh<0>"))))},
i_(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
aW(a,b,c){var s=A.ko(b,c)
s.G(0,a)
return s},
hR(a){var s,r
if(A.ig(a))return"{...}"
s=new A.bB("")
try{r={}
B.b.B($.aw,a)
s.a+="{"
r.a=!0
a.T(0,new A.eN(r,s))
s.a+="}"}finally{if(0>=$.aw.length)return A.H($.aw,-1)
$.aw.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
bh:function bh(a){var _=this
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
D:function D(){},
S:function S(){},
eM:function eM(a){this.a=a},
eN:function eN(a,b){this.a=a
this.b=b},
aX:function aX(){},
cy:function cy(){},
lE(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.aP(r)
q=A.ix(String(s),null)
throw A.p(q)}q=A.h3(p)
return q},
h3(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dY(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.h3(a[s])
return a},
iB(a,b,c){return new A.c1(a,b)},
lb(a){return a.dY()},
kJ(a,b){return new A.fS(a,[],A.m5())},
kK(a,b,c){var s,r=new A.bB(""),q=A.kJ(r,b)
q.aJ(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
dY:function dY(a,b){this.a=a
this.b=b
this.c=null},
dZ:function dZ(a){this.a=a},
cR:function cR(){},
cV:function cV(){},
c1:function c1(a,b){this.a=a
this.b=b},
de:function de(a,b){this.a=a
this.b=b},
eG:function eG(){},
eI:function eI(a){this.b=a},
eH:function eH(a){this.a=a},
fT:function fT(){},
fU:function fU(a,b){this.a=a
this.b=b},
fS:function fS(a,b,c){this.c=a
this.a=b
this.b=c},
hL(a){},
k9(a,b){a=A.a9(a,new Error())
if(a==null)a=A.ai(a)
a.stack=b.i(0)
throw a},
iE(a,b,c,d){var s,r=c?J.kj(a,d):J.ki(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
iF(a,b,c){var s,r=A.r([],c.h("F<0>"))
for(s=J.bL(a);s.m();)B.b.B(r,c.a(s.gt()))
if(b)return r
r.$flags=1
return r},
c6(a,b){var s,r=A.r([],b.h("F<0>"))
for(s=a.gu(a);s.m();)B.b.B(r,s.gt())
return r},
dy(a,b,c){return new A.bY(a,A.iA(a,!1,b,!1,c,""))},
iN(a,b,c){var s=J.bL(b)
if(!s.m())return a
if(c.length===0){do a+=A.A(s.gt())
while(s.m())}else{a+=A.A(s.gt())
while(s.m())a=a+c+A.A(s.gt())}return a},
kw(){return A.bm(new Error())},
cW(a){if(typeof a=="number"||A.i5(a)||a==null)return J.E(a)
if(typeof a=="string")return JSON.stringify(a)
return A.iI(a)},
ka(a,b){A.ia(a,"error",t.K)
A.ia(b,"stackTrace",t.j)
A.k9(a,b)},
cO(a){return new A.cN(a)},
cL(a,b){return new A.aG(!1,null,b,a)},
cM(a,b,c){return new A.aG(!0,a,b,c)},
kr(a,b){return new A.cd(null,null,!0,a,b,"Value not in range")},
ce(a,b,c,d,e){return new A.cd(b,c,!0,a,d,"Invalid value")},
kt(a,b,c){if(0>a||a>c)throw A.p(A.ce(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.p(A.ce(b,a,c,"end",null))
return b}return c},
ks(a,b){if(a<0)throw A.p(A.ce(a,0,null,b,null))
return a},
iy(a,b,c,d){return new A.d8(b,!0,a,d,"Index out of range")},
dO(a){return new A.cl(a)},
hX(a){return new A.dM(a)},
aZ(a){return new A.bc(a)},
am(a){return new A.cU(a)},
ix(a,b){return new A.ez(a,b)},
kh(a,b,c){var s,r
if(A.ig(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.r([],t.s)
B.b.B($.aw,a)
try{A.lB(a,s)}finally{if(0>=$.aw.length)return A.H($.aw,-1)
$.aw.pop()}r=A.iN(b,t.V.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
hM(a,b,c){var s,r
if(A.ig(a))return b+"..."+c
s=new A.bB(b)
B.b.B($.aw,a)
try{r=s
r.a=A.iN(r.a,a,", ")}finally{if(0>=$.aw.length)return A.H($.aw,-1)
$.aw.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
lB(a,b){var s,r,q,p,o,n,m,l=a.gu(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.m())return
s=A.A(l.gt())
B.b.B(b,s)
k+=s.length+2;++j}if(!l.m()){if(j<=5)return
if(0>=b.length)return A.H(b,-1)
r=b.pop()
if(0>=b.length)return A.H(b,-1)
q=b.pop()}else{p=l.gt();++j
if(!l.m()){if(j<=4){B.b.B(b,A.A(p))
return}r=A.A(p)
if(0>=b.length)return A.H(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gt();++j
for(;l.m();p=o,o=n){n=l.gt();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.H(b,-1)
k-=b.pop().length+2;--j}B.b.B(b,"...")
return}}q=A.A(p)
r=A.A(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.H(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.b.B(b,m)
B.b.B(b,q)
B.b.B(b,r)},
iG(a,b,c,d){var s
if(B.Y===c){s=B.A.gD(a)
b=J.aE(b)
return A.hW(A.b_(A.b_($.hG(),s),b))}if(B.Y===d){s=B.A.gD(a)
b=J.aE(b)
c=J.aE(c)
return A.hW(A.b_(A.b_(A.b_($.hG(),s),b),c))}s=B.A.gD(a)
b=J.aE(b)
c=J.aE(c)
d=J.aE(d)
d=A.hW(A.b_(A.b_(A.b_(A.b_($.hG(),s),b),c),d))
return d},
fD:function fD(){},
N:function N(){},
cN:function cN(a){this.a=a},
aM:function aM(){},
aG:function aG(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cd:function cd(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
d8:function d8(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
cl:function cl(a){this.a=a},
dM:function dM(a){this.a=a},
bc:function bc(a){this.a=a},
cU:function cU(a){this.a=a},
dt:function dt(){},
cj:function cj(){},
fG:function fG(a){this.a=a},
ez:function ez(a,b){this.a=a
this.b=b},
i:function i(){},
C:function C(a,b,c){this.a=a
this.b=b
this.$ti=c},
ab:function ab(){},
v:function v(){},
e3:function e3(){},
bB:function bB(a){this.a=a},
cX:function cX(a,b){this.a=a
this.$ti=b},
e8:function e8(){},
iR(a){var s,r,q,p,o,n=null,m=A.V(A.e(v.G.document).activeElement)
if(m==null||!A.e4(a.contains(m)))return n
s=A.y(m.tagName).toLowerCase()
if(s==="input"){r=A.y(m.value)
q=A.y(m.id).length===0?n:A.y(m.id)
p=A.y(m.name).length===0?n:A.y(m.name)
o=A.y(m.type).length===0?n:A.y(m.type)
return new A.dQ("input",r,q,p,o,A.iQ(a,m),A.i2(m.selectionStart),A.i2(m.selectionEnd))}if(s==="textarea"){r=A.y(m.value)
q=A.y(m.id).length===0?n:A.y(m.id)
p=A.y(m.name).length===0?n:A.y(m.name)
return new A.dQ("textarea",r,q,p,n,A.iQ(a,m),A.M(m.selectionStart),A.M(m.selectionEnd))}return n},
iQ(a,b){var s,r,q,p,o,n=A.r([],t.dC),m=n.$flags|0,l=b
for(;;){s=l!==a
if(!s)break
r=A.V(l.parentNode)
if(r==null)return null
q=A.e(r.childNodes)
o=0
for(;;){if(!(o<A.M(q.length))){p=-1
break}if(A.V(q.item(o))===l){p=o
break}++o}if(p===-1)return null
m&1&&A.e5(n,"insert",2)
n.splice(0,0,p)
l=r}if(s)return null
return n},
em:function em(a,b,c){var _=this
_.a=a
_.c=_.b=null
_.d=b
_.e=c
_.r=_.f=!1},
ew:function ew(a){this.a=a},
eq:function eq(a,b){this.a=a
this.b=b},
ev:function ev(a,b){this.a=a
this.b=b},
es:function es(a){this.a=a},
et:function et(a){this.a=a},
en:function en(a,b){this.a=a
this.b=b},
eu:function eu(a,b){this.a=a
this.b=b},
eo:function eo(){},
ep:function ep(){},
er:function er(a,b){this.a=a
this.b=b},
co:function co(a,b,c){var _=this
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
X:function X(){},
U:function U(){},
h(a,b,c,d,e){var s,r,q,p,o,n,m,l="className",k=null,j="style",i=a.k(0,l),h=i==null?k:J.E(i),g=a.k(0,j)
i=c==null
s=i?k:c.S()
if(s==null)s=B.a
A:{if(t.G.b(g)){r=g
break A}if(typeof g=="string"){r=A.aJ(["_cssText",g],t.N,t.X)
break A}r=B.a
break A}q=A.js(d,B.a,s,e,r)
r=t.N
s=t.X
p=A.aW(a,r,s)
p.a_(0,j)
if(i)o=k
else o=c.a4!=null||c.a5!=null||c.a6!=null||c.a7!=null||c.an!=null||c.aC!=null||c.aD!=null||c.aE!=null||c.aF!=null||c.aG!=null
if(o===!0){c.toString
n="flint-s-"+B.A.dM(A.lQ(A.lL(c)),36)}else n=k
m=A.mk(A.r([h,b,n],t.d4))
s=A.aW(p,r,s)
if(m.length!==0)s.j(0,l,m)
if(n!=null){c.toString
s.j(0,"_flintStyleCss",A.lK(n,c))}if(q.a!==0){if(typeof g=="string"){i=i?k:c.S()
i=new A.ah(A.r([A.hB(A.js(d,B.a,i==null?B.a:i,e,B.a)),g],t.s),t.h.a(new A.hx()),t.B).C(0,"; ")}else i=q
s.j(0,j,i)}return s},
js(a,b,c,d,e){var s,r,q,p,o,n,m=A.aa(t.N,t.X)
for(s=[a,b,c,d,e],r=s.length,q=0;q<r;++q)for(p=s[q].gJ(),p=p.gu(p);p.m();){o=p.gt()
n=o.b
if(n!=null&&o.a!=="_cssText")m.j(0,o.a,n)}return m},
j(a,b){var s,r,q=[]
if(a!=null)q.push(a)
B.b.G(q,b)
s=A.a8(q)
r=s.h("P<1,z>")
q=A.c6(new A.P(q,s.h("z(1)").a(A.ic()),r),r.h("af.E"))
q.$flags=1
return q},
mt(a){var s
if(a instanceof A.z)return a
if(a instanceof A.X)return new A.b6(a)
if(t.V.b(a))return new A.b7(J.jZ(a,A.ic(),t.w).cf(0,!1))
s=a==null?null:J.E(a)
return new A.aR(s==null?"":s)},
mk(a){var s=A.a8(a)
return new A.a7(new A.ah(a,s.h("R(1)").a(new A.ht()),s.h("ah<1>")),s.h("d(1)").a(new A.hu()),s.h("a7<1,d>")).C(0," ")},
hB(a){var s=A.w(a).h("L<1,2>")
return new A.a7(new A.ah(new A.L(a,s),s.h("R(i.E)").a(new A.hC()),s.h("ah<i.E>")),s.h("d(i.E)").a(new A.hD()),s.h("a7<i.E,d>")).C(0,"; ")},
lK(a,b){var s,r,q,p,o,n=A.r([],t.s)
for(s=b.gbq(),s=new A.L(s,A.w(s).h("L<1,2>")).gu(0),r="."+a;s.m();){q=s.d
p=A.i9(q.b.S())
if(p.length===0)continue
B.b.B(n,r+q.a+" { "+p+"; }")}for(s=b.gcd(),s=new A.L(s,A.w(s).h("L<1,2>")).gu(0);s.m();){q=s.d
p=A.i9(q.b.S())
if(p.length===0)continue
o=q.a.c
B.b.B(n,'[data-theme="'+o+'"] .'+a+", ."+a+'[data-theme="'+o+'"] { '+p+"; }")}for(s=b.gc_(),s=new A.L(s,A.w(s).h("L<1,2>")).gu(0);s.m();){q=s.d
p=A.i9(q.b.S())
if(p.length===0)continue
B.b.B(n,"@media (min-width: "+q.a.c+"px) { ."+a+" { "+p+"; } }")}return B.b.C(n,"\n")},
lL(a){var s,r=a.gbq(),q=A.w(r).h("L<1,2>"),p=t.N
r=A.c6(A.eO(new A.L(r,q),q.h("d(i.E)").a(new A.h8()),q.h("i.E"),p),p)
q=a.gcd()
s=A.w(q).h("L<1,2>")
B.b.G(r,A.eO(new A.L(q,s),s.h("d(i.E)").a(new A.h9()),s.h("i.E"),p))
s=a.gc_()
q=A.w(s).h("L<1,2>")
B.b.G(r,A.eO(new A.L(s,q),q.h("d(i.E)").a(new A.ha()),q.h("i.E"),p))
return B.b.C(r,"|")},
i9(a){var s=A.w(a).h("L<1,2>")
return new A.a7(new A.ah(new A.L(a,s),s.h("R(i.E)").a(new A.hb()),s.h("ah<i.E>")),s.h("d(i.E)").a(new A.hc()),s.h("a7<i.E,d>")).C(0,"; ")},
lQ(a){var s,r,q,p
for(s=new A.bP(a),r=t.E,s=new A.aK(s,s.gp(0),r.h("aK<D.E>")),r=r.h("D.E"),q=2166136261;s.m();){p=s.d
q=((q^(p==null?r.a(p):p))>>>0)*16777619>>>0}return q},
hx:function hx(){},
ht:function ht(){},
hu:function hu(){},
hC:function hC(){},
hD:function hD(){},
h8:function h8(){},
h9:function h9(){},
ha:function ha(){},
hb:function hb(){},
hc:function hc(){},
z:function z(){},
aR:function aR(a){this.a=a},
b7:function b7(a){this.a=a},
aq:function aq(a,b,c){this.a=a
this.b=b
this.c=c},
b6:function b6(a){this.a=a},
iw(a){var s,r,q=a.k(0,"component")
q=q==null?null:J.E(q)
if(q==null)q=""
s=A.l7(a.k(0,"props"))
r=a.k(0,"url")
if(r!=null)J.E(r)
r=a.k(0,"version")
if(r!=null)J.E(r)
return new A.bT(q,s)},
m6(a,b,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="from",d="to",c={}
c.a=s
c.a=null
r=v.G
q=A.V(A.e(r.document).querySelector(a))
if(q==null)throw A.p(A.aZ('No element found for selector "'+a+'".'))
p=A.az(q.getAttribute("data-flint-flavor"))
if(p==null){p=A.V(A.e(r.document).querySelector('meta[name="flint-flavor"]'))
p=p==null?f:A.az(p.getAttribute("content"))
o=p}else o=p
if(o==null)o=""
if(o.length!==0)B.f.I(o.toLowerCase())
n=A.lk(a0,f,f)
p=n!=null
if(p&&A.az(q.getAttribute("data-theme"))==null)q.setAttribute("data-theme",n.c)
if(p){p=$.hH()
p.b=B.T
p.c="flint.theme.mode"
p.d=q
m=p.a
l=p.da()
if(l==null)l=p.dc()
if(l==null)l=n
m.a=m.$ti.c.a(l)
m.cb()
p.bw(m.a)}p=t.p
A.ii(A.iK(f,f,f,A.r([new A.aL("flint-spin",A.r([new A.a6(e,A.a(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.al("rotate("+A.l(0,!1)+")"),f,f,f,f,f,f,f,f)),new A.a6(d,A.a(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.al("rotate("+A.l("360deg",!1)+")"),f,f,f,f,f,f,f,f))],p)),new A.aL("flint-fade-in",A.r([new A.a6(e,B.c8),new A.a6(d,B.cB)],p)),new A.aL("flint-slide-up",A.r([new A.a6(e,B.cA),new A.a6(d,B.as)],p)),new A.aL("flint-slide-down",A.r([new A.a6(e,B.cW),new A.a6(d,B.as)],p)),new A.aL("flint-scale-in",A.r([new A.a6(e,B.cP),new A.a6(d,B.cn)],p))],t.O),f,"flint-animations",f,f))
k=A.l2(f,f,f)
if(k!=null)A.ii(k)
A.ii(a0)
for(j=0;!1;++j)A.mo(B.fE[j])
i=A.az(q.getAttribute("data-flint-page"))
if(i==null||B.f.I(i).length===0)A.bq(A.aZ("Missing data-flint-page payload on Flint app root."))
h=B.S.b8(i,f)
if(!t.P.b(h))A.bq(A.aZ("Invalid Flint page payload."))
g=A.iw(h)
p=t.N
c.b=0
p=new A.hi(c,q,B.fF,b,f,f,new A.em(q,A.aa(p,t.k),A.eL(p)))
m=new A.hh(c,a,q,p)
p.$2(g,0)
A.e(r.window).addEventListener("flint:navigate",A.h6(new A.hf(m)))
A.e(r.window).addEventListener("popstate",A.h6(new A.hg(m)))},
l2(a,b,c){return null},
lk(a,b,c){var s=a.c
s=s==null?null:s.c
return s},
l7(a){if(t.P.b(a))return a
if(t.I.b(a))return a.bj(0,new A.h0(),t.N,t.z)
return B.aR},
ld(a){var s,r=v.G,q=A.y(A.e(A.e(r.window).location).pathname),p=A.y(A.e(A.e(r.window).location).search),o=A.e(new r.XMLHttpRequest())
r=new A.Y($.Q,t.bJ)
s=new A.cn(r,t.cp)
o.open("GET",q+p,!0)
o.setRequestHeader("Accept","text/html")
p=t.bX
q=t.m
A.hY(o,"load",p.a(new A.h4(o,s,a)),!1,q)
A.hY(o,"error",p.a(new A.h5(s)),!1,q)
o.send()
return r},
lV(a){var s,r,q,p=A.dy("<title[^>]*>(.*?)</title>",!1,!0).dC(a)
if(p==null)return null
s=p.b
if(1>=s.length)return A.H(s,1)
r=s[1]
if(r==null)r=""
q=A.e(A.e(v.G.document).createElement("textarea"))
q.innerHTML=r
s=A.az(q.textContent)
return B.f.I(s==null?r:s)},
bT:function bT(a,b){this.a=a
this.b=b},
d_:function d_(){},
hi:function hi(a,b,c,d,e,f,g){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g},
hh:function hh(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
hf:function hf(a){this.a=a},
hg:function hg(a){this.a=a},
h0:function h0(){},
h4:function h4(a,b,c){this.a=a
this.b=b
this.c=c},
h5:function h5(a){this.a=a},
cq:function cq(a,b){this.a=a
this.b=b},
dB:function dB(a,b,c){this.a=a
this.b=b
this.$ti=c},
fh:function fh(a,b){this.a=a
this.b=b},
bA:function bA(a,b,c,d){var _=this
_.y=a
_.z=b
_.e=_.d=_.as=_.Q=null
_.f=!1
_.a=c
_.b=null
_.c=!1
_.$ti=d},
fg:function fg(a){this.a=a},
ff:function ff(){},
bN:function bN(){},
ec:function ec(){},
dh:function dh(){},
dP:function dP(){},
hI(a){return new A.c(a)},
eh(a,b,c,d){return new A.c("rgba("+a+", "+b+", "+c+", "+A.A(d)+")")},
a(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7){return new A.m(e4,d0,g3,c0,d6,d3,d5,d2,a3,b6,b,c4,c3,a5,a7,b0,a8,a9,a6,b8,b9,e5,f8,e8,o,c5,g7,e0,e2,e3,p,e9,f0,d,d7,f9,e,d1,b3,b4,b5,c9,c6,r,f4,f7,f5,f6,g2,g5,e1,s,e7,f,e6,l,h,n,m,i,k,j,d9,f2,d8,b7,g,g1,g0,c,g4,c1,b1,b2,a,a2,q,f1,a4,c2,c8,a1,f3,d4,c7,g6,a0)},
lN(a){return null},
lD(a){return null},
bU(a,b){var s=A.a8(b)
return new A.d3("linear-gradient("+a+"deg, "+new A.P(b,s.h("d(1)").a(A.jx()),s.h("P<1,d>")).C(0,", ")+")")},
b8(a,b){var s=A.l(a,!1),r=A.a8(b)
return new A.d3("radial-gradient("+("circle at "+s)+", "+new A.P(b,r.h("d(1)").a(A.jx()),r.h("P<1,d>")).C(0,", ")+")")},
bM(a){var s
if(a.length===0)throw A.p(A.cM(a,"layers","Must not be empty."))
s=A.a8(a)
return new A.e9(new A.P(a,s.h("d(1)").a(A.mr()),s.h("P<1,d>")).C(0,", "))},
lj(a){A.ai(a)
if(a instanceof A.I)return a.n()
return A.l(a,!1)},
li(a){var s
if(typeof a=="number"){B.A.cj(a,1)
s=B.A.dL(a)
return""+s+"%"}return A.l(a,!1)},
kA(a,b){return new A.b(a,b)},
dJ(a,b){return new A.b("color."+a,b)},
hP(a){return new A.a6("from",a)},
hQ(a){return new A.a6("to",a)},
c3(a,b){return new A.a6(a,b)},
dF(a,b){return new A.aL(a,b)},
iK(a,b,c,d,e,f,g,h){return new A.fa(f,g,h,c,b,a,e,d)},
ij(a){var s=A.w(a).h("L<1,2>")
return new A.a7(new A.ah(new A.L(a,s),s.h("R(i.E)").a(new A.hy()),s.h("ah<i.E>")),s.h("d(i.E)").a(new A.hz()),s.h("a7<i.E,d>")).C(0,"; ")},
lM(a,b){if((b==null?null:B.f.I(J.E(b)).toLowerCase())!=="none")return""
return B.b.C(A.r([a+"::-webkit-scrollbar { width: 0; height: 0; display: none; }",a+"::-webkit-scrollbar-track { background: transparent; }",a+"::-webkit-scrollbar-thumb { background: transparent; }"],t.s),"\n")},
k8(a,b,c){return new A.q(c,null,a,b)},
k7(a){return new A.q(a,a,a,a)},
hJ(a,b){return new A.q(b,a,b,a)},
iM(a){return new A.a3(""+a+"%")},
a0(a,b){if(a instanceof A.d4)return"1fr"
return A.l(a,b)},
W(a,b,c){return new A.ap(c,a,b)},
T(a){return new A.ap(1,a,"solid")},
dH(a){return new A.al("translate3d("+A.l(0,!1)+", "+A.l(a,!1)+", "+A.l(0,!1)+")")},
iO(a){return new A.al("translateX("+A.l(a,!1)+")")},
dG(a){return new A.al("rotate("+A.l(a,!1)+")")},
hU(a){var s
if(a.length===0)throw A.p(A.cM(a,"transforms","Must not be empty."))
s=A.a8(a)
return new A.al(new A.P(a,s.h("d(1)").a(new A.fn()),s.h("P<1,d>")).C(0," "))},
hV(a,b,c){return new A.au(a+" "+b+"ms "+c.a)},
kz(a){var s
if(a.length===0)throw A.p(A.cM(a,"transitions","Must not be empty."))
s=A.a8(a)
return new A.au(new A.P(a,s.h("d(1)").a(new A.fo()),s.h("P<1,d>")).C(0,", "))},
l(a,b){A.e4(b)
if(a==null)return""
if(a instanceof A.b)return a.n()
if(a instanceof A.a3)return a.a
if(a instanceof A.ap)return a.n()
if(a instanceof A.a2)return a.n()
if(typeof a=="number")return b?B.aM.i(a):A.A(a)+"px"
return J.E(a)},
lY(a){var s,r,q,p=A.aa(t.N,t.X)
for(s=new A.L(a,A.w(a).h("L<1,2>")).gu(0);s.m();){r=s.d
q=r.b
if(q!=null&&!J.a1(q,""))p.j(0,r.a,q)}return p},
lI(a){var s,r=B.f.I(a),q=A.dy("[^a-zA-Z0-9_-]+",!0,!1)
r=A.cI(r,q,"-")
q=A.dy("^-+|-+$",!0,!1)
s=A.cI(r,q,"")
return s.length===0?"style":s},
c:function c(a){this.a=a},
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
_.bb=c8
_.bc=c9
_.c0=d0
_.c1=d1
_.ag=d2
_.c2=d3
_.ah=d4
_.ai=d5
_.dr=d6
_.aj=d7
_.bd=d8
_.ds=d9
_.be=e0
_.dt=e1
_.c3=e2
_.bf=e3
_.ak=e4
_.al=e5
_.du=e6
_.bg=e7
_.bh=e8
_.am=e9
_.c4=f0
_.c5=f1
_.an=f2
_.aC=f3
_.aD=f4
_.aE=f5
_.dv=f6
_.dw=f7
_.dz=f8
_.dA=f9
_.dB=g0
_.aF=g1
_.aG=g2
_.a4=g3
_.a5=g4
_.a6=g5
_.a7=g6
_.aH=g7},
d3:function d3(a){this.a=a},
e9:function e9(a){this.a=a},
aT:function aT(a){this.a=a},
I:function I(a,b){this.a=a
this.b=b},
aF:function aF(a,b,c){this.c=a
this.a=b
this.b=c},
dK:function dK(a){this.a=a},
ar:function ar(a,b,c){this.c=a
this.a=b
this.b=c},
b:function b(a,b){this.a=a
this.b=b},
d0:function d0(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=d},
ey:function ey(a,b,c){this.a=a
this.b=b
this.c=c},
a6:function a6(a,b){this.a=a
this.b=b},
aL:function aL(a,b){this.a=a
this.b=b},
fl:function fl(){},
fm:function fm(){},
fa:function fa(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.e=d
_.f=e
_.r=f
_.w=g
_.y=h},
fb:function fb(){},
hy:function hy(){},
hz:function hz(){},
q:function q(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
ek:function ek(a){this.a=a},
a3:function a3(a){this.a=a},
d4:function d4(){},
an:function an(a){this.a=a},
ap:function ap(a,b,c){this.a=a
this.b=b
this.c=c},
a2:function a2(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=d},
al:function al(a){this.a=a},
fn:function fn(){},
fk:function fk(a){this.a=a},
d1:function d1(a){this.a=a},
eb:function eb(){},
fc:function fc(){},
ej:function ej(a){this.a=a},
du:function du(a){this.a=a},
fq:function fq(){},
ea:function ea(){},
el:function el(){},
ft:function ft(a){this.a=a},
au:function au(a){this.a=a},
fo:function fo(){},
hT:function hT(a){this.a=a},
b4:function b4(a,b,c){this.c=a
this.a=b
this.b=c},
cZ:function cZ(a,b,c){this.c=a
this.a=b
this.b=c},
cJ:function cJ(a,b,c){this.c=a
this.a=b
this.b=c},
c2:function c2(a,b,c){this.c=a
this.a=b
this.b=c},
bz:function bz(a,b,c){this.c=a
this.a=b
this.b=c},
fp:function fp(a,b){this.a=a
this.b=b},
aH(a,b,c,d,e,f,g,h){var s=A.aW(e,t.N,t.X),r=e.k(0,"type")
s.j(0,"type",r==null?"button":r)
s.j(0,"onClick",d)
s=A.h(s,null,A.jo(!1,!1,f,g,h).V(c),B.a,B.a)
r=A.r([],t.Y)
B.b.G(r,A.j(a==null?null:a,b))
return new A.bs("button",s,r)},
bs:function bs(a,b,c){this.a=a
this.b=b
this.c=c},
bv:function bv(a,b,c,d){var _=this
_.y=a
_.z=b
_.at=_.as=_.Q=null
_.ax=c
_.ay=!0
_.ch=$
_.e=_.d=null
_.f=!1
_.a=d
_.b=null
_.c=!1},
fe:function fe(a,b,c){this.a=a
this.b=b
this.c=c},
a5(a,b,c){var s,r,q="currentColor",p=t.N,o=t.X,n=A.aW(B.a,p,o)
n.j(0,"xmlns","http://www.w3.org/2000/svg")
n.j(0,"viewBox","0 0 24 24")
n.j(0,"fill","none")
n.j(0,"stroke",q)
n.j(0,"stroke-width",2)
n.j(0,"stroke-linecap","round")
n.j(0,"stroke-linejoin","round")
n.j(0,"focusable","false")
n.j(0,"aria-hidden","true")
s=A.ja(c)
r=A.ja(c)
p=A.h(n,null,null,A.aJ(["display","inline-block","width",s,"height",r,"color",b==null?q:b,"vertical-align","middle","flex-shrink",0],p,o),B.a)
o=A.r([],t.Y)
n=a.c
s=A.a8(n)
B.b.G(o,new A.P(n,s.h("z(1)").a(new A.eD()),s.h("P<1,z>")))
return new A.d6("svg",p,o)},
ja(a){return""+a+"px"},
a_:function a_(a,b){this.a=a
this.c=b},
t:function t(a,b){this.a=a
this.b=b},
d6:function d6(a,b,c){this.a=a
this.b=b
this.c=c},
eD:function eD(){},
iu(a,b){var s=null,r=b.x
if(r===B.j)r=B.e
else if(r==null)r=B.e
return new A.cS("div",A.h(B.a,s,A.a(s,b.z,s,s,b.p4,b.ah,s,b.aj,s,s,s,s,s,s,b.fx,s,s,b.x2,b.ag,s,s,s,r,s,s,s,B.N,s,s,b.ay,s,s,s,b.rx,b.ry,b.y,s,s,s,b.d,s,s,b.as,s,b.fy,s,b.a6,s,s,b.b,s,b.w,b.f,b.a5,b.r,b.e,s,b.al,s,b.id,s,s,s,b.a,b.dx,b.ai,s,b.fr,s,s,s,b.ak,b.a4,b.xr,s,s,s,b.dy,b.p3,b.am,s,s,b.c,s,s,b.a7,b.go),B.h0,B.a),A.j(s,a))},
cS:function cS(a,b,c){this.a=a
this.b=b
this.c=c},
k:function k(a,b,c){this.a=a
this.b=b
this.c=c},
d7:function d7(a,b,c){this.a=a
this.b=b
this.c=c},
ae(a,b,c,d,e,f,g){var s=A.aW(B.a,t.N,t.X)
s.j(0,"href",d)
if(e!=null)s.j(0,"target",e)
return new A.dg("a",A.h(s,null,g==null?c:A.jo(!1,!1,B.v,f,g).V(c),B.a,B.a),A.j(a,b))},
dg:function dg(a,b,c){this.a=a
this.b=b
this.c=c},
at(a,b){var s=null,r=b.x
if(r===B.j)r=B.e
else if(r==null)r=B.e
return new A.dz("div",A.h(B.a,s,A.a(s,b.z,s,s,b.p4,b.ah,s,b.aj,s,s,s,s,s,s,b.fx,s,s,b.x2,b.ag,s,s,s,r,s,s,s,B.dz,s,s,b.ay,s,s,s,b.rx,b.ry,b.y,s,s,s,b.d,s,s,b.as,s,b.fy,s,b.a6,s,s,b.b,s,s,b.f,b.a5,b.r,b.e,s,b.al,s,b.id,s,s,s,b.a,b.dx,b.ai,s,b.fr,s,s,s,b.ak,b.a4,b.xr,s,s,s,b.dy,b.p3,b.am,s,s,b.c,s,s,b.a7,b.go),B.h_,B.a),A.j(s,a))},
dz:function dz(a,b,c){this.a=a
this.b=b
this.c=c},
jo(a,b,c,d,e){var s=null,r=$.jT().V(A.m2(c)).V(A.m3(e,d)),q=A.a(A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.al("scale(0.98)"),s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"none",s,s,s,s,s,s,s,s,s,s,s,s,new A.a2(0,0,3,A.jy(d)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"none",s,s,s,s,s,s,s,s,s,s,s,s,new A.a2(0,0,3,A.jy(d)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return r.V(q)},
m2(a){var s
switch(a.a){case 0:s=B.cL
break
case 1:s=B.cy
break
case 2:s=B.cV
break
case 3:s=B.cT
break
default:s=null}return s},
m3(a,b){var s,r=null
switch(a.a){case 0:s=A.a(r,r,r,r,r,A.jA(b),r,A.T(A.jA(b)),r,r,r,r,r,r,r,r,r,A.mw(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 1:s=A.a(r,r,r,r,r,A.jz(b),r,A.T(A.jz(b)),r,r,r,r,r,r,r,r,r,A.ik(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 2:s=A.a(r,r,r,r,r,B.l,r,A.T(A.mv(b)),r,r,r,r,r,r,r,r,r,A.ik(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 3:s=A.a(r,r,r,r,r,B.l,r,B.b0,r,r,r,r,r,r,r,r,r,A.ik(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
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
mv(a){var s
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
ik(a){var s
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
mw(a){var s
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
cT:function cT(a,b){this.a=a
this.b=b},
bO:function bO(a,b){this.a=a
this.b=b},
lU(a){var s
switch(a){case"light":s=B.O
break
case"dark":s=B.z
break
default:s=null
break}return s},
ex:function ex(a){var _=this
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
d5:function d5(a,b,c,d){var _=this
_.y=a
_.z=b
_.Q=c
_.e=_.d=null
_.f=!1
_.a=d
_.b=null
_.c=!1},
eB:function eB(a){this.a=a},
eC:function eC(a,b,c){this.a=a
this.b=b
this.c=c},
eA:function eA(a,b,c){this.a=a
this.b=b
this.c=c},
bt:function bt(a,b){var _=this
_.y=a
_.z=0
_.Q=!1
_.e=_.d=null
_.f=!1
_.a=b
_.b=null
_.c=!1},
ee:function ee(a){this.a=a},
ed:function ed(a){this.a=a},
eg:function eg(a,b){this.a=a
this.b=b},
ef:function ef(a,b){this.a=a
this.b=b},
b0:function b0(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cY:function cY(a,b){var _=this
_.d=a
_.a=b
_.b=null
_.c=!1},
d2:function d2(a){var _=this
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
f_:function f_(a){this.a=a},
eZ:function eZ(a){this.a=a},
eU:function eU(a){this.a=a},
eT:function eT(a){this.a=a},
f1:function f1(a){this.a=a},
f0:function f0(a){this.a=a},
f7:function f7(a){this.a=a},
f6:function f6(){},
f4:function f4(a){this.a=a},
f3:function f3(a){this.a=a},
f5:function f5(a){this.a=a},
f2:function f2(a){this.a=a},
eX:function eX(a){this.a=a},
eW:function eW(a){this.a=a},
eY:function eY(a){this.a=a},
eV:function eV(a){this.a=a},
eR:function eR(a){this.a=a},
eQ:function eQ(a){this.a=a},
eS:function eS(a){this.a=a},
eP:function eP(a){this.a=a},
ci:function ci(a,b,c){var _=this
_.y=a
_.z=b
_.e=_.d=null
_.f=!1
_.a=c
_.b=null
_.c=!1},
hY(a,b,c,d,e){var s=A.lZ(new A.fF(c),t.m)
s=s==null?null:A.h6(s)
if(s!=null)a.addEventListener(b,s,!1)
return new A.cp(a,b,s,!1,e.h("cp<0>"))},
lZ(a,b){var s=$.Q
if(s===B.y)return a
return s.dh(a,b)},
hK:function hK(a,b){this.a=a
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
mm(){A.m6("#app",A.aJ(["Client",new A.hv()],t.N,t.ex),$.jU())},
hv:function hv(){},
jB(a){return v.mangledGlobalNames[a]},
ms(a){throw A.a9(A.kn(a),new Error())},
h6(a){var s
if(typeof a=="function")throw A.p(A.cL("Attempting to rewrap a JS function.",null))
s=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.la,a)
s[$.il()]=a
return s},
la(a,b,c){t.Z.a(a)
if(A.M(c)>=1)return a.$1(b)
return a.$0()},
ho(a,b,c){var s=A.a8(b),r=s.h("P<1,z>")
s=A.c6(new A.P(b,s.h("z(1)").a(A.ic()),r),r.h("af.E"))
s.$flags=1
return new A.aq(a,c,s)},
ii(a){var s,r,q,p,o=a.a
if($.jg.F(0,o))return
s=a.gaA()
if(B.f.I(s).length===0)return
r=v.G
q=A.V(A.e(r.document).querySelector("head"))
if(q==null)return
p=A.e(A.e(r.document).createElement("style"))
p.setAttribute("data-flint-root-design",o)
p.textContent=s
A.e(q.appendChild(p))
$.jg.B(0,o)},
mo(a){var s,r,q
if($.jh.F(0,a.gca()))return
s=v.G
r=A.V(A.e(s.document).querySelector("head"))
if(r==null)return
q=A.e(A.e(s.document).createElement("style"))
q.setAttribute("data-flint-stylesheet",a.gca())
q.textContent=a.gaA()
A.e(r.appendChild(q))
$.jh.B(0,a.gca())},
fr(a,b){return A.cF("h2",a,null,B.a,B.a,b)},
fs(a,b){return A.cF("h3",a,null,B.a,B.a,b)},
aC(a,b){return A.cF("p",a,null,B.a,B.a,b)},
x(a,b){return A.cF("span",a,null,B.a,B.a,b)},
cF(a,b,c,d,e,f){return new A.aq(a,A.h(d,c,f,B.a,e),A.j(b,B.i))},
jn(a){var s=null,r=A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,a,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"contain",s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,a,s,s,s,s),q=A.aW(B.a,t.N,t.X)
q.j(0,"src","/logo-icon.png")
q.j(0,"alt","Flint Dart logo")
q.j(0,"width",A.l(a,!1))
q.j(0,"height",A.l(a,!1))
q.j(0,"loading","lazy")
q.j(0,"decoding","async")
return new A.d7("img",A.h(q,s,r,B.fW,B.a),B.aN)}},B={}
var w=[A,J,B]
var $={}
A.hN.prototype={}
J.d9.prototype={
E(a,b){return a===b},
gD(a){return A.dw(a)},
i(a){return"Instance of '"+A.dx(a)+"'"},
gH(a){return A.bl(A.i4(this))}}
J.db.prototype={
i(a){return String(a)},
gD(a){return a?519018:218159},
gH(a){return A.bl(t.y)},
$iK:1,
$iR:1}
J.bW.prototype={
E(a,b){return null==b},
i(a){return"null"},
gD(a){return 0},
$iK:1}
J.c_.prototype={$iO:1}
J.aV.prototype={
gD(a){return 0},
i(a){return String(a)}}
J.dv.prototype={}
J.bd.prototype={}
J.aU.prototype={
i(a){var s=a[$.jD()]
if(s==null)s=a[$.il()]
if(s==null)return this.co(a)
return"JavaScript function for "+J.E(s)},
$iaS:1}
J.bZ.prototype={
gD(a){return 0},
i(a){return String(a)}}
J.c0.prototype={
gD(a){return 0},
i(a){return String(a)}}
J.F.prototype={
B(a,b){A.a8(a).c.a(b)
a.$flags&1&&A.e5(a,29)
a.push(b)},
G(a,b){var s
A.a8(a).h("i<1>").a(b)
a.$flags&1&&A.e5(a,"addAll",2)
if(Array.isArray(b)){this.cr(a,b)
return}for(s=J.bL(b);s.m();)a.push(s.gt())},
cr(a,b){var s,r
t.b.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.p(A.am(a))
for(r=0;r<s;++r)a.push(b[r])},
dj(a){a.$flags&1&&A.e5(a,"clear","clear")
a.length=0},
Z(a,b,c){var s=A.a8(a)
return new A.P(a,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("P<1,2>"))},
C(a,b){var s,r=A.iE(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.j(r,s,A.A(a[s]))
return r.join(b)},
P(a,b){if(!(b>=0&&b<a.length))return A.H(a,b)
return a[b]},
gc6(a){if(a.length>0)return a[0]
throw A.p(A.kg())},
az(a,b){var s,r
A.a8(a).h("R(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.p(A.am(a))}return!1},
dq(a,b){var s,r
A.a8(a).h("R(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.p(A.am(a))}return!0},
F(a,b){var s
for(s=0;s<a.length;++s)if(J.a1(a[s],b))return!0
return!1},
gc9(a){return a.length!==0},
i(a){return A.hM(a,"[","]")},
gu(a){return new J.b3(a,a.length,A.a8(a).h("b3<1>"))},
gD(a){return A.dw(a)},
gp(a){return a.length},
k(a,b){if(!(b>=0&&b<a.length))throw A.p(A.hj(a,b))
return a[b]},
j(a,b,c){A.a8(a).c.a(c)
a.$flags&2&&A.e5(a)
if(!(b>=0&&b<a.length))throw A.p(A.hj(a,b))
a[b]=c},
$iu:1,
$ii:1,
$iB:1}
J.da.prototype={
dO(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.dx(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.eE.prototype={}
J.b3.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.hE(q)
throw A.p(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iZ:1}
J.bX.prototype={
dL(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.p(A.dO(""+a+".toInt()"))},
dM(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.p(A.ce(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.H(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.bq(A.dO("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.H(p,1)
s=p[1]
if(3>=r)return A.H(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.f.ck("0",o)},
i(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gD(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
cj(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
bT(a,b){var s
if(a>0)s=this.d8(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
d8(a,b){return b>31?0:a>>>b},
gH(a){return A.bl(t.o)},
$iJ:1,
$ibp:1}
J.bV.prototype={
gH(a){return A.bl(t.S)},
$iK:1,
$if:1}
J.dc.prototype={
gH(a){return A.bl(t.i)},
$iK:1}
J.b9.prototype={
bZ(a,b){return new A.e1(b,a,0)},
L(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
a0(a,b,c){return a.substring(b,A.kt(b,c,a.length))},
br(a,b){return this.a0(a,b,null)},
I(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.H(p,0)
if(p.charCodeAt(0)===133){s=J.kl(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.H(p,r)
q=p.charCodeAt(r)===133?J.km(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
ck(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.p(B.bj)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
i(a){return a},
gD(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gH(a){return A.bl(t.N)},
gp(a){return a.length},
$iK:1,
$if9:1,
$id:1}
A.df.prototype={
i(a){return"LateInitializationError: "+this.a}}
A.bP.prototype={
gp(a){return this.a.length},
k(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.H(s,b)
return s.charCodeAt(b)}}
A.fd.prototype={}
A.u.prototype={}
A.af.prototype={
gu(a){var s=this
return new A.aK(s,s.gp(s),A.w(s).h("aK<af.E>"))},
gY(a){return this.gp(this)===0},
C(a,b){var s,r,q,p=this,o=p.gp(p)
if(b.length!==0){if(o===0)return""
s=A.A(p.P(0,0))
if(o!==p.gp(p))throw A.p(A.am(p))
for(r=s,q=1;q<o;++q){r=r+b+A.A(p.P(0,q))
if(o!==p.gp(p))throw A.p(A.am(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.A(p.P(0,q))
if(o!==p.gp(p))throw A.p(A.am(p))}return r.charCodeAt(0)==0?r:r}},
bm(a,b){return this.bs(0,A.w(this).h("R(af.E)").a(b))},
Z(a,b,c){var s=A.w(this)
return new A.P(this,s.v(c).h("1(af.E)").a(b),s.h("@<af.E>").v(c).h("P<1,2>"))},
cf(a,b){var s=A.w(this).h("af.E")
if(b)s=A.c6(this,s)
else{s=A.c6(this,s)
s.$flags=1
s=s}return s}}
A.aK.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s,r=this,q=r.a,p=J.hl(q),o=p.gp(q)
if(r.b!==o)throw A.p(A.am(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.P(q,s);++r.c
return!0},
$iZ:1}
A.a7.prototype={
gu(a){return new A.c7(J.bL(this.a),this.b,A.w(this).h("c7<1,2>"))},
gp(a){return J.e6(this.a)}}
A.b5.prototype={$iu:1}
A.c7.prototype={
m(){var s=this,r=s.b
if(r.m()){s.a=s.c.$1(r.gt())
return!0}s.a=null
return!1},
gt(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iZ:1}
A.P.prototype={
gp(a){return J.e6(this.a)},
P(a,b){return this.b.$1(J.jX(this.a,b))}}
A.ah.prototype={
gu(a){return new A.cm(J.bL(this.a),this.b,this.$ti.h("cm<1>"))},
Z(a,b,c){var s=this.$ti
return new A.a7(this,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("a7<1,2>"))}}
A.cm.prototype={
m(){var s,r
for(s=this.a,r=this.b;s.m();)if(r.$1(s.gt()))return!0
return!1},
gt(){return this.a.gt()},
$iZ:1}
A.ak.prototype={}
A.ck.prototype={}
A.bC.prototype={}
A.n.prototype={$r:"+(1,2)",$s:1}
A.G.prototype={$r:"+(1,2,3)",$s:2}
A.bQ.prototype={
gY(a){return this.gp(this)===0},
i(a){return A.hR(this)},
j(a,b,c){var s=A.w(this)
s.c.a(b)
s.y[1].a(c)
A.iv()},
a_(a,b){A.iv()},
gJ(){return new A.bF(this.dn(),A.w(this).h("bF<C<1,2>>"))},
dn(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gJ(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gN(),o=o.gu(o),n=A.w(s),m=n.y[1],n=n.h("C<1,2>")
case 2:if(!o.m()){r=3
break}l=o.gt()
k=s.k(0,l)
r=4
return a.b=new A.C(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
bj(a,b,c,d){var s=A.aa(c,d)
this.T(0,new A.ei(this,A.w(this).v(c).v(d).h("C<1,2>(3,4)").a(b),s))
return s},
$iag:1}
A.ei.prototype={
$2(a,b){var s=A.w(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.j(0,r.a,r.b)},
$S(){return A.w(this.a).h("~(1,2)")}}
A.o.prototype={
gp(a){return this.b.length},
gbE(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
A(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
k(a,b){if(!this.A(b))return null
return this.b[this.a[b]]},
T(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gbE()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gN(){return new A.cr(this.gbE(),this.$ti.h("cr<1>"))}}
A.cr.prototype={
gp(a){return this.a.length},
gu(a){var s=this.a
return new A.bg(s,s.length,this.$ti.h("bg<1>"))}}
A.bg.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iZ:1}
A.bR.prototype={}
A.bu.prototype={
gp(a){return this.b},
gu(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.bg(s,s.length,r.$ti.h("bg<1>"))},
F(a,b){if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.cg.prototype={}
A.fu.prototype={
R(a){var s,r,q=this,p=new RegExp(q.a).exec(a)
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
A.cc.prototype={
i(a){return"Null check operator used on a null value"}}
A.dd.prototype={
i(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.dN.prototype={
i(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.f8.prototype={
i(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.bS.prototype={}
A.cz.prototype={
i(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iaY:1}
A.aQ.prototype={
i(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.jC(r==null?"unknown":r)+"'"},
$iaS:1,
gdR(){return this},
$C:"$1",
$R:1,
$D:null}
A.cP.prototype={$C:"$0",$R:0}
A.cQ.prototype={$C:"$2",$R:2}
A.dI.prototype={}
A.dC.prototype={
i(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.jC(s)+"'"}}
A.br.prototype={
E(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.br))return!1
return this.$_target===b.$_target&&this.a===b.a},
gD(a){return(A.jt(this.a)^A.dw(this.$_target))>>>0},
i(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.dx(this.a)+"'")}}
A.dA.prototype={
i(a){return"RuntimeError: "+this.a}}
A.aI.prototype={
gp(a){return this.a},
gY(a){return this.a===0},
gN(){return new A.ba(this,A.w(this).h("ba<1>"))},
gJ(){return new A.L(this,A.w(this).h("L<1,2>"))},
A(a){var s=this.b
if(s==null)return!1
return s[a]!=null},
G(a,b){A.w(this).h("ag<1,2>").a(b).T(0,new A.eF(this))},
k(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.dF(b)},
dF(a){var s,r,q=this.d
if(q==null)return null
s=this.cP(q,a)
r=this.c8(s,a)
if(r<0)return null
return s[r].b},
j(a,b,c){var s,r,q=this,p=A.w(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.bt(s==null?q.b=q.aX():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.bt(r==null?q.c=q.aX():r,b,c)}else q.dG(b,c)},
dG(a,b){var s,r,q,p,o=this,n=A.w(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.aX()
r=o.c7(a)
q=s[r]
if(q==null)s[r]=[o.aK(a,b)]
else{p=o.c8(q,a)
if(p>=0)q[p].b=b
else q.push(o.aK(a,b))}},
a_(a,b){var s=this.d1(this.b,b)
return s},
T(a,b){var s,r,q=this
A.w(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.p(A.am(q))
s=s.c}},
bt(a,b,c){var s,r=A.w(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.aK(b,c)
else s.b=c},
d1(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.df(s)
delete a[b]
return s.b},
bu(){this.r=this.r+1&1073741823},
aK(a,b){var s=this,r=A.w(s),q=new A.eJ(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.bu()
return q},
df(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.bu()},
c7(a){return J.aE(a)&1073741823},
cP(a,b){return a[this.c7(b)]},
c8(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.a1(a[r].a,b))return r
return-1},
i(a){return A.hR(this)},
aX(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$iiC:1}
A.eF.prototype={
$2(a,b){var s=this.a,r=A.w(s)
s.j(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.w(this.a).h("~(1,2)")}}
A.eJ.prototype={}
A.ba.prototype={
gp(a){return this.a.a},
gY(a){return this.a.a===0},
gu(a){var s=this.a
return new A.c5(s,s.r,s.e,this.$ti.h("c5<1>"))},
F(a,b){return this.a.A(b)}}
A.c5.prototype={
gt(){return this.d},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.p(A.am(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iZ:1}
A.eK.prototype={
gp(a){return this.a.a},
gu(a){var s=this.a
return new A.bb(s,s.r,s.e,this.$ti.h("bb<1>"))}}
A.bb.prototype={
gt(){return this.d},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.p(A.am(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iZ:1}
A.L.prototype={
gp(a){return this.a.a},
gu(a){var s=this.a
return new A.c4(s,s.r,s.e,this.$ti.h("c4<1,2>"))}}
A.c4.prototype={
gt(){var s=this.d
s.toString
return s},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.p(A.am(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.C(s.a,s.b,r.$ti.h("C<1,2>"))
r.c=s.c
return!0}},
$iZ:1}
A.hp.prototype={
$1(a){return this.a(a)},
$S:14}
A.hq.prototype={
$2(a,b){return this.a(a,b)},
$S:19}
A.hr.prototype={
$1(a){return this.a(A.y(a))},
$S:35}
A.aO.prototype={
i(a){return this.bW(!1)},
bW(a){var s,r,q,p,o,n=this.cM(),m=this.aU(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.H(m,q)
o=m[q]
l=a?l+A.iI(o):l+A.A(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
cM(){var s,r=this.$s
while($.fV.length<=r)B.b.B($.fV,null)
s=$.fV[r]
if(s==null){s=this.cF()
B.b.j($.fV,r,s)}return s},
cF(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.r(new Array(l),t.f)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.b.j(k,q,r[s])}}k=A.iF(k,!1,t.K)
k.$flags=3
return k}}
A.bD.prototype={
aU(){return[this.a,this.b]},
E(a,b){if(b==null)return!1
return b instanceof A.bD&&this.$s===b.$s&&J.a1(this.a,b.a)&&J.a1(this.b,b.b)},
gD(a){return A.iG(this.$s,this.a,this.b,B.Y)}}
A.bE.prototype={
aU(){return[this.a,this.b,this.c]},
E(a,b){var s=this
if(b==null)return!1
return b instanceof A.bE&&s.$s===b.$s&&J.a1(s.a,b.a)&&J.a1(s.b,b.b)&&J.a1(s.c,b.c)},
gD(a){var s=this
return A.iG(s.$s,s.a,s.b,s.c)}}
A.bY.prototype={
i(a){return"RegExp/"+this.a+"/"+this.b.flags},
gbI(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.iA(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
dC(a){var s=this.b.exec(a)
if(s==null)return null
return new A.ct(s)},
bZ(a,b){return new A.dR(this,b,0)},
cL(a,b){var s,r=this.gbI()
if(r==null)r=A.ai(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.ct(s)},
$if9:1,
$iku:1}
A.ct.prototype={
gbp(){return this.b.index},
gb9(){var s=this.b
return s.index+s[0].length},
$ibw:1,
$icf:1}
A.dR.prototype={
gu(a){return new A.dS(this.a,this.b,this.c)}}
A.dS.prototype={
gt(){var s=this.d
return s==null?t.cz.a(s):s},
m(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.cL(l,s)
if(p!=null){m.d=p
o=p.gb9()
if(p.b.index===o){s=!1
if(q.b.unicode){q=m.c
n=q+1
if(n<r){if(!(q>=0&&q<r))return A.H(l,q)
q=l.charCodeAt(q)
if(q>=55296&&q<=56319){if(!(n>=0))return A.H(l,n)
s=l.charCodeAt(n)
s=s>=56320&&s<=57343}}}o=(s?o+1:o)+1}m.c=o
return!0}}m.b=m.d=null
return!1},
$iZ:1}
A.dE.prototype={
gb9(){return this.a+this.c.length},
$ibw:1,
gbp(){return this.a}}
A.e1.prototype={
gu(a){return new A.e2(this.a,this.b,this.c)}}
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
gt(){var s=this.d
s.toString
return s},
$iZ:1}
A.bx.prototype={
gH(a){return B.jS},
$iK:1}
A.ca.prototype={}
A.di.prototype={
gH(a){return B.jT},
$iK:1}
A.by.prototype={
gp(a){return a.length},
$ias:1}
A.c8.prototype={
k(a,b){A.bj(b,a,a.length)
return a[b]},
$iu:1,
$ii:1,
$iB:1}
A.c9.prototype={$iu:1,$ii:1,$iB:1}
A.dj.prototype={
gH(a){return B.jU},
$iK:1}
A.dk.prototype={
gH(a){return B.jV},
$iK:1}
A.dl.prototype={
gH(a){return B.jW},
k(a,b){A.bj(b,a,a.length)
return a[b]},
$iK:1}
A.dm.prototype={
gH(a){return B.jX},
k(a,b){A.bj(b,a,a.length)
return a[b]},
$iK:1}
A.dn.prototype={
gH(a){return B.jY},
k(a,b){A.bj(b,a,a.length)
return a[b]},
$iK:1}
A.dp.prototype={
gH(a){return B.k_},
k(a,b){A.bj(b,a,a.length)
return a[b]},
$iK:1}
A.dq.prototype={
gH(a){return B.k0},
k(a,b){A.bj(b,a,a.length)
return a[b]},
$iK:1}
A.cb.prototype={
gH(a){return B.k1},
gp(a){return a.length},
k(a,b){A.bj(b,a,a.length)
return a[b]},
$iK:1}
A.dr.prototype={
gH(a){return B.k2},
gp(a){return a.length},
k(a,b){A.bj(b,a,a.length)
return a[b]},
$iK:1}
A.cu.prototype={}
A.cv.prototype={}
A.cw.prototype={}
A.cx.prototype={}
A.aB.prototype={
h(a){return A.cE(v.typeUniverse,this,a)},
v(a){return A.j1(v.typeUniverse,this,a)}}
A.dX.prototype={}
A.fY.prototype={
i(a){return A.av(this.a,null)}}
A.dW.prototype={
i(a){return this.a}}
A.cA.prototype={$iaM:1}
A.fA.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:9}
A.fz.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:26}
A.fB.prototype={
$0(){this.a.$0()},
$S:10}
A.fC.prototype={
$0(){this.a.$0()},
$S:10}
A.fW.prototype={
cp(a,b){if(self.setTimeout!=null)self.setTimeout(A.he(new A.fX(this,b),0),a)
else throw A.p(A.dO("`setTimeout()` not found."))}}
A.fX.prototype={
$0(){this.b.$0()},
$S:0}
A.dT.prototype={
b4(a){var s,r=this,q=r.$ti
q.h("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.by(a)
else{s=r.a
if(q.h("aA<1>").b(a))s.bB(a)
else s.bC(a)}},
b6(a,b){var s
if(b==null)b=A.e7(a)
s=this.a
if(this.b)s.aP(new A.ax(a,b))
else s.aM(new A.ax(a,b))}}
A.h1.prototype={
$1(a){return this.a.$2(0,a)},
$S:2}
A.h2.prototype={
$2(a,b){this.a.$2(1,new A.bS(a,t.j.a(b)))},
$S:17}
A.hd.prototype={
$2(a,b){this.a(A.M(a),b)},
$S:16}
A.ad.prototype={
gt(){var s=this.b
return s==null?this.$ti.c.a(s):s},
d3(a,b){var s,r,q
a=A.M(a)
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
o.d=null}q=o.d3(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.iW
return!1}if(0>=p.length)return A.H(p,-1)
o.a=p.pop()
m=0
n=null
continue}if(2===q){m=0
n=null
continue}if(3===q){n=o.c
o.c=null
p=o.e
if(p==null||p.length===0){o.b=null
o.a=A.iW
throw n
return!1}if(0>=p.length)return A.H(p,-1)
o.a=p.pop()
m=1
continue}throw A.p(A.aZ("sync*"))}return!1},
dT(a){var s,r,q=this
if(a instanceof A.bF){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.b.B(r,q.a)
q.a=s
return 2}else{q.d=J.bL(a)
return 2}},
$iZ:1}
A.bF.prototype={
gu(a){return new A.ad(this.a(),this.$ti.h("ad<1>"))}}
A.ax.prototype={
i(a){return A.A(this.a)},
$iN:1,
ga8(){return this.b}}
A.dV.prototype={
b6(a,b){var s=this.a
if((s.a&30)!==0)throw A.p(A.aZ("Future already completed"))
s.aM(A.lp(a,b))},
b5(a){return this.b6(a,null)}}
A.cn.prototype={
b4(a){var s,r=this.$ti
r.h("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.p(A.aZ("Future already completed"))
s.by(r.h("1/").a(a))}}
A.be.prototype={
dI(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.av(s,t.al.a(this.d),a.a,t.y,t.K)},
dE(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.Q.b(q))p=l.d4(l,q,m,a.b,o,n,t.j)
else p=l.av(l,t.v.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.eK.b(A.aP(s))){if((r.c&1)!==0)throw A.p(A.cL("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.p(A.cL("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.Y.prototype={
ce(a,b,c){var s,r,q,p=this.$ti
p.v(c).h("1/(2)").a(a)
s=$.Q
if(s===B.y){if(b!=null&&!t.Q.b(b)&&!t.v.b(b))throw A.p(A.cM(b,"onError",u.c))}else{r=p.c
a=s.b0(s,c.h("@<0/>").v(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.lG(b,s)}q=new A.Y(s,c.h("Y<0>"))
r=b==null?1:3
this.aL(new A.be(q,r,a,b,p.h("@<1>").v(c).h("be<1,2>")))
return q},
bV(a,b,c){var s,r=this.$ti
r.v(c).h("1/(2)").a(a)
s=new A.Y($.Q,c.h("Y<0>"))
this.aL(new A.be(s,19,a,b,r.h("@<1>").v(c).h("be<1,2>")))
return s},
d7(a){this.a=this.a&1|16
this.c=a},
ap(a){this.a=a.a&30|this.a&1
this.c=a.c},
aL(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.aL(a)
return}r.ap(s)}q=r.b
q.ae(q,new A.fH(r,a))}},
bL(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.bL(a)
return}m.ap(n)}l.a=m.au(a)
s=m.b
s.ae(s,new A.fL(l,m))}},
ad(){var s=t.F.a(this.c)
this.c=null
return this.au(s)},
au(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
bC(a){var s,r=this
r.$ti.c.a(a)
s=r.ad()
r.a=8
r.c=a
A.bf(r,s)},
cD(a){var s=this.ad()
this.ap(a)
A.bf(this,s)},
aP(a){var s=this.ad()
this.d7(a)
A.bf(this,s)},
by(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("aA<1>").b(a)){this.bB(a)
return}this.cB(a)},
cB(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.ae(s,new A.fJ(r,a))},
bB(a){A.hZ(this.$ti.h("aA<1>").a(a),this,!1)
return},
aM(a){var s
this.a^=2
s=this.b
s.ae(s,new A.fI(this,a))},
$iaA:1}
A.fH.prototype={
$0(){A.bf(this.a,this.b)},
$S:0}
A.fL.prototype={
$0(){A.bf(this.b,this.a.a)},
$S:0}
A.fK.prototype={
$0(){A.hZ(this.a.a,this.b,!0)},
$S:0}
A.fJ.prototype={
$0(){this.a.bC(this.b)},
$S:0}
A.fI.prototype={
$0(){this.a.aP(this.b)},
$S:0}
A.fO.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.bS(p,t.fO.a(q.d),t.z)}catch(o){s=A.aP(o)
r=A.bm(o)
if(k.c&&t.n.a(k.b.a.c).a===s){q=k.a
q.c=t.n.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.e7(q)
n=k.a
n.c=new A.ax(q,p)
q=n}q.b=!0
return}if(j instanceof A.Y&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.n.a(j.c)
q.b=!0}return}if(j instanceof A.Y){m=k.b.a
l=new A.Y(m.b,m.$ti)
j.ce(new A.fP(l,m),new A.fQ(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.fP.prototype={
$1(a){this.a.cD(this.b)},
$S:9}
A.fQ.prototype={
$2(a,b){A.ai(a)
t.j.a(b)
this.a.aP(new A.ax(a,b))},
$S:15}
A.fN.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.av(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.aP(k)
r=A.bm(k)
q=s
p=r
if(p==null)p=A.e7(q)
o=this.a
o.c=new A.ax(q,p)
o.b=!0}},
$S:0}
A.fM.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.n.a(l.a.a.c)
p=l.b
if(p.a.dI(s)&&p.a.e!=null){p.c=p.a.dE(s)
p.b=!1}}catch(o){r=A.aP(o)
q=A.bm(o)
p=t.n.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.e7(p)
m=l.b
m.c=new A.ax(p,n)
p=m}p.b=!0}},
$S:0}
A.dU.prototype={}
A.dD.prototype={
gp(a){var s,r,q=this,p={},o=new A.Y($.Q,t.fJ)
p.a=0
s=q.$ti
r=s.h("~(1)?").a(new A.fi(p,q))
t.g5.a(new A.fj(p,o))
A.hY(q.a,q.b,r,!1,s.c)
return o}}
A.fi.prototype={
$1(a){this.b.$ti.c.a(a);++this.a.a},
$S(){return this.b.$ti.h("~(1)")}}
A.fj.prototype={
$0(){var s=this.b,r=s.$ti,q=r.h("1/").a(this.a.a),p=s.ad()
r.c.a(q)
s.a=8
s.c=q
A.bf(s,p)},
$S:0}
A.e0.prototype={}
A.fw.prototype={
dK(a,b,c){var s,r,q,p,o=this
c.h("~(0)").a(a)
c.a(b)
try{q=o.av(o,a,b,t.H,c)
return q}catch(p){s=A.aP(p)
r=A.bm(p)
o.aV(o,s,r)}},
dg(a,b){return new A.fx(this,this.bO(this,b.h("0()").a(a),b),b)},
dh(a,b){return new A.fy(this,this.b0(this,b.h("~(0)").a(a),t.H,b),b)},
aV(a,b,c){var s,r,q,p,o,n,m,l
t.j.a(c)
s=null
if(s==null){A.lH(b,c)
return}r=s.gbo()
q=r.gdS()
p=$.Q
try{$.Q=q
s.dD(r,r.gaZ(),a,b,c)
$.Q=p}catch(m){o=A.aP(m)
n=A.bm(m)
$.Q=p
l=b===o?c:n
q.aV(r,o,l)}},
bS(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.Q
if(r===a)return b.$0()
s=r
$.Q=a
try{r=b.$0()
return r}finally{$.Q=s}q=null.gbo()
return null.dV(q,q.gaZ(),a,b)},
av(a,b,c,d,e){var s,r,q
d.h("@<0>").v(e).h("1(2)").a(b)
e.a(c)
r=$.Q
if(r===a)return b.$1(c)
s=r
$.Q=a
try{r=b.$1(c)
return r}finally{$.Q=s}q=null.gbo()
return null.dD(q,q.gaZ(),a,b,c)},
d4(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").v(f).v(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.Q
if(r===a)return b.$2(c,d)
s=r
$.Q=a
try{r=b.$2(c,d)
return r}finally{$.Q=s}q=null.gbo()
return null.dW(q,q.gaZ(),a,b,c,d)},
bO(a,b,c){c.h("0()").a(b)
return b},
b0(a,b,c,d){c.h("@<0>").v(d).h("1(2)").a(b)
return b},
bN(a,b,c,d,e){c.h("@<0>").v(d).v(e).h("1(2,3)").a(b)
return b},
cK(a,b,c){return null},
ae(a,b){A.i7(a,t.M.a(b))
return}}
A.fx.prototype={
$0(){var s=this.a
return s.bS(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.fy.prototype={
$1(a){var s=this.c
return this.a.dK(this.b,s.a(a),s)},
$S(){return this.c.h("~(0)")}}
A.h7.prototype={
$0(){A.ka(this.a,this.b)},
$S:0}
A.bh.prototype={
gu(a){var s=this,r=new A.cs(s,s.r,s.$ti.h("cs<1>"))
r.c=s.e
return r},
gp(a){return this.a},
F(a,b){var s,r
if(b!=="__proto__"){s=this.b
if(s==null)return!1
return t.e.a(s[b])!=null}else{r=this.cG(b)
return r}},
cG(a){var s=this.d
if(s==null)return!1
return this.aT(s[B.f.gD(a)&1073741823],a)>=0},
B(a,b){var s,r,q=this
q.$ti.c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.bv(s==null?q.b=A.i_():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.bv(r==null?q.c=A.i_():r,b)}else return q.cq(b)},
cq(a){var s,r,q,p=this
p.$ti.c.a(a)
s=p.d
if(s==null)s=p.d=A.i_()
r=J.aE(a)&1073741823
q=s[r]
if(q==null)s[r]=[p.aY(a)]
else{if(p.aT(q,a)>=0)return!1
q.push(p.aY(a))}return!0},
a_(a,b){var s=this.d0(b)
return s},
d0(a){var s,r,q,p,o=this.d
if(o==null)return!1
s=J.aE(a)&1073741823
r=o[s]
q=this.aT(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete o[s]
this.cC(p)
return!0},
bv(a,b){this.$ti.c.a(b)
if(t.e.a(a[b])!=null)return!1
a[b]=this.aY(b)
return!0},
bH(){this.r=this.r+1&1073741823},
aY(a){var s,r=this,q=new A.e_(r.$ti.c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.bH()
return q},
cC(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.bH()},
aT(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.a1(a[r].a,b))return r
return-1},
$iiD:1}
A.e_.prototype={}
A.cs.prototype={
gt(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.p(A.am(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iZ:1}
A.D.prototype={
gu(a){return new A.aK(a,this.gp(a),A.bn(a).h("aK<D.E>"))},
P(a,b){return this.k(a,b)},
gc9(a){return this.gp(a)!==0},
az(a,b){var s,r
A.bn(a).h("R(D.E)").a(b)
s=this.gp(a)
for(r=0;r<s;++r){if(b.$1(this.k(a,r)))return!0
if(s!==this.gp(a))throw A.p(A.am(a))}return!1},
Z(a,b,c){var s=A.bn(a)
return new A.P(a,s.v(c).h("1(D.E)").a(b),s.h("@<D.E>").v(c).h("P<1,2>"))},
i(a){return A.hM(a,"[","]")},
$iu:1,
$ii:1,
$iB:1}
A.S.prototype={
T(a,b){var s,r,q,p=A.w(this)
p.h("~(S.K,S.V)").a(b)
for(s=this.gN(),s=s.gu(s),p=p.h("S.V");s.m();){r=s.gt()
q=this.k(0,r)
b.$2(r,q==null?p.a(q):q)}},
gJ(){return this.gN().Z(0,new A.eM(this),A.w(this).h("C<S.K,S.V>"))},
bj(a,b,c,d){var s,r,q,p,o,n=A.w(this)
n.v(c).v(d).h("C<1,2>(S.K,S.V)").a(b)
s=A.aa(c,d)
for(r=this.gN(),r=r.gu(r),n=n.h("S.V");r.m();){q=r.gt()
p=this.k(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.j(0,o.a,o.b)}return s},
A(a){return this.gN().F(0,a)},
gp(a){var s=this.gN()
return s.gp(s)},
gY(a){var s=this.gN()
return s.gY(s)},
i(a){return A.hR(this)},
$iag:1}
A.eM.prototype={
$1(a){var s=this.a,r=A.w(s)
r.h("S.K").a(a)
s=s.k(0,a)
if(s==null)s=r.h("S.V").a(s)
return new A.C(a,s,r.h("C<S.K,S.V>"))},
$S(){return A.w(this.a).h("C<S.K,S.V>(S.K)")}}
A.eN.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.A(a)
r.a=(r.a+=s)+": "
s=A.A(b)
r.a+=s},
$S:12}
A.aX.prototype={
Z(a,b,c){var s=A.w(this)
return new A.b5(this,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("b5<1,2>"))},
i(a){return A.hM(this,"{","}")},
$iu:1,
$ii:1,
$ich:1}
A.cy.prototype={}
A.dY.prototype={
k(a,b){var s,r=this.b
if(r==null)return this.c.k(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.cY(b):s}},
gp(a){return this.b==null?this.c.a:this.aa().length},
gY(a){return this.gp(0)===0},
gN(){if(this.b==null){var s=this.c
return new A.ba(s,A.w(s).h("ba<1>"))}return new A.dZ(this)},
j(a,b,c){var s,r,q=this
if(q.b==null)q.c.j(0,b,c)
else if(q.A(b)){s=q.b
s[b]=c
r=q.a
if(r==null?s!=null:r!==s)r[b]=null}else q.bX().j(0,b,c)},
A(a){if(this.b==null)return this.c.A(a)
return Object.prototype.hasOwnProperty.call(this.a,a)},
a_(a,b){if(this.b!=null&&!this.A(b))return null
return this.bX().a_(0,b)},
T(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.T(0,b)
s=o.aa()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.h3(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.p(A.am(o))}},
aa(){var s=t.bM.a(this.c)
if(s==null)s=this.c=A.r(Object.keys(this.a),t.s)
return s},
bX(){var s,r,q,p,o,n=this
if(n.b==null)return n.c
s=A.aa(t.N,t.z)
r=n.aa()
for(q=0;p=r.length,q<p;++q){o=r[q]
s.j(0,o,n.k(0,o))}if(p===0)B.b.B(r,"")
else B.b.dj(r)
n.a=n.b=null
return n.c=s},
cY(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.h3(this.a[a])
return this.b[a]=s}}
A.dZ.prototype={
gp(a){return this.a.gp(0)},
P(a,b){var s=this.a
if(s.b==null)s=s.gN().P(0,b)
else{s=s.aa()
if(!(b>=0&&b<s.length))return A.H(s,b)
s=s[b]}return s},
gu(a){var s=this.a
if(s.b==null){s=s.gN()
s=s.gu(s)}else{s=s.aa()
s=new J.b3(s,s.length,A.a8(s).h("b3<1>"))}return s},
F(a,b){return this.a.A(b)}}
A.cR.prototype={}
A.cV.prototype={}
A.c1.prototype={
i(a){var s=A.cW(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.de.prototype={
i(a){return"Cyclic error in JSON stringify"}}
A.eG.prototype={
b8(a,b){var s=A.lE(a,this.gdk().a)
return s},
dl(a,b){var s=A.kK(a,this.gdm().b,null)
return s},
gdm(){return B.f5},
gdk(){return B.f4}}
A.eI.prototype={}
A.eH.prototype={}
A.fT.prototype={
ci(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.f.a0(a,r,q)
r=q+1
o=A.ac(92)
s.a+=o
o=A.ac(117)
s.a+=o
o=A.ac(100)
s.a+=o
o=p>>>8&15
o=A.ac(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.ac(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.ac(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.f.a0(a,r,q)
r=q+1
o=A.ac(92)
s.a+=o
switch(p){case 8:o=A.ac(98)
s.a+=o
break
case 9:o=A.ac(116)
s.a+=o
break
case 10:o=A.ac(110)
s.a+=o
break
case 12:o=A.ac(102)
s.a+=o
break
case 13:o=A.ac(114)
s.a+=o
break
default:o=A.ac(117)
s.a+=o
o=A.ac(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.ac(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.ac(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.f.a0(a,r,q)
r=q+1
o=A.ac(92)
s.a+=o
o=A.ac(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.f.a0(a,r,m)},
aN(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.p(new A.de(a,null))}B.b.B(s,a)},
aJ(a){var s,r,q,p,o=this
if(o.cg(a))return
o.aN(a)
try{s=o.b.$1(a)
if(!o.cg(s)){q=A.iB(a,null,o.gbK())
throw A.p(q)}q=o.a
if(0>=q.length)return A.H(q,-1)
q.pop()}catch(p){r=A.aP(p)
q=A.iB(a,r,o.gbK())
throw A.p(q)}},
cg(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.aM.i(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.ci(a)
s.a+='"'
return!0}else if(t.c.b(a)){q.aN(a)
q.dP(a)
s=q.a
if(0>=s.length)return A.H(s,-1)
s.pop()
return!0}else if(t.I.b(a)){q.aN(a)
r=q.dQ(a)
s=q.a
if(0>=s.length)return A.H(s,-1)
s.pop()
return r}else return!1},
dP(a){var s,r,q=this.c
q.a+="["
s=J.hl(a)
if(s.gc9(a)){this.aJ(s.k(a,0))
for(r=1;r<s.gp(a);++r){q.a+=","
this.aJ(s.k(a,r))}}q.a+="]"},
dQ(a){var s,r,q,p,o,n,m=this,l={}
if(a.gY(a)){m.c.a+="{}"
return!0}s=a.gp(a)*2
r=A.iE(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.T(0,new A.fU(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.ci(A.y(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.H(r,n)
m.aJ(r[n])}p.a+="}"
return!0}}
A.fU.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.b.j(s,r.a++,a)
B.b.j(s,r.a++,b)},
$S:12}
A.fS.prototype={
gbK(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.fD.prototype={
i(a){return this.M()}}
A.N.prototype={
ga8(){return A.kq(this)}}
A.cN.prototype={
i(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.cW(s)
return"Assertion failed"}}
A.aM.prototype={}
A.aG.prototype={
gaS(){return"Invalid argument"+(!this.a?"(s)":"")},
gaR(){return""},
i(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.A(p),n=s.gaS()+q+o
if(!s.a)return n
return n+s.gaR()+": "+A.cW(s.gbi())},
gbi(){return this.b}}
A.cd.prototype={
gbi(){return A.j4(this.b)},
gaS(){return"RangeError"},
gaR(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.A(q):""
else if(q==null)s=": Not greater than or equal to "+A.A(r)
else if(q>r)s=": Not in inclusive range "+A.A(r)+".."+A.A(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.A(r)
return s}}
A.d8.prototype={
gbi(){return A.M(this.b)},
gaS(){return"RangeError"},
gaR(){if(A.M(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gp(a){return this.f}}
A.cl.prototype={
i(a){return"Unsupported operation: "+this.a}}
A.dM.prototype={
i(a){return"UnimplementedError: "+this.a}}
A.bc.prototype={
i(a){return"Bad state: "+this.a}}
A.cU.prototype={
i(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cW(s)+"."}}
A.dt.prototype={
i(a){return"Out of Memory"},
ga8(){return null},
$iN:1}
A.cj.prototype={
i(a){return"Stack Overflow"},
ga8(){return null},
$iN:1}
A.fG.prototype={
i(a){return"Exception: "+this.a}}
A.ez.prototype={
i(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.b
if(typeof q=="string"){if(q.length>78)q=B.f.a0(q,0,75)+"..."
return r+"\n"+q}else return r}}
A.i.prototype={
Z(a,b,c){var s=A.w(this)
return A.eO(this,s.v(c).h("1(i.E)").a(b),s.h("i.E"),c)},
bm(a,b){var s=A.w(this)
return new A.ah(this,s.h("R(i.E)").a(b),s.h("ah<i.E>"))},
C(a,b){var s,r,q=this.gu(this)
if(!q.m())return""
s=J.E(q.gt())
if(!q.m())return s
if(b.length===0){r=s
do r+=J.E(q.gt())
while(q.m())}else{r=s
do r=r+b+J.E(q.gt())
while(q.m())}return r.charCodeAt(0)==0?r:r},
cf(a,b){var s=A.c6(this,A.w(this).h("i.E"))
s.$flags=1
return s},
gp(a){var s,r=this.gu(this)
for(s=0;r.m();)++s
return s},
P(a,b){var s,r
A.ks(b,"index")
s=this.gu(this)
for(r=b;s.m();){if(r===0)return s.gt();--r}throw A.p(A.iy(b,b-r,this,"index"))},
i(a){return A.kh(this,"(",")")}}
A.C.prototype={
i(a){return"MapEntry("+A.A(this.a)+": "+A.A(this.b)+")"}}
A.ab.prototype={
gD(a){return A.v.prototype.gD.call(this,0)},
i(a){return"null"}}
A.v.prototype={$iv:1,
E(a,b){return this===b},
gD(a){return A.dw(this)},
i(a){return"Instance of '"+A.dx(this)+"'"},
gH(a){return A.bJ(this)},
toString(){return this.i(this)}}
A.e3.prototype={
i(a){return""},
$iaY:1}
A.bB.prototype={
gp(a){return this.a.length},
i(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$iky:1}
A.cX.prototype={
i(a){return"Expando:null"}}
A.e8.prototype={
gdN(){var s=A.az(A.e(A.e(v.G.window).localStorage).getItem("auth.token"))
if(s==null||s.length===0)return null
return s}}
A.em.prototype={
d6(){if(this.f)return
this.f=!0
A.hA(new A.ew(this))},
cW(){var s,r,q,p,o,n,m,l,k,j=this,i=j.b
if(i==null)return
s=j.a
r=A.iR(s)
q=j.d
p=A.aa(t.N,t.k)
o=j.c
n=A.M(A.e(s.childNodes).length)>0?A.V(A.e(s.childNodes).item(0)):null
if(o!=null&&n!=null&&j.r){j.b_(n,i,p,o,s,"0",q)
while(A.M(A.e(s.childNodes).length)>1){m=A.V(A.e(s.childNodes).item(A.M(A.e(s.childNodes).length)-1))
if(m!=null)A.e(s.removeChild(m))
else break}}else{l=j.U(i,"0",q,p)
if(n!=null){A.e(s.replaceChild(l,n))
while(A.M(A.e(s.childNodes).length)>1){m=A.V(A.e(s.childNodes).item(A.M(A.e(s.childNodes).length)-1))
if(m!=null)A.e(s.removeChild(m))
else break}}else A.e(s.appendChild(l))}j.c=i
j.bQ(r,s)
for(s=new A.L(q,A.w(q).h("L<1,2>")).gu(0);s.m();){k=s.d
if(!p.A(k.a))j.aw(k.b)}j.d=p
j.r=!0},
U(a,b,c,d){var s=this,r=t.A
r.a(c)
r.a(d)
A:{if(a instanceof A.aR){r=A.e(A.e(v.G.document).createTextNode(a.a))
break A}if(a instanceof A.b7){r=s.cJ(a.a,b,c,d)
break A}if(a instanceof A.aq){r=s.cI(a.a,a.b,a.c,b,c,d)
break A}if(a instanceof A.X){r=s.aq(a,b,c,d)
break A}if(a instanceof A.b6){r=s.aq(a.a,b,c,d)
break A}r=A.bq(A.dO("Unsupported FlintNode type: "+A.bJ(a).i(0)))}return r},
cJ(a,b,c,d){var s,r,q
t.U.a(a)
s=t.A
s.a(c)
s.a(d)
r=A.e(A.e(v.G.document).createElement("flint-fragment"))
r.setAttribute("style","display: contents;")
for(s=b+".",q=0;q<a.length;++q)A.e(r.appendChild(this.U(a[q],s+q,c,d)))
return r},
cI(a,b,c,d,e,f){var s,r,q,p
t.G.a(b)
t.U.a(c)
s=t.A
s.a(e)
s.a(f)
r=this.cH(a)
if(a==="select"){s=b.k(0,"value")
q=s==null?null:J.E(s)}else q=null
this.cw(r,b)
for(s=d+".",p=0;p<c.length;++p)A.e(r.appendChild(this.U(c[p],s+p,e,f)))
if(q!=null)r.value=q
return r},
cH(a){if(B.jH.F(0,a))return A.e(A.e(v.G.document).createElementNS("http://www.w3.org/2000/svg",a))
return A.e(A.e(v.G.document).createElement(a))},
cE(a,b){return b},
aq(a,b,c,d){var s,r,q,p,o,n,m=this
t.dH.a(a)
s=t.A
s.a(c)
s.a(d)
r=m.cE(a,b)
q=c.k(0,r)
s=q!=null
if(s){p=q.a
if(p instanceof A.U)if(a instanceof A.U)if(A.bJ(p)===A.bJ(a))t.eh.a(q.a).ga1()}o=s&&A.bJ(q.a)===A.bJ(a)&&q.a.gaI()&&a.gaI()
n=o?q:new A.co(a,A.e(A.e(v.G.document).createElement("flint-component")),A.aa(t.N,t.k))
if(s&&!o)m.aw(q)
d.j(0,r,n)
if(o)n.a.ao(a)
n.a.b3(new A.eq(m,n))
m.bP(n)
s=m.r&&o
p=n.a
if(s)p.af()
else A.hA(p.gaB())
return n.b},
d5(a){if(a.e)return
a.e=!0
A.hA(new A.ev(this,a))},
bP(a){var s,r,q,p,o,n=this,m=a.d,l=A.aa(t.N,t.k),k=a.b,j=A.iR(k)
a.a.ba()
k.setAttribute("style","display: contents;")
s=n.bJ(a.a.O())
r=a.c
q=A.M(A.e(k.childNodes).length)>0?A.V(A.e(k.childNodes).item(0)):null
if(r!=null&&q!=null&&a.f){n.b_(q,s,l,r,k,"c",m)
while(A.M(A.e(k.childNodes).length)>1){p=A.V(A.e(k.childNodes).item(A.M(A.e(k.childNodes).length)-1))
if(p!=null)A.e(k.removeChild(p))
else break}}else{k.textContent=""
A.e(k.appendChild(n.U(s,"c",m,l)))}a.c=s
n.bQ(j,k)
for(k=new A.L(m,A.w(m).h("L<1,2>")).gu(0);k.m();){o=k.d
if(!l.A(o.a))n.aw(o.b)}a.sdi(l)
a.f=!0},
b_(a,b,c,d,e,f,g){var s,r,q,p,o,n,m=this,l=t.A
l.a(g)
l.a(c)
if(d instanceof A.aR&&b instanceof A.aR){l=b.a
if(d.a!==l)a.textContent=l
return a}if(d instanceof A.b7&&b instanceof A.b7){l=A.y(a.tagName)
if(l.toLowerCase()==="flint-fragment"){m.bM(a,d.a,b.a,f,g,c)
return a}}if(d instanceof A.aq&&b instanceof A.aq){l=A.y(a.tagName)
s=b.a
if(l.toLowerCase()===s.toLowerCase()){l=b.b
m.cX(a,d.b,l)
m.bM(a,d.c,b.c,f,g,c)
if(s==="select"){l=l.k(0,"value")
r=l==null?null:J.E(l)
if(r!=null&&A.y(a.value)!==r)a.value=r}return a}}q=m.ab(d)
p=m.ab(b)
if(q!=null&&p!=null){o=m.aq(p,f,g,c)
if(o!==a)A.e(e.replaceChild(o,a))
return o}n=m.U(b,f,g,c)
A.e(e.replaceChild(n,a))
return n},
ab(a){if(a instanceof A.X)return a
if(a instanceof A.b6)return a.a
return null},
bM(a,b,c,d,e,f){var s,r,q,p,o,n,m,l=this,k=t.U
k.a(b)
k.a(c)
k=t.A
k.a(e)
k.a(f)
if(B.b.az(b,new A.es(l))||B.b.az(c,new A.et(l))){l.cZ(a,b,c,d,e,f)
return}s=Math.min(b.length,c.length)
r=A.M(A.e(a.childNodes).length)
for(k=d+".",q=0;q<s;++q){p=k+q
if(q<r){o=A.V(A.e(a.childNodes).item(q))
if(o!=null){if(!(q<b.length))return A.H(b,q)
n=b[q]
if(!(q<c.length))return A.H(c,q)
l.b_(o,c[q],f,n,a,p,e)}}else{if(!(q<c.length))return A.H(c,q)
A.e(a.appendChild(l.U(c[q],p,e,f)))}}n=c.length
q=b.length
if(n>q)for(;q<c.length;++q)A.e(a.appendChild(l.U(c[q],k+q,e,f)))
else if(q>n)while(A.M(A.e(a.childNodes).length)>c.length){m=A.V(A.e(a.childNodes).item(A.M(A.e(a.childNodes).length)-1))
if(m!=null)A.e(a.removeChild(m))
else break}},
cZ(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k=t.U
k.a(b)
k.a(c)
k=t.A
k.a(e)
k.a(f)
s=A.r([],t.eO)
for(k=d+".",r=0;r<c.length;++r){q=k+r
p=c[r]
o=this.ab(p)
if(o!=null)B.b.B(s,this.aq(o,q,e,f))
else B.b.B(s,this.U(p,q,e,f))}for(r=0;r<s.length;++r){n=s[r]
m=r<A.M(A.e(a.childNodes).length)?A.V(A.e(a.childNodes).item(r)):null
if(m!==n)if(m!=null)A.e(a.insertBefore(n,m))
else A.e(a.appendChild(n))}while(A.M(A.e(a.childNodes).length)>s.length){l=A.V(A.e(a.childNodes).item(A.M(A.e(a.childNodes).length)-1))
if(l!=null)A.e(a.removeChild(l))
else break}},
cX(a,b,c){var s,r,q,p,o=t.G
o.a(b)
o.a(c)
for(o=b.gJ(),o=o.gu(o);o.m();){s=o.gt()
r=s.a
q=s.b
if(q==null||J.a1(q,!1))continue
if(!c.A(r)||c.k(0,r)==null||J.a1(c.k(0,r),!1))this.d2(a,r,q)}for(o=c.gJ(),o=o.gu(o);o.m();){s=o.gt()
r=s.a
p=s.b
if(p==null||J.a1(p,!1))continue
if(!J.a1(b.k(0,r),p))this.bx(a,r,p)}},
d2(a,b,c){var s
if(b==="_flintStyleCss"||b==="_flintMediaController"||b==="_flintCanvasController"||b==="_flintThreeSceneController")return
if(b==="className"){a.className=""
return}if(b==="style"){a.removeAttribute("style")
return}if(B.f.L(b,"on")){s=$.hF()
A.hL(a)
s=s.a.get(a)
if(s!=null)J.k_(s,B.f.br(b,2).toLowerCase())
return}if(b==="value"){a.value=""
a.value=""
a.value=""
return}if(b==="checked"){a.checked=!1
a.removeAttribute("checked")
return}a.removeAttribute(b)},
bx(a,b,c){var s,r=this
if(b==="_flintStyleCss"){r.d_(J.E(c))
return}if(b==="_flintMediaController")return
if(b==="_flintCanvasController")return
if(b==="_flintThreeSceneController")return
if(b==="className"){a.className=J.E(c)
return}if(b==="style"){r.cz(a,c)
return}if(r.cu(a,b,c))return
if(r.cv(a,b,c))return
if(B.f.L(b,"on")&&t.Z.b(c)){r.cT(a,B.f.br(b,2).toLowerCase(),c)
return}s=J.ao(c)
if(s.E(c,!0)){a.setAttribute(b,"")
return}a.setAttribute(b,s.i(c))},
cw(a,b){t.G.a(b).T(0,new A.en(this,a))},
bQ(a,b){if(a==null)return
if(!a.cc(b))A.hA(new A.eu(a,b))},
aw(a){var s
for(s=a.d,s=new A.bb(s,s.r,s.e,A.w(s).h("bb<2>"));s.m();)this.aw(s.d)
a.a.bn()},
cu(a,b,c){var s,r
if(b==="value"){s=J.E(c)
if(A.y(a.value)!==s)a.value=s
return!0}if(b==="checked"){r=J.ao(c)
a.checked=r.E(c,!0)
if(r.E(c,!0))a.setAttribute(b,"")
return!0}return!1},
cv(a,b,c){var s
if(b==="muted"){s=J.ao(c)
a.muted=s.E(c,!0)
if(s.E(c,!0))a.setAttribute(b,"")
return!0}if(b==="controls"){s=J.ao(c)
a.controls=s.E(c,!0)
if(s.E(c,!0))a.setAttribute(b,"")
return!0}if(b==="autoplay"){s=J.ao(c)
a.autoplay=s.E(c,!0)
if(s.E(c,!0))a.setAttribute(b,"")
return!0}if(b==="loop"){s=J.ao(c)
a.loop=s.E(c,!0)
if(s.E(c,!0))a.setAttribute(b,"")
return!0}if(b==="playsinline"){s=J.ao(c)
a.playsInline=s.E(c,!0)
if(s.E(c,!0))a.setAttribute(b,"")
return!0}return!1},
d_(a){var s,r,q,p
if(B.f.I(a).length===0)return
s="flint-style-"+B.f.gD(a)
r=this.e
if(r.F(0,s))return
r.B(0,s)
r=v.G
q=A.V(A.e(r.document).querySelector("head"))
if(q==null)return
p=A.e(A.e(r.document).createElement("style"))
p.setAttribute("data-flint-style-id",s)
p.textContent=a
A.e(q.appendChild(p))},
cz(a,b){var s,r
if(typeof b=="string"){a.setAttribute("style",b)
return}if(t.G.b(b)){s=b.gJ().bm(0,new A.eo())
r=s.$ti
a.setAttribute("style",new A.a7(s,r.h("d(1)").a(new A.ep()),r.h("a7<1,d>")).C(0,"; "))}},
cT(a,b,c){var s,r,q,p=$.hF()
A.hL(a)
s=p.a
r=s.get(a)
if(r==null){r=A.aa(t.N,t.Z)
p.$ti.h("1?").a(r)
s.set(a,r)}q=r.A(b)
r.j(0,b,c)
if(!q)a.addEventListener(b,A.h6(new A.er(a,b)))},
bJ(a){var s
if(a instanceof A.z)return a
if(a instanceof A.X)return new A.b6(a)
s=a==null?null:J.E(a)
return new A.aR(s==null?"":s)}}
A.ew.prototype={
$0(){var s=this.a
s.f=!1
s.cW()},
$S:0}
A.eq.prototype={
$0(){return this.a.d5(this.b)},
$S:0}
A.ev.prototype={
$0(){var s=this.b
s.e=!1
this.a.bP(s)
if(s.f)s.a.af()},
$S:0}
A.es.prototype={
$1(a){this.a.ab(t.w.a(a))
return!1},
$S:13}
A.et.prototype={
$1(a){this.a.ab(t.w.a(a))
return!1},
$S:13}
A.en.prototype={
$2(a,b){A.y(a)
if(b==null||J.a1(b,!1))return
this.a.bx(this.b,a,b)},
$S:32}
A.eu.prototype={
$0(){return this.a.cc(this.b)},
$S:0}
A.eo.prototype={
$1(a){return t.d.a(a).b!=null},
$S:5}
A.ep.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.A(a.b)},
$S:4}
A.er.prototype={
$1(a){var s,r,q
A.e(a)
s=$.hF()
r=this.a
A.hL(r)
r=s.a.get(r)
q=r==null?null:J.jV(r,this.b)
if(q!=null)if(t.M.b(q))q.$0()
else q.$1(a)},
$S:8}
A.co.prototype={
sdi(a){this.d=t.A.a(a)}}
A.dQ.prototype={
cc(a){var s,r,q=this,p=q.cN(a)
if(p==null)return!1
s=A.y(p.tagName).toLowerCase()
if(s==="input"){r=q.b
if(A.y(p.value)!==r)p.value=r
p.focus()
q.bR(p)
return!0}if(s==="textarea"){r=q.b
if(A.y(p.value)!==r)p.value=r
p.focus()
q.bR(p)
return!0}return!1},
cN(a){var s,r,q,p,o,n=this,m=n.cO(a)
if(m!=null)return m
s=n.c
if(s!=null){r=A.V(A.e(v.G.document).getElementById(s))
if(r!=null&&A.e4(a.contains(r))&&n.bF(r))return r}q=A.e(a.querySelectorAll(n.a))
for(s=t.m,p=0;p<A.M(q.length);++p){o=A.V(q.item(p))
if(s.b(o)&&n.bF(o))return o}return null},
cO(a){var s,r,q,p,o,n,m=null,l=this.f
if(l==null||l.length===0)return m
for(s=l.length,r=a,q=0;q<l.length;l.length===s||(0,A.hE)(l),++q,r=n){p=l[q]
o=A.e(r.childNodes)
if(p<0||p>=A.M(o.length))return m
n=A.V(o.item(p))
if(n==null)return m}s=this.bG(r,!0)
if(s)return r
return m},
bG(a,b){var s,r,q,p=this,o=A.y(a.tagName).toLowerCase()
if(o!==p.a)return!1
if(o==="input"){s=p.e
if(s!=null&&A.y(a.type)!==s)return!1
s=p.d
r=s==null
if(!r&&A.y(a.name)===s)return!0
s=p.c
q=s==null
if(!q&&A.y(a.id)===s)return!0
return b&&r&&q}if(o==="textarea"){s=p.d
r=s==null
if(!r&&A.y(a.name)===s)return!0
s=p.c
q=s==null
if(!q&&A.y(a.id)===s)return!0
return b&&r&&q}return!1},
bF(a){return this.bG(a,!1)},
bR(a){var s,r,q=this.r,p=this.w
if(q==null||p==null)return
try{s=A.y(a.tagName).toLowerCase()
if(J.a1(s,"input"))a.setSelectionRange(q,p)
else if(J.a1(s,"textarea"))a.setSelectionRange(q,p)}catch(r){}}}
A.X.prototype={
gaI(){return!1},
K(a){var s
t.M.a(a).$0()
s=this.b
if(s!=null)s.$0()},
ba(){if(this.c)return
this.c=!0},
X(){},
af(){},
ao(a){},
bn(){},
b3(a){this.b=t.M.a(a)}}
A.U.prototype={
ga1(){if(!this.f)this.f=!0
return this.e},
gaI(){return!0},
b3(a){this.cm(t.M.a(a))
this.ga1()},
ba(){this.ga1()
this.cn()},
O(){this.ga1()
throw A.p(A.hX(A.bJ(this).i(0)+" must override either build() or createState()."))},
X(){this.ga1()},
af(){this.ga1()},
bn(){},
ao(a){this.d=A.w(this).h("U<U.0>").a(a).d}}
A.hx.prototype={
$1(a){return B.f.I(A.y(a)).length!==0},
$S:3}
A.ht.prototype={
$1(a){A.az(a)
return a!=null&&B.f.I(a).length!==0},
$S:18}
A.hu.prototype={
$1(a){A.az(a)
a.toString
return B.f.I(a)},
$S:38}
A.hC.prototype={
$1(a){t.d.a(a)
return a.b!=null&&a.a!=="_cssText"},
$S:5}
A.hD.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.A(a.b)},
$S:4}
A.h8.prototype={
$1(a){t.dv.a(a)
return a.a+":"+A.hB(a.b.S())},
$S:20}
A.h9.prototype={
$1(a){t.ce.a(a)
return a.a.c+":"+A.hB(a.b.S())},
$S:21}
A.ha.prototype={
$1(a){t.ah.a(a)
return a.a.b+":"+A.hB(a.b.S())},
$S:22}
A.hb.prototype={
$1(a){t.d.a(a)
return a.b!=null&&a.a!=="_cssText"},
$S:5}
A.hc.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.A(a.b)+" !important"},
$S:4}
A.z.prototype={}
A.aR.prototype={}
A.b7.prototype={}
A.aq.prototype={}
A.b6.prototype={}
A.bT.prototype={}
A.d_.prototype={}
A.hi.prototype={
$2(a,b){var s=0,r=A.jf(t.H),q,p=this,o,n,m,l,k,j
var $async$$2=A.jk(function(c,d){if(c===1)return A.j5(d,r)
for(;;)switch(s){case 0:j=new A.d_()
for(o=p.c,n=0;!1;++n)o[n].$1(j)
o=p.a
m=o.a
m=m==null?null:m.dX(a.a,m.gdU())
if(m==null){m=p.d.k(0,a.a)
l=m}else l=m
s=l==null?3:4
break
case 3:m=new A.Y($.Q,t.fl)
m.a=8
s=5
return A.i3(m,$async$$2)
case 5:l=d
case 4:if(b!==o.b){s=1
break}if(l==null)throw A.p(A.aZ('Flint page "'+a.a+'" was not registered.'))
k=l.$1(a.b)
if(k==null)k=p.f.$1(a.a)
o=p.r
o.b=o.bJ(k)
o.d6()
case 1:return A.j6(q,r)}})
return A.j7($async$$2,r)},
$S:23}
A.hh.prototype={
$0(){var s=0,r=A.jf(t.H),q,p=2,o=[],n=this,m,l,k,j,i,h
var $async$$0=A.jk(function(a,b){if(a===1){o.push(b)
s=p}for(;;)switch(s){case 0:j=n.a
i=++j.b
p=4
s=7
return A.i3(A.ld(n.b),$async$$0)
case 7:m=b
if(!J.a1(i,j.b)){s=1
break}n.c.setAttribute("data-flint-page",B.S.dl(m.a,null))
if(m.b!=null&&m.b.length!==0){j=A.e(v.G.document)
l=m.b
l.toString
j.title=l}s=8
return A.i3(n.d.$2(A.iw(m.a),i),$async$$0)
case 8:p=2
s=6
break
case 4:p=3
h=o.pop()
j=v.G
A.e(A.e(j.window).location).assign(A.y(A.e(A.e(j.window).location).pathname)+A.y(A.e(A.e(j.window).location).search))
s=6
break
case 3:s=2
break
case 6:case 1:return A.j6(q,r)
case 2:return A.j5(o.at(-1),r)}})
return A.j7($async$$0,r)},
$S:24}
A.hf.prototype={
$1(a){A.e(a)
this.a.$0()},
$S:8}
A.hg.prototype={
$1(a){A.e(a)
this.a.$0()},
$S:8}
A.h0.prototype={
$2(a,b){return new A.C(J.E(a),b,t.t)},
$S:11}
A.h4.prototype={
$1(a){var s,r,q,p,o,n,m,l=this,k=l.a
if(A.M(k.status)<200||A.M(k.status)>=300){l.b.b5(new A.bc("HTTP "+A.M(k.status)))
return}try{r=A.y(k.responseText)
q=A.e(A.e(v.G.document).createElement("div"))
q.innerHTML=r
p=A.V(q.querySelector(l.c))
if(p==null)p=A.V(q.querySelector("[data-flint-page]"))
o=p==null?null:A.az(p.getAttribute("data-flint-page"))
if(o==null||B.f.I(o).length===0)A.bq(A.aZ("Missing data-flint-page payload in fetched page."))
n=B.S.b8(o,null)
if(!t.P.b(n))A.bq(A.aZ("Invalid fetched Flint page payload."))
l.b.b4(new A.cq(n,A.lV(r)))}catch(m){s=A.aP(m)
l.b.b5(s)}},
$S:7}
A.h5.prototype={
$1(a){this.a.b5(new A.bc("Navigation request failed."))},
$S:7}
A.cq.prototype={}
A.dB.prototype={
dH(a){this.$ti.h("~(1)").a(a)
this.b.B(0,a)
return new A.fh(this,a)},
cb(){var s,r,q
for(s=A.iF(this.b,!0,this.$ti.h("~(1)")),r=s.length,q=0;q<r;++q)s[q].$1(this.a)}}
A.fh.prototype={
$0(){return this.a.b.a_(0,this.b)},
$S:0}
A.bA.prototype={
gaI(){return!0},
O(){var s=this.y.a
return this.z.$1(s)},
X(){this.bz()},
af(){this.bz()},
ao(a){var s=this.$ti
s.a(a)
this.y=a.y
this.z=s.h("v?(1)").a(a.z)},
bn(){var s=this.as
if(s!=null)s.$0()
this.Q=this.as=null},
bz(){var s,r=this
if(r.Q===r.y)return
s=r.as
if(s!=null)s.$0()
s=r.y
r.Q=s
r.as=s.dH(new A.fg(r))}}
A.fg.prototype={
$1(a){var s=this.a
s.$ti.c.a(a)
s.K(new A.ff())},
$S(){return this.a.$ti.h("~(1)")}}
A.ff.prototype={
$0(){},
$S:0}
A.bN.prototype={
dJ(a){var s=A.az(A.e(A.e(v.G.window).localStorage).getItem(a))
if(s==null||s.length===0)return null
return B.S.b8(s,null)},
bl(a){var s=this.dJ(a)
if(t.P.b(s))return s
if(t.I.b(s))return s.bj(0,new A.ec(),t.N,t.z)
return B.aR}}
A.ec.prototype={
$2(a,b){return new A.C(J.E(a),b,t.t)},
$S:11}
A.dh.prototype={}
A.dP.prototype={}
A.c.prototype={
i(a){return this.a}}
A.m.prototype={
S(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6=this,e7=null,e8=e6.a
e8=e8==null?e7:e8.n()
s=e6.b
s=s==null?e7:s.n()
r=A.l(e6.c,!1)
q=A.l(e6.d,!1)
p=A.l(e6.e,!1)
o=A.l(e6.f,!1)
n=A.l(e6.r,!1)
m=A.l(e6.w,!1)
l=e6.x
l=l==null?e7:l.c
k=A.l(e6.y,!1)
j=e6.z
j=j==null?e7:j.c
i=A.l(e6.Q,!0)
h=e6.as
h=h==null?e7:h.c
g=A.l(e6.at,!0)
f=e6.ax
f=f==null?e7:f.c
e=A.l(e6.ay,!0)
d=A.l(e6.ch,!0)
c=A.l(e6.CW,!0)
b=A.l(e6.cx,!1)
a=A.l(e6.cy,!0)
a0=A.l(e6.db,!0)
a1=e6.dx
a1=a1==null?e7:a1.c
a2=A.l(e6.dy,!1)
a3=A.l(e6.fr,!1)
a4=A.l(e6.fx,!1)
a5=A.l(e6.fy,!1)
a6=A.l(e6.id,!0)
a7=A.l(e6.k1,!0)
a8=A.l(e6.k2,!0)
a9=A.l(e6.k3,!0)
b0=A.l(e6.k4,!0)
b1=e6.ok
b2=A.l(b1,!0)
b3=A.lN(b1)
b1=A.lD(b1)
b4=A.l(e6.p1,!0)
b5=A.l(e6.p2,!0)
b6=A.l(e6.p3,!0)
b7=A.l(e6.p4,!0)
b8=A.l(e6.R8,!0)
b9=A.l(e6.RG,!0)
c0=A.l(e6.rx,!1)
c1=A.l(e6.ry,!0)
c2=A.l(e6.to,!0)
c3=A.l(e6.x1,!1)
c4=A.l(e6.x2,!1)
c5=e6.xr==null?e7:"center"
c6=A.l(e6.y1,!0)
c7=A.l(e6.y2,!0)
c8=A.l(e6.bb,!0)
c9=A.l(e6.bc,!0)
d0=A.l(e6.c0,!0)
d1=A.l(e6.c1,!0)
d2=A.l(e6.ag,!0)
d3=A.l(e6.c2,!0)
d4=A.l(e6.ah,!1)
d5=A.l(e6.bg,!0)
d6=A.l(e6.bh,!0)
d7=A.l(e6.ai,!1)
d8=e6.aj
if(d8!=null)d8=d8.n()
else d8=e7
d9=e6.bd
d9=d9==null?e7:d9.n()
if(d9==null)d9=e7
e0=e6.be
e0=e0==null?e7:e0.n()
if(e0==null)e0=e7
e1=A.l(e6.c3,!0)
e2=A.l(e6.bf,!0)
e3=e6.ak
e3=e3 instanceof A.a2?e3.n():A.l(e3,!1)
e4=t.N
e5=t.X
e5=A.aW(A.lY(A.aJ(["padding",e8,"margin",s,"width",r,"height",q,"min-width",p,"max-width",o,"min-height",n,"max-height",m,"display",l,"gap",k,"align-items",j,"justify-items",i,"justify-content",h,"flex",g,"flex-direction",f,"flex-wrap",e,"flex-grow",d,"flex-shrink",c,"flex-basis",b,"grid-template-columns",a,"grid-template-rows",a0,"position",a1,"top",a2,"right",a3,"bottom",a4,"left",a5,"z-index",e6.go,"overflow",a6,"overflow-x",a7,"overflow-y",a8,"box-sizing",a9,"scroll-behavior",b0,"scrollbar-display",b2,"scrollbar-width",b3,"-ms-overflow-style",b1,"aspect-ratio",b4,"object-fit",b5,"transform",b6,"backdrop-filter",b7,"mask-image",b8,"font-family",b9,"font-size",c0,"font-weight",c1,"line-height",c2,"letter-spacing",c3,"color",c4,"text-align",c5,"text-transform",c6,"text-decoration",c7,"text-overflow",c8,"white-space",c9,"word-break",d0,"overflow-wrap",d1,"cursor",d2,"resize",d3,"background",d4,"background-clip",d5,"-webkit-background-clip",d6,"border-radius",d7,"border",d8,"border-top",d9,"border-right",null,"border-bottom",e0,"border-left",null,"border-collapse",e1,"outline",e2,"box-shadow",e3,"opacity",e6.al,"transition",A.l(e6.am,!0),"animation",A.l(e6.c4,!0),"will-change",A.l(e6.c5,!0)],e4,e5)),e4,e5)
e4=e6.aH
if(e4!=null)e5.G(0,e4)
return e5},
gc_(){var s=this,r=A.aa(t.q,t.x),q=s.a4
if(q!=null)r.j(0,B.b9,q)
q=s.a5
if(q!=null)r.j(0,B.ba,q)
q=s.a6
if(q!=null)r.j(0,B.b7,q)
q=s.a7
if(q!=null)r.j(0,B.b8,q)
return r},
gbq(){var s=this,r=A.aa(t.N,t.x),q=s.an
if(q!=null)r.j(0,":hover",q)
q=s.aC
if(q!=null)r.j(0,":focus",q)
q=s.aD
if(q!=null)r.j(0,":focus-visible",q)
q=s.aE
if(q!=null)r.j(0,":active",q)
return r},
gcd(){var s=A.aa(t.W,t.x),r=this.aF
if(r!=null)s.j(0,B.O,r)
r=this.aG
if(r!=null)s.j(0,B.z,r)
return s},
V(e6){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5=this
if(e6==null)return e5
s=e6.a
if(s==null)s=e5.a
r=e6.b
if(r==null)r=e5.b
q=e6.c
if(q==null)q=e5.c
p=e6.d
if(p==null)p=e5.d
o=e6.e
if(o==null)o=e5.e
n=e6.f
if(n==null)n=e5.f
m=e6.r
if(m==null)m=e5.r
l=e6.w
if(l==null)l=e5.w
k=e6.x
if(k==null)k=e5.x
j=e6.y
if(j==null)j=e5.y
i=e6.z
if(i==null)i=e5.z
h=e6.as
if(h==null)h=e5.as
g=e6.ax
if(g==null)g=e5.ax
f=e6.ay
if(f==null)f=e5.ay
e=e6.CW
if(e==null)e=e5.CW
d=e6.cy
if(d==null)d=e5.cy
c=e6.dx
if(c==null)c=e5.dx
b=e6.dy
if(b==null)b=e5.dy
a=e6.fr
if(a==null)a=e5.fr
a0=e6.fx
if(a0==null)a0=e5.fx
a1=e6.fy
if(a1==null)a1=e5.fy
a2=e6.go
if(a2==null)a2=e5.go
a3=e6.id
if(a3==null)a3=e5.id
a4=e6.k1
if(a4==null)a4=e5.k1
a5=e6.k3
if(a5==null)a5=e5.k3
a6=e6.k4
if(a6==null)a6=e5.k4
a7=e6.p2
if(a7==null)a7=e5.p2
a8=e6.p3
if(a8==null)a8=e5.p3
a9=e6.p4
if(a9==null)a9=e5.p4
b0=e6.RG
if(b0==null)b0=e5.RG
b1=e6.rx
if(b1==null)b1=e5.rx
b2=e6.ry
if(b2==null)b2=e5.ry
b3=e6.to
if(b3==null)b3=e5.to
b4=e6.x1
if(b4==null)b4=e5.x1
b5=e6.x2
if(b5==null)b5=e5.x2
b6=e6.xr
if(b6==null)b6=e5.xr
b7=e6.y2
if(b7==null)b7=e5.y2
b8=e6.bb
if(b8==null)b8=e5.bb
b9=e6.bc
if(b9==null)b9=e5.bc
c0=e6.ag
if(c0==null)c0=e5.ag
c1=e6.ah
if(c1==null)c1=e5.ah
c2=e6.ai
if(c2==null)c2=e5.ai
c3=e6.aj
if(c3==null)c3=e5.aj
c4=e6.bd
if(c4==null)c4=e5.bd
c5=e6.be
if(c5==null)c5=e5.be
c6=e6.bf
if(c6==null)c6=e5.bf
c7=e6.ak
if(c7==null)c7=e5.ak
c8=e6.al
if(c8==null)c8=e5.al
c9=e6.bg
if(c9==null)c9=e5.bg
d0=e6.bh
if(d0==null)d0=e5.bh
d1=e6.am
if(d1==null)d1=e5.am
d2=e6.an
if(d2!=null){d3=e5.an
if(d3!=null)d2=d3.V(d2)}else d2=e5.an
d3=e6.aC
if(d3==null)d3=e5.aC
d4=e6.aD
if(d4==null)d4=e5.aD
d5=e6.aE
if(d5==null)d5=e5.aE
d6=e6.aF
if(d6==null)d6=e5.aF
d7=e6.aG
if(d7==null)d7=e5.aG
d8=e6.a4
if(d8==null)d8=e5.a4
d9=e6.a5
if(d9==null)d9=e5.a5
e0=e6.a6
if(e0==null)e0=e5.a6
e1=e6.a7
if(e1==null)e1=e5.a7
e2=e5.aH
e3=e2==null
if(e3&&e6.aH==null)e2=null
else{e4=t.N
e4=A.aa(e4,e4)
if(!e3)e4.G(0,e2)
e2=e6.aH
if(e2!=null)e4.G(0,e2)
e2=e4}return A.a(d5,i,e5.c4,e5.p1,a9,c1,c9,c3,c5,e5.c3,e5.dt,e5.dr,e5.ds,c4,a0,a5,e5.dw,b5,c0,e2,d7,e5.dv,k,e5.dA,e5.at,e5.cx,g,e5.ch,e,f,d3,d4,b0,b1,b2,j,e5.du,d,e5.db,p,d2,e5.dB,h,e5.Q,a1,b4,e0,d6,b3,r,e5.R8,l,n,d9,m,o,a7,c8,c6,a3,e5.c1,a4,e5.k2,s,c,c2,e5.c2,a,a6,e5.ok,e5.dz,c7,d8,b6,b7,b8,e5.y1,b,a8,d1,d0,b9,q,e5.c5,e5.c0,e1,a2)}}
A.d3.prototype={
i(a){return this.a}}
A.e9.prototype={
i(a){return this.a}}
A.aT.prototype={
i(a){return this.a}}
A.I.prototype={
n(){var s=A.l(this.a,!1),r=this.b
if(r==null)return s
return s+" "+A.li(r)}}
A.aF.prototype={
M(){return"Breakpoint."+this.b}}
A.dK.prototype={
gb7(){var s,r,q,p,o,n=A.aa(t.N,t.X)
for(s=this.a.gJ(),s=s.gu(s);s.m();){r=s.gt()
q=r.a
q=B.f.I(A.cI(q,".","-"))
p=A.dy("[^a-zA-Z0-9_-]+",!0,!1)
q=A.cI(q,p,"-")
p=A.dy("^-+|-+$",!0,!1)
o=A.cI(q,p,"")
q=o.length===0?"style":o
n.j(0,"--"+q,r.b)}return n}}
A.ar.prototype={
M(){return"FlintThemeMode."+this.b}}
A.b.prototype={
n(){var s="var(--"+A.lI(A.cI(this.a,".","-")),r=this.b
if(r==null)return s+")"
return s+", "+A.l(r,!1)+")"},
i(a){return this.n()}}
A.d0.prototype={
gb2(){var s,r,q,p,o,n=this,m="surface",l="flint-color.surface",k="surfaceMuted",j="flint-color.surfaceMuted",i="surfaceBorder",h="flint-color.surfaceBorder",g="text",f="flint-color.text",e="muted",d="color.mutedText",c="color.navText",b="color.docsText",a="color.surfaceInverse",a0="color.textInverse",a1=t.N,a2=t.X,a3=A.aa(a1,a2)
for(s=n.b,r=s.gJ(),q=r.$ti,r=new A.ad(r.a(),q.h("ad<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.j(0,"color."+p.a,p.b)}for(r=n.c.gJ(),q=r.$ti,r=new A.ad(r.a(),q.h("ad<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.j(0,"space."+p.a,p.b)}for(r=n.d.gJ(),q=r.$ti,r=new A.ad(r.a(),q.h("ad<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.j(0,"radius."+p.a,p.b)}for(r=n.e.gJ(),q=r.$ti,r=new A.ad(r.a(),q.h("ad<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.j(0,"shadow."+p.a,p.b)}for(r=B.fX.gJ(),q=r.$ti,r=new A.ad(r.a(),q.h("ad<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.j(0,"font."+p.a,p.b)}a3.G(0,B.a)
o=A.aa(a1,a2)
if(s.A(m)&&!a3.A(l)){o.j(0,l,s.k(0,m))
o.j(0,"flint-color.panel",s.k(0,m))}if(s.A(k)&&!a3.A(j)){o.j(0,j,s.k(0,k))
o.j(0,"flint-color.panelMuted",s.k(0,k))}if(s.A(i)&&!a3.A(h)){o.j(0,h,s.k(0,i))
o.j(0,"flint-color.line",s.k(0,i))}if(s.A(g)&&!a3.A(f)){o.j(0,f,s.k(0,g))
o.j(0,"flint-color.ink",s.k(0,g))}if(s.A(e)){if(!a3.A(d))o.j(0,d,s.k(0,e))
if(!a3.A(c))o.j(0,c,s.k(0,e))}if(s.A(g)&&!a3.A(b))o.j(0,b,s.k(0,g))
if(s.A(g)&&!a3.A(a)){o.j(0,a,s.k(0,g))
o.j(0,"color.tooltipBackground",s.k(0,g))}if(s.A(m)&&!a3.A(a0)){o.j(0,a0,s.k(0,m))
o.j(0,"color.tooltipText",s.k(0,m))}a1=A.aW(a3,a1,a2)
a1.G(0,o)
return new A.dK(a1)}}
A.ey.prototype={}
A.a6.prototype={
gcl(){var s=this.a
if(typeof s=="number")return A.A(s)+"%"
return J.E(s)}}
A.aL.prototype={
gaA(){var s=this.b,r=A.a8(s),q=r.h("P<1,d>"),p=new A.P(s,r.h("d(1)").a(new A.fl()),q).bs(0,q.h("R(af.E)").a(new A.fm())).C(0,"\n")
if(p.length===0)return""
return"@keyframes "+this.a+" {\n"+p+"\n}"}}
A.fl.prototype={
$1(a){var s
t.fo.a(a)
s=A.ij(a.b.S())
if(s.length===0)return""
return"  "+a.gcl()+" { "+s+"; }"},
$S:27}
A.fm.prototype={
$1(a){return A.y(a).length!==0},
$S:3}
A.fa.prototype={
gaA(){var s,r,q,p,o=this,n=o.b,m=o.c
if(m==null)n=null
else{s=m.c===B.z?m.b:m.a
n=s}s=A.r([],t.s)
if(n!=null)s.push(o.aO(":root",n.gb2().gb7()))
r=m!=null
if(r)s.push(o.aO(':root[data-theme="light"], [data-theme="light"]',m.a.gb2().gb7()))
if(r)s.push(o.aO(':root[data-theme="dark"], [data-theme="dark"]',m.b.gb2().gb7()))
m=o.r
if(m!=null)s.push(o.a9("*",m))
m=o.e
if(m!=null)s.push(o.a9("html",m))
m=o.f
if(m!=null)s.push(o.a9("body",m))
m=o.w
if(m!=null)s.push(o.a9("a",m))
for(m=B.hM.gJ(),r=m.$ti,m=new A.ad(m.a(),r.h("ad<1>")),r=r.c;m.m();){q=m.b
if(q==null)q=r.a(q)
s.push(o.a9(q.a,q.b))}for(m=o.y,r=m.length,p=0;p<m.length;m.length===r||(0,A.hE)(m),++p)s.push(m[p].gaA())
return new A.ah(s,t.h.a(new A.fb()),t.B).C(0,"\n")},
a9(a,b){var s,r=b.S(),q=A.ij(t.G.a(r)),p=A.lM(a,r.k(0,"scrollbar-display"))
if(B.f.I(q).length===0)return p
s=A.r([a+" { "+q+"; }"],t.s)
if(p.length!==0)s.push(p)
return B.b.C(s,"\n")},
aO(a,b){var s=A.ij(t.G.a(b))
if(B.f.I(s).length===0)return""
return a+" { "+s+"; }"}}
A.fb.prototype={
$1(a){return B.f.I(A.y(a)).length!==0},
$S:3}
A.hy.prototype={
$1(a){var s
t.d.a(a)
if(a.b!=null){s=a.a
s=s!=="_cssText"&&s!=="scrollbar-display"}else s=!1
return s},
$S:5}
A.hz.prototype={
$1(a){var s
t.d.a(a)
s=a.a
return s+": "+A.l(a.b,B.jG.F(0,s))},
$S:4}
A.q.prototype={
n(){var s,r,q,p,o=this,n=o.a
n=A.l(n==null?0:n,!1)
s=o.b
s=A.l(s==null?0:s,!1)
r=o.c
r=A.l(r==null?0:r,!1)
q=o.d
p=A.r([n,s,r,A.l(q==null?0:q,!1)],t.s)
if(B.b.dq(p,new A.ek(p)))return B.b.gc6(p)
n=p[0]
s=p[2]
if(n===s&&p[1]===p[3])return n+" "+p[1]
r=p[1]
if(r===p[3])return n+" "+r+" "+s
return B.b.C(p," ")}}
A.ek.prototype={
$1(a){return A.y(a)===B.b.gc6(this.a)},
$S:3}
A.a3.prototype={
i(a){return this.a}}
A.d4.prototype={
i(a){return"1fr"}}
A.an.prototype={
i(a){return this.a}}
A.ap.prototype={
n(){var s=this.c
if(s==="none")return"none"
return A.l(this.a,!1)+" "+s+" "+A.l(this.b,!1)},
i(a){return this.n()}}
A.a2.prototype={
n(){var s,r=this
if(r===B.jI)return"none"
s=A.r([],t.s)
s.push(A.l(0,!1))
s.push(A.l(r.b,!1))
s.push(A.l(r.c,!1))
s.push(A.l(r.d,!1))
s.push(A.l(r.e,!1))
return B.b.C(s," ")}}
A.al.prototype={
i(a){return this.a}}
A.fn.prototype={
$1(a){return t.dl.a(a).a},
$S:28}
A.fk.prototype={
i(a){return this.a}}
A.d1.prototype={
i(a){return this.a}}
A.eb.prototype={
i(a){return"border-box"}}
A.fc.prototype={
i(a){return"smooth"}}
A.ej.prototype={
i(a){return this.a}}
A.du.prototype={
i(a){return this.a}}
A.fq.prototype={
i(a){return"none"}}
A.ea.prototype={
i(a){return"text"}}
A.el.prototype={
i(a){return"wrap"}}
A.ft.prototype={
i(a){return this.a}}
A.au.prototype={
i(a){return this.a}}
A.fo.prototype={
$1(a){return t.bc.a(a).a},
$S:29}
A.hT.prototype={
i(a){return this.a}}
A.b4.prototype={
M(){return"Display."+this.b}}
A.cZ.prototype={
M(){return"FlexDirection."+this.b}}
A.cJ.prototype={
M(){return"AlignItems."+this.b}}
A.c2.prototype={
M(){return"JustifyContent."+this.b}}
A.bz.prototype={
M(){return"Position."+this.b}}
A.fp.prototype={
M(){return"TextAlign."+this.b}}
A.bs.prototype={}
A.bv.prototype={
ao(a){var s=this
t.gB.a(a)
s.y=a.y
s.z=a.z
s.Q=a.Q
s.as=a.as
s.at=a.at
s.sbk(a.ax)
s.ay=!0},
X(){this.bY()},
af(){this.bY()},
bY(){var s=A.e(v.G.document),r=this.z,q=A.V(s.getElementById(r))
if(q==null)return
q.innerHTML=this.y},
O(){var s=this,r=A.aW(s.ax,t.N,t.X),q=s.z
r.j(0,"id",q)
return new A.k("div",A.h(r,s.as,s.at,B.a,B.a),A.j(null,B.i))},
sbk(a){this.ax=t.G.a(a)}}
A.fe.prototype={}
A.a_.prototype={}
A.t.prototype={}
A.d6.prototype={}
A.eD.prototype={
$1(a){t.fd.a(a)
return new A.aq(a.a,a.b,B.aN)},
$S:30}
A.cS.prototype={}
A.k.prototype={}
A.d7.prototype={}
A.dg.prototype={}
A.dz.prototype={}
A.dL.prototype={
M(){return"Tone."+this.b}}
A.cT.prototype={
M(){return"ComponentSize."+this.b}}
A.bO.prototype={
M(){return"ButtonVariant."+this.b}}
A.ex.prototype={
da(){var s=this.c
if(this.b==null||s==null||s.length===0)return null
return A.lU(A.az(A.e(A.e(v.G.window).localStorage).getItem(s)))},
dc(){var s,r
try{s=A.e4(A.e(A.e(v.G.window).matchMedia("(prefers-color-scheme: dark)")).matches)?B.z:B.O
return s}catch(r){return null}},
bw(a){var s,r=A.V(A.e(v.G.document).documentElement)
if(r!=null)r.setAttribute("data-theme",a.c)
s=this.d
if(s!=null)s.setAttribute("data-theme",a.c)}}
A.cK.prototype={
O(){var s,r,q,p,o,n,m,l=null,k="color.muted",j=[]
for(s=this.y,r=l,q=0;q<20;++q){p=B.fz[q]
o=p.a
n=p.c
if(n!==r){j.push(new A.aq("p",A.h(B.a,l,new A.m(B.av,B.d4,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,10,700,l,l,new A.b(k,l),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),B.a,B.a),A.j(n,B.i)))
r=n}m=o===s?new A.m(new A.q(8,12,8,12),l,l,l,l,l,l,l,B.r,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,13,600,l,l,new A.b("color.primary",l),l,l,l,l,l,l,l,l,l,new A.c("rgba(5, 150, 105, 0.08)"),8,l,new A.ap(1,new A.c("rgba(5, 150, 105, 0.2)"),"solid"),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.au,l,l,l,l,l):new A.m(B.L,l,l,l,l,l,l,l,B.r,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,13,l,l,l,new A.b(k,l),l,l,l,l,l,l,l,l,l,l,8,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
j.push(A.ae(p.b,B.i,m,"/fullstack/api/"+o,l,B.m,l))}s=A.a(l,l,l,l,l,new A.b("color.panel",l),l,A.W(new A.b("color.line",l),"solid",1),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,2,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,0,l,l,l,l,l,l,l,B.ay,l,12,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.a3("100%"),l,l,l,l)
p=A.a(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.j,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
return new A.k("div",A.h(B.a,l,s.V(p),B.a,B.a),A.j(l,j))}}
A.d5.prototype={
O(){var s,r=null,q=A.a(r,r,r,r,r,new A.b("color.panel",r),r,A.W(new A.b("color.line",r),"solid",1),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,2,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,0,r,r,r,r,r,r,r,B.ay,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new A.a3("100%"),r,r,r,r),p=A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.j,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
q=q.V(p)
p=[]
for(s=0;s<10;++s)p.push(this.d9(B.ff[s]))
return new A.k("div",A.h(B.a,r,q,B.a,B.a),A.j(r,p))},
d9(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="/fullstack/guides/",b="color.primary",a="rgba(5, 150, 105, 0.08)",a0="color.muted"
t.g4.a(a1)
s=a1.a
r=a1.b
q=a1.c
if(q==null){p=s===e.y?A.a(d,d,d,d,d,new A.c(a),d,A.W(new A.c("rgba(5, 150, 105, 0.2)"),"solid",1),d,d,d,d,d,d,d,d,d,new A.b(b,d),d,d,B.au,d,B.r,d,d,d,d,d,d,d,d,d,d,13,600,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.q(8,12,8,12),d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d):A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.b(a0,d),d,d,d,d,B.r,d,d,d,d,d,d,d,d,d,d,13,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.L,d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
return A.ae(r,B.i,p,c+s,d,B.m,d)}o=e.Q.k(0,s)===!0
p=J.hm(q)
n=p.az(q,new A.eB(e))
m=A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,d,d,2,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
l=n?600:500
k=n?new A.b(b,d):new A.b(a0,d)
l=A.a(d,B.d,d,d,d,new A.c("rgba(0, 0, 0, 0)"),d,B.b2,d,d,d,d,d,d,d,d,d,k,d,d,d,d,B.e,d,d,d,d,d,d,d,d,d,d,13,l,6,d,d,d,d,d,d,B.f6,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.L,d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.a3("100%"),d,d,d,d)
k=A.x(r,A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.r,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d))
l=[A.aH(d,[k,A.a5(B.e9,n?new A.b(b,d):new A.b(a0,d),14)],l,new A.eC(e,o,s),B.a,B.v,B.n,B.H)]
if(o){k=A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,d,d,1,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.q(d,d,d,12),d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
j=[]
for(p=p.gu(q),i=e.y;p.m();){h=p.gt()
g=h.a
f=g===i?new A.m(new A.q(6,12,6,12),d,d,d,d,d,d,d,B.r,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,12,600,d,d,new A.b(b,d),d,d,d,d,d,d,d,d,d,new A.c(a),6,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.cJ,d,d,d,d,d):new A.m(B.az,d,d,d,d,d,d,d,B.r,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,12,d,d,d,new A.b(a0,d),d,d,d,d,d,d,d,d,d,d,6,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
j.push(A.ae(h.b,B.i,f,c+g,d,B.m,d))}l.push(new A.k("div",A.h(B.a,d,k,B.a,B.a),A.j(d,j)))}return new A.k("div",A.h(B.a,d,m,B.a,B.a),A.j(d,l))}}
A.eB.prototype={
$1(a){return t.fz.a(a).a===this.a.y},
$S:31}
A.eC.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.K(new A.eA(s,this.b,this.c))},
$S:1}
A.eA.prototype={
$0(){var s=!this.b
this.a.Q.j(0,this.c,s)
return s},
$S:0}
A.bt.prototype={
gbD(){var s=this.y.k(0,"contentHtml")
s=s==null?null:J.E(s)
return s==null?"":s},
O(){var s,r,q,p,o,n,m,l,k,j,i=this,h=null,g="solid",f="div",e="#10b981",d="#06b6d4",c="#f59e0b",b="#a855f7",a="/client/guides/getting-started",a0="color.text",a1="color.line",a2="color.muted",a3="color.panelStrong",a4=A.a(h,B.d,h,h,h,new A.b("color.bg",h),h,h,h,h,h,h,h,h,h,h,h,new A.b(a0,h),h,h,h,h,B.e,h,h,h,B.N,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,0,h,h,h,h,h,B.X,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new A.a3("100%"),h,h,h,h),a5=i.cS(),a6=A.a(h,h,h,h,h,h,h,h,A.W(new A.b(a1,h),g,1),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.E,h,h,h,h,h,B.h,B.G,h,0,h,h,h,h,h,h,h,B.K,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.h,h,h,B.F,h),a7=A.x("BUILT FOR RELIABILITY",B.cl),a8=A.fr("Everything you need in a modern HTTP client.",A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new A.b(a0,h),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,28,800,h,h,h,h,h,h,h,h,h,h,h,h,h,1.18,B.k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)),a9=A.aC("No need to assemble 5 separate packages. FlintClient provides integrated retry policies, caching strategies, cooperative cancellation, and full error diagnostics out of the box.",A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new A.b(a2,h),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,15,h,h,h,h,h,h,h,h,h,h,h,h,h,h,1.65,B.k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)),b0=A.h(B.a,h,B.cq,B.a,B.a)
a9=A.j(h,[a7,a8,a9])
a8=A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new A.an("repeat("+A.a0(2,!0)+", "+A.a0(B.o,!1)+")"),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)
a8=A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.j,h,h,h,h,h,h,h,h,h,h,h,h,16,h,B.P,h,h,h,h,h,h,h,h,A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new A.an("repeat("+A.a0(3,!0)+", "+A.a0(B.o,!1)+")"),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h,h,h,h,h,a8,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.h,h,h,h,h)
a7=i.a3(e,"Automatic exponential backoff with jitter, retry budgets, and standard HTTP 429 Retry-After header awareness.",B.aJ,"Idempotent Retry Policy")
s=i.a3(d,"In-memory LRU combined with persistent disk cache. Supports cacheFirst, networkFirst, and staleWhileRevalidate strategies.",B.aK,"Multi-Tier Caching")
r=i.a3(c,"Pass CancellationToken to any request. Abort network sockets cleanly with dedicated FlintCancelledException handling.",B.Q,"Cooperative Cancellation")
q=i.a3(b,"Type-safe response decoding. Toggle between strict schema validation or lenient parsing with fallback data serializers.",B.a3,"Strict & Lenient Deserialization")
p=i.a3("#ec4899","Comprehensive request lifecycle hooks. Inject Correlation IDs, log traffic, track latency, and export OpenTelemetry metrics.",B.ed,"Observability & Interceptors")
o=i.a3("#38bdf8","Built-in WebSocket client with automatic heartbeat pings, exponential reconnect backoff, and typed JSON stream channels.",B.e6,"Full-Duplex WebSockets")
a8=A.h(B.a,h,a8,B.a,B.a)
o=A.j(h,[a7,s,r,q,p,o])
p=A.h(B.a,h,B.cx,B.a,B.a)
o=A.j(h,[new A.k(f,b0,a9),new A.k(f,a8,o)])
a6=A.h(B.a,h,a6,B.a,B.a)
o=A.j(h,[new A.k(f,p,o)])
p=A.a(h,h,h,h,h,h,h,h,A.W(new A.b(a1,h),g,1),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.E,h,h,h,h,h,B.h,B.G,h,0,h,h,h,h,h,h,h,B.K,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.h,h,h,B.F,h)
a8=A.a(h,h,h,h,h,new A.b("color.panel",h),h,A.W(new A.b(a1,h),g,1),h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.j,h,h,h,h,h,h,h,h,h,h,h,h,20,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a2,h,20,h,h,h,h,h,new A.b("shadow.sm",h),h,h,h,h,h,h,h,h,h,h,B.h,h,h,h,h)
a9=A.x("UNDER THE HOOD",B.at)
b0=A.fs("The FlintClient Pipeline Flow",A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new A.b(a0,h),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,22,800,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h))
q=A.aC("Every request travels through a deterministic, observable lifecycle before returning typed data to your application.",A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new A.b(a2,h),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,14,h,h,h,h,h,h,h,h,h,h,h,h,h,h,1.6,B.k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h))
r=A.h(B.a,h,B.a0,B.a,B.a)
q=A.j(h,[a9,b0,q])
b0=A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new A.an("repeat("+A.a0(2,!0)+", "+A.a0(B.o,!1)+")"),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)
a9=A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new A.an("repeat("+A.a0(3,!0)+", "+A.a0(B.o,!1)+")"),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)
b0=A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.j,h,h,h,h,h,h,h,h,h,h,h,h,12,h,B.P,h,h,h,h,h,h,h,h,A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new A.an("repeat("+A.a0(5,!0)+", "+A.a0(B.o,!1)+")"),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h,h,h,h,h,a9,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,b0,h,h,h,h,h,h,h,h,h,B.h,h,h,h,h)
a9=i.ac("1. Dispatch","Intercept headers & inject Correlation ID",d)
s=i.ac("2. Cache Check","Evaluate LRU store & TTL policy","#3b82f6")
a7=i.ac("3. Transport","Stream HTTP/2 or HTTP/1.1 socket payload",e)
n=i.ac("4. Resilience","Handle 429/503 retry backoff & jitter",c)
m=i.ac("5. Decode","Deserialize typed model or throw structured error",b)
b0=A.h(B.a,h,b0,B.a,B.a)
m=A.j(h,[a9,s,a7,n,m])
a8=A.h(B.a,h,a8,B.a,B.a)
m=A.j(h,[new A.k(f,r,q),new A.k(f,b0,m)])
p=A.h(B.a,h,p,B.a,B.a)
m=A.j(h,[new A.k(f,a8,m)])
a8=A.a(h,h,h,h,h,h,h,h,A.W(new A.b(a1,h),g,1),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.E,h,h,h,h,h,B.h,B.G,h,0,h,h,h,h,h,h,h,B.K,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.h,h,h,B.F,h)
b0=A.a(h,h,h,h,h,new A.b(a3,h),h,A.W(new A.b(a1,h),g,1),h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.j,h,h,h,h,h,h,h,h,h,h,h,h,20,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.a2,h,20,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.h,h,h,h,h)
q=A.x("DIAGNOSTICS & EXCEPTIONS",B.cC)
r=A.fs("Predictable, Structured Error Handling",A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new A.b(a0,h),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,22,800,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h))
n=A.aC("Never catch generic exceptions again. Every failure belongs to a typed category with HTTP status codes, original response bodies, and diagnostic stack traces.",A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new A.b(a2,h),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,14,h,h,h,h,h,h,h,h,h,h,h,h,h,h,1.6,B.k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h))
a7=A.h(B.a,h,B.a0,B.a,B.a)
n=A.j(h,[q,r,n])
r=A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new A.an("repeat("+A.a0(2,!0)+", "+A.a0(B.o,!1)+")"),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)
r=A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.j,h,h,h,h,h,h,h,h,h,h,h,h,12,h,B.P,h,h,h,h,h,h,h,h,A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new A.an("repeat("+A.a0(3,!0)+", "+A.a0(B.o,!1)+")"),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,r,h,h,h,h,h,h,h,h,h,B.h,h,h,h,h)
q=i.a2("FlintHttpException","HTTP 4xx/5xx status codes with decoded server error body.","#ef4444")
s=i.a2("FlintTimeoutException","Distinct connect, read, and write socket timeout boundaries.",c)
a9=i.a2("FlintNetworkException","DNS failures, offline state, connection refused, or SSL errors.",d)
l=i.a2("FlintParseException","JSON syntax or schema deserialization validation errors.",b)
k=i.a2("FlintCancelledException","Request explicitly aborted via CancellationToken.","#64748b")
j=i.a2("FlintRateLimitException","HTTP 429 with parsed duration from Retry-After header.",e)
r=A.h(B.a,h,r,B.a,B.a)
j=A.j(h,[q,s,a9,l,k,j])
b0=A.h(B.a,h,b0,B.a,B.a)
j=A.j(h,[new A.k(f,a7,n),new A.k(f,r,j)])
a8=A.h(B.a,h,a8,B.a,B.a)
j=A.j(h,[new A.k(f,b0,j)])
b0=A.a(h,h,h,h,h,h,h,h,A.W(new A.b(a1,h),g,1),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.E,h,h,h,h,h,B.h,B.G,h,0,h,h,h,h,h,h,h,B.K,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.h,h,h,B.F,h)
r=A.x("OFFICIAL DOCUMENTATION",B.at)
n=A.fr("Explore In-Depth Client Guides",A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new A.b(a0,h),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,26,800,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h))
a7=A.h(B.a,h,B.a0,B.a,B.a)
n=A.j(h,[r,n])
r=A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new A.an("repeat("+A.a0(2,!0)+", "+A.a0(B.o,!1)+")"),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h)
r=A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.j,h,h,h,h,h,h,h,h,h,h,h,h,16,h,B.P,h,h,h,h,h,h,h,h,A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new A.an("repeat("+A.a0(4,!0)+", "+A.a0(B.o,!1)+")"),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,r,h,h,h,h,h,h,h,h,h,B.h,h,h,h,h)
k=i.ar(d,"Installation, base configuration, timeouts, and basic GET/POST.",a,B.aH,"Getting Started")
l=i.ar("#3b82f6","Query parameters, headers, multipart uploads, and URL encoding.","/client/guides/requests",B.ea,"Requests & Headers")
a9=i.ar(e,"Memory LRU, disk stores, cacheFirst, and staleWhileRevalidate.","/client/guides/caching",B.aK,"Caching Strategies")
s=i.ar(c,"Exponential backoff, jitter, Retry-After, and CancellationToken.","/client/guides/retries-cancellation",B.aJ,"Retries & Cancellation")
r=A.h(B.a,h,r,B.a,B.a)
s=A.j(h,[k,l,a9,s])
a9=A.h(B.a,h,B.cZ,B.a,B.a)
s=A.j(h,[new A.k(f,a7,n),new A.k(f,r,s)])
b0=A.h(B.a,h,b0,B.a,B.a)
s=A.j(h,[new A.k(f,a9,s)])
a9=i.cA()
r=A.a(h,h,h,h,h,new A.b(a3,h),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.cU,h,h,h,h,h,B.h,B.ca,h,0,h,h,h,h,h,h,h,B.dj,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.h,h,h,B.cv,h)
n=A.fr("Start Building with FlintClient",A.a(h,h,h,h,h,A.bU(110,B.aO),B.R,h,h,h,h,h,h,h,h,h,h,B.l,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.jQ,900,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.k,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.aZ,h,h,h,h,h,h,B.R,h,h,h,h,h,h))
a7=A.aC("Production-ready HTTP with typed responses, retries, caching, and WebSockets \u2014 all in pure Dart.",A.a(h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,new A.b(a2,h),h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,16,h,h,h,h,h,h,h,h,h,h,h,h,h,h,1.6,B.k,h,h,600,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,h,B.aZ,h,h,h,h,h,h,h,h,h,h,h,h,h))
l=A.ae(h,[A.a5(B.aH,h,16),A.x("Get Started",h)],h,a,h,B.m,h)
k=A.ae(h,[A.a5(B.aF,h,14),A.x("pub.dev",h)],h,"https://pub.dev/packages/flint_client",h,B.n,B.u)
q=A.ae(h,[A.a5(B.a3,h,14),A.x("Source Code",h)],h,u.f,h,B.n,B.H)
q=A.iu([n,a7,new A.k(f,A.h(B.a,h,B.c9,B.a,B.a),A.j(h,[l,k,q]))],B.d0)
r=A.h(B.a,h,r,B.a,B.a)
q=A.j(h,[q])
return new A.ci(i.y,new A.k(f,A.h(B.a,h,a4,B.a,B.a),A.j(h,[a5,new A.k(f,a6,o),new A.k(f,p,m),new A.k(f,a8,j),new A.k(f,b0,s),a9,new A.k(f,r,q)])),h)},
cS(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c=this,b=null,a="div",a0="color.bg",a1=c.z
if(!(a1<5))return A.H(B.a4,a1)
s=B.a4[a1]
a1=A.W(new A.b("color.line",b),"solid",1)
r=t.f
q=A.a(b,b,b,b,b,A.bM(A.r([A.b8(B.dH,B.fn),A.b8(B.dF,B.fa),A.bU(155,B.fp)],r)),b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b)
q=A.a(b,b,b,b,b,new A.b(a0,b),b,b,a1,b,b,b,b,b,b,b,b,b,b,b,A.a(b,b,b,b,b,A.bM(A.r([A.b8(B.dG,B.fe),A.b8(B.dE,B.fc),A.bU(160,A.r([new A.I(new A.b(a0,b),0),new A.I(new A.b("color.panel",b),55),new A.I(new A.b("color.panelStrong",b),100)],r))],r)),b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b),b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,q,b,b,b,b,b,b,b,b,b,b,b,B.X,b,b,b,b,B.aY,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,B.h,b,b,b,b)
r=A.a(b,B.d,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,B.j,b,b,b,b,b,b,b,b,b,b,b,b,32,b,B.P,b,b,b,b,b,b,b,b,A.a(b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,40,b,new A.an("repeat("+A.a0(2,!0)+", "+A.a0(B.o,!1)+")"),b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b),b,b,b,b,b,b,b,b,0,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,B.h,b,b,A.a(b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,64,b,new A.an("repeat("+A.a0(2,!0)+", "+A.a0(B.o,!1)+")"),b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b),b)
a1=A.a(b,B.d,b,b,b,B.bn,b,A.T(B.ao),b,b,b,b,b,b,b,b,b,B.D,b,b,b,b,B.w,b,b,b,b,b,b,B.x,b,b,b,11,900,8,b,b,b,b,b,b,b,b,b,0.8,b,b,b,b,b,b,B.h,b,b,b,b,b,b,b,b,b,b,B.az,b,999,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b)
p=A.a5(B.eb,B.D,14)
o=A.x("UNIVERSAL DART & FLUTTER CLIENT",b)
a1=A.h(B.a,b,a1,B.a,B.a)
o=A.j(b,[p,o])
p=A.cF("h1","Flint Client SDK",b,B.a,B.a,A.a(b,b,b,b,b,A.bU(110,B.aO),B.R,b,b,b,b,b,b,b,b,b,b,B.l,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,B.jO,900,b,b,b,b,b,b,b,b,b,b,b,b,b,1.05,B.k,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,B.R,b,b,b,b,b,b))
n=A.fr("A production-ready HTTP engine engineered for resilience, performance, and typed simplicity.",A.a(b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,new A.b("color.text",b),b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,17,700,b,b,b,b,b,b,b,b,b,b,b,b,b,1.35,B.k,b,b,b,B.ct,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b))
m=A.aC("Eliminate boilerplate across mobile, desktop, CLI, and web apps. FlintClient gives you exponential backoff retries, multi-tier LRU caching, cooperative cancellation tokens, multipart file streaming, and full-duplex WebSocket channels in pure Dart.",A.a(b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,new A.b("color.muted",b),b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,14,b,b,b,b,b,b,b,b,b,b,b,b,b,b,1.68,B.k,b,b,b,B.cR,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b))
l=A.a(b,B.d,b,b,b,B.bL,b,A.T(B.ao),b,b,b,b,b,b,b,b,b,b,b,b,b,b,B.e,b,b,b,b,b,b,b,b,b,b,b,b,12,b,b,b,b,b,b,B.p,b,b,b,b,b,b,b,b,b,520,b,b,b,b,b,b,b,b,b,b,B.aw,b,10,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,B.h,b,b,b,b)
k=A.x("$",B.cf)
j=A.x("dart pub add flint_client",B.cG)
i=A.h(B.a,b,B.cz,B.a,B.a)
j=A.j(b,[k,j])
k=c.Q
h=A.a(b,b,b,b,b,B.ap,b,b,b,b,b,b,b,b,b,b,b,k?B.J:B.am,b,b,b,b,b,b,b,b,b,b,0,b,b,b,b,12,700,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,B.dl,b,6,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b)
g=A.a5(k?B.ee:B.ef,b,13)
k=A.aH(b,[g,A.x(c.Q?"Copied":"Copy",b)],h,new A.ee(c),B.a,B.ar,B.m,B.H)
l=A.h(B.a,b,l,B.a,B.a)
k=A.j(b,[new A.k(a,i,j),k])
j=A.a(b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,B.e,b,b,b,b,b,b,B.x,b,b,b,b,b,12,b,b,b,b,b,b,b,b,b,b,b,b,b,B.aB,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b)
i=A.ae(b,[A.x("Explore Guides",b),A.a5(B.aL,b,16)],b,"/client/guides",b,B.m,b)
h=A.ae(b,[A.a5(B.aF,b,14),A.x("pub.dev",b)],b,"https://pub.dev/packages/flint_client",b,B.n,B.u)
g=A.ae(b,[A.a5(B.a3,b,14),A.x("GitHub",b)],b,u.f,b,B.n,B.H)
g=A.iu([new A.k(a,a1,o),p,n,m,new A.k(a,l,k),new A.k(a,A.h(B.a,b,j,B.a,B.a),A.j(b,[i,h,g]))],B.ck)
h=A.a(b,b,b,b,b,B.c2,b,A.T(B.bo),b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,0,b,b,b,B.X,b,b,b,b,b,16,b,b,b,b,b,B.jN,b,b,b,b,b,b,b,b,b,b,B.h,b,b,b,b)
i=A.a(b,B.d,b,b,b,B.c0,b,b,B.b6,b,b,b,b,b,b,b,b,b,b,b,b,b,B.e,b,b,b,b,b,b,B.x,b,b,b,b,b,12,b,b,b,b,b,b,B.p,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,B.aw,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b)
j=A.h(B.a,b,A.a(b,b,b,b,b,B.by,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,10,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,999,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,10,b,b,b,b),B.a,B.a)
k=A.j(b,B.i)
l=A.h(B.a,b,A.a(b,b,b,b,b,B.a_,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,10,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,999,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,10,b,b,b,b),B.a,B.a)
m=A.j(b,B.i)
n=A.h(B.a,b,A.a(b,b,b,b,b,B.J,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,10,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,999,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,10,b,b,b,b),B.a,B.a)
p=A.j(b,B.i)
o=A.h(B.a,b,B.ch,B.a,B.a)
p=A.j(b,[new A.k(a,j,k),new A.k(a,l,m),new A.k(a,n,p)])
n=A.a(b,B.d,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,B.e,b,b,b,b,b,b,b,b,b,b,b,b,4,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,0,b,b,b,"auto",b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b)
m=[]
for(f=0;f<5;++f)m.push(c.dd(f,B.a4[f].a))
a1=A.h(B.a,b,n,B.a,B.a)
m=A.j(b,m)
i=A.h(B.a,b,i,B.a,B.a)
m=A.j(b,[new A.k(a,o,p),new A.k(a,a1,m)])
a1=A.a(b,B.d,b,b,b,B.bp,b,b,B.b1,b,b,b,b,b,b,b,b,b,b,b,b,b,B.e,b,b,b,b,b,b,b,b,b,b,b,b,12,b,b,b,b,b,b,B.p,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,B.d3,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b)
p=A.x(s.d,B.cI)
o=s.c
n=A.a(b,b,b,b,b,new A.c("rgba(6, 182, 212, 0.15)"),b,b,b,b,b,b,b,b,b,b,b,new A.c(o),b,b,b,b,b,b,b,b,b,b,0,b,b,b,B.C,11,800,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,B.de,b,4,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b)
l=A.x(s.b,b)
n=A.h(B.a,b,n,B.a,B.a)
l=A.j(b,[l])
a1=A.h(B.a,b,a1,B.a,B.a)
l=A.j(b,[p,new A.k(a,n,l)])
n=A.x(s.f,b)
p=A.h(B.a,b,B.cH,B.a,B.a)
n=A.j(b,[n])
k=A.a(b,B.d,b,b,b,B.bu,b,b,b,b,b,b,b,B.b3,b,b,b,b,b,b,b,b,B.e,b,b,b,b,b,b,B.x,b,b,b,b,b,8,b,b,b,b,b,b,B.p,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,B.d1,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b)
o=A.h(B.a,b,A.a(b,b,b,b,b,new A.c(o),b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,7,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,b,999,b,b,b,b,b,new A.a2(0,8,2,new A.c(o)),b,b,b,b,b,b,b,b,b,b,7,b,b,b,b),B.a,B.a)
j=A.j(b,B.i)
e=A.x(s.e,B.cd)
d=A.h(B.a,b,B.cc,B.a,B.a)
e=A.j(b,[new A.k(a,o,j),e])
j=A.x("Pure Dart \u2022 Zero Platform Glue",B.cu)
k=A.h(B.a,b,k,B.a,B.a)
j=A.j(b,[new A.k(a,d,e),j])
h=A.h(B.a,b,h,B.a,B.a)
j=A.j(b,[new A.k(a,i,m),new A.k(a,a1,l),new A.k(a,p,n),new A.k(a,k,j)])
r=A.h(B.a,b,r,B.a,B.a)
j=A.j(b,[g,new A.k(a,h,j)])
h=A.h(B.a,b,B.cD,B.a,B.a)
j=A.j(b,[new A.k(a,r,j)])
return new A.k(a,A.h(B.a,b,q,B.a,B.a),A.j(b,[new A.k(a,h,j)]))},
cA(){var s,r,q,p=null
if(this.gbD().length===0)return new A.k("div",A.h(B.a,p,B.cr,B.a,B.a),A.j(p,B.i))
s=A.a(p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.E,p,p,p,p,p,B.h,B.G,p,0,p,p,p,p,p,p,p,B.K,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.h,p,p,B.F,p)
r=A.a(p,p,p,p,p,new A.b("color.panel",p),p,A.W(new A.b("color.line",p),"solid",1),p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.a2,p,20,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,p,B.h,p,p,p,p)
q=this.gbD()
r=A.h(B.a,p,r,B.a,B.a)
q=A.j(p,[new A.bv(q,"client-docs",B.a,p)])
return new A.k("div",A.h(B.a,p,s,B.a,B.a),A.j(p,[new A.k("div",r,q)]))},
dd(a,b){var s=null,r=this.z===a,q=r?800:500,p=r?B.W:B.al
q=A.a(s,s,s,s,s,r?B.bR:B.l,s,s,s,s,s,s,s,s,s,s,s,p,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,11,q,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.dg,s,6,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return A.aH(s,[A.x(b,s)],q,new A.eg(this,a),B.a,B.ar,B.m,B.H)},
a3(a,b,c,d){var s,r,q=null,p=A.a(q,q,q,q,q,new A.b("color.panel",q),q,A.W(new A.b("color.line",q),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.j,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,A.a(q,q,q,q,q,q,q,A.W(new A.c(a),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.al("translateY("+A.l(-2,!1)+")"),q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.db,q,14,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.au("all 180ms ease"),q,q,q,q,q,q,q),o=A.a(q,B.d,q,q,q,new A.c("rgba(15, 23, 42, 0.6)"),q,A.T(new A.c(a)),q,q,q,q,q,q,q,q,q,new A.c(a),q,q,q,q,B.j,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,38,q,q,B.q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,38,q,q,q,q),n=A.a5(c,q,18)
o=A.h(B.a,q,o,B.a,B.a)
n=A.j(n,B.i)
s=A.fs(d,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,800,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.k,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))
r=A.aC(b,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b("color.muted",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,13,q,q,q,q,q,q,q,q,q,q,q,q,q,q,1.6,B.k,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))
return new A.k("div",A.h(B.a,q,p,B.a,B.a),A.j(q,[new A.k("div",o,n),s,r]))},
ac(a,b,c){var s=null,r=A.a(s,s,s,s,s,new A.b("color.panelStrong",s),s,A.W(new A.b("color.line",s),"solid",1),s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.j,s,s,s,s,s,s,s,s,s,s,s,s,8,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.ax,s,10,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),q=A.x(a,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c(c),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),p=A.aC(b,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,s,s,s,s,s,s,s,s,s,s,s,s,s,s,1.5,B.k,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))
return new A.k("div",A.h(B.a,s,r,B.a,B.a),A.j(s,[q,p]))},
a2(a,b,c){var s=null,r=A.a(s,s,s,s,s,new A.b("color.panel",s),s,A.W(new A.b("color.line",s),"solid",1),s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.j,s,s,s,s,s,s,s,s,s,s,s,s,6,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.ax,s,10,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),q=A.cF("strong",a,s,B.a,B.a,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.c(c),s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.C,13,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),p=A.aC(b,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,s,s,s,s,s,s,s,s,s,s,s,s,s,s,1.5,B.k,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))
return new A.k("div",A.h(B.a,s,r,B.a,B.a),A.j(s,[q,p]))},
ar(a,b,c,d,e){var s=null,r=A.a(s,s,s,s,s,new A.b("color.panel",s),s,A.W(new A.b("color.line",s),"solid",1),s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.j,s,s,s,s,s,s,s,s,s,s,s,s,10,s,s,s,s,A.a(s,s,s,s,s,s,s,A.W(new A.c(a),"solid",1),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.al("translateY("+A.l(-2,!1)+")"),s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.a1,s,14,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.au("all 180ms ease"),s,s,s,s,s,s,s),q=A.a(s,B.d,s,s,s,new A.c("rgba(15, 23, 42, 0.6)"),s,A.T(new A.c(a)),s,s,s,s,s,s,s,s,s,new A.c(a),s,s,s,s,B.j,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,32,s,s,B.q,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,8,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,32,s,s,s,s),p=A.a5(d,s,16)
return A.ae(s,[A.at([new A.k("div",A.h(B.a,s,q,B.a,B.a),A.j(p,B.i)),A.a5(B.aL,new A.c(a),16)],B.cg),A.fs(e,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,15,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.k,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.aC(b,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12.5,s,s,s,s,s,s,s,s,s,s,s,s,s,s,1.55,B.k,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],r,c,s,B.m,s)}}
A.ee.prototype={
$1(a){var s
A.ai(a)
s=this.a
s.K(new A.ed(s))},
$S:1}
A.ed.prototype={
$0(){return this.a.Q=!0},
$S:0}
A.eg.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.K(new A.ef(s,this.b))},
$S:1}
A.ef.prototype={
$0(){return this.a.z=this.b},
$S:0}
A.b0.prototype={}
A.cY.prototype={
gb1(){var s=this.d.k(0,"flashSuccess")
s=s==null?null:J.E(s)
return s==null?"":s},
gaQ(){var s=this.d.k(0,"flashError")
s=s==null?null:J.E(s)
return s==null?"":s},
O(){var s,r,q,p,o=this,n=null
if(o.gb1().length===0&&o.gaQ().length===0)return A.ho("span",[],A.aa(t.N,t.X))
s=$.jS()
r=[]
if(o.gb1().length!==0){q=$.jR()
p=A.aC(o.gb1(),$.io())
r.push(new A.k("div",A.h(B.a,n,q,B.a,B.a),A.j(n,[p])))}if(o.gaQ().length!==0){q=$.jO()
p=A.aC(o.gaQ(),$.io())
r.push(new A.k("div",A.h(B.a,n,q,B.a,B.a),A.j(n,[p])))}return new A.k("div",A.h(B.a,n,s,B.a,B.a),A.j(n,r))}}
A.d2.prototype={
O(){var s,r,q=null,p="div",o="100%",n="color.line",m="color.muted",l=A.a(q,q,q,q,q,new A.b("color.panel",q),q,q,q,q,q,q,q,A.W(new A.b(n,q),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.df,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a3(o),q,q,q,q),k=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,B.N,q,q,q,q,q,q,q,q,36,q,q,q,q,q,q,q,q,q,q,q,q,q,B.dt,q,q,1152,q,q,q,q,q,q,q,q,q,q,B.dx,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a3(o),q,q,q,q),j=A.a(q,B.d,q,q,q,new A.c("rgba(16, 185, 129, 0.12)"),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,38,q,q,B.q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,38,q,q,q,q),i=A.jn(26)
j=A.h(B.a,q,j,B.a,B.a)
i=A.j(q,[i])
s=A.x("Flint Dart",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))
r=A.x("Full-Stack Dart Framework & Ecosystem",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,11,700,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))
r=A.at([new A.k(p,j,i),new A.k(p,A.h(B.a,q,B.cY,B.a,B.a),A.j(q,[s,r]))],B.cj)
s=A.aC("Build production backends, reactive Web UI, typed Dart/Flutter clients, AI agents, and native MCP servers in one unified Dart stack.",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,13,q,q,q,q,q,q,q,q,q,q,q,q,q,q,1.6,B.k,q,q,380,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))
i=t.L
i=A.at([new A.k(p,A.h(B.a,q,B.cX,B.a,B.a),A.j(q,[r,s])),this.aW("Flint Packages",A.r([B.ic,B.ir,B.i7,B.ib,B.iu,B.iy,B.iR],i)),this.aW("Updates & Resources",A.r([B.ie,B.iq,B.j8,B.iI,B.j1],i)),this.aW("Community",A.r([B.iG,B.j6,B.ix,B.il,B.iz],i))],B.cK)
s=A.a(q,B.d,q,q,q,q,q,q,q,q,q,q,q,A.W(new A.b(n,q),"solid",1),q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,B.x,q,q,q,q,q,14,q,q,q,q,q,q,B.p,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.dc,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a3(o),q,q,q,q)
r=A.x("Copyright 2026 Flint Dart. Maintained by Eulogia Technologies.",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))
j=A.at([A.x("v1.6.8",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,12,600,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.x("\u2022",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,10,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.x("MIT License",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,12,600,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.x("\u2022",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,10,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.x("Built with Dart",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b(m,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,12,600,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],B.d_)
s=A.h(B.a,q,s,B.a,B.a)
j=A.j(q,[r,j])
k=A.h(B.a,q,k,B.a,B.a)
j=A.j(q,[i,new A.k(p,s,j)])
return new A.k(p,A.h(B.a,q,l,B.a,B.a),A.j(q,[new A.k(p,k,j)]))},
aW(a,b){var s,r,q,p,o=null
t.gk.a(b)
s=[A.x(a,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b("color.text",o),o,o,o,o,B.r,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.B,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))]
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.hE)(b),++q){p=b[q]
s.push(A.ae(p.b,B.i,new A.m(o,o,o,o,o,o,o,o,B.r,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,13,o,o,o,new A.b("color.muted",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),p.a,o,B.m,o))}return new A.k("div",A.h(B.a,o,B.cm,B.a,B.a),A.j(o,s))}}
A.ds.prototype={
gbA(){var s,r,q
if(!J.a1(this.d.k(0,"canWriteBlog"),!0)){s=t.cq.a(A.kp(["admin","contributor"],t.N))
r=B.T.bl("auth.user").k(0,"role")
q=r==null?null:J.E(r)
s=q!=null&&s.F(0,q)}else s=!0
return s},
O(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d=this,c=null,b="/",a="flintDartVersion",a0="Fullstack",a1="/fullstack",a2="/mcp",a3="/client",a4="/hardware",a5="div",a6="Overview",a7="Features",a8="pub.dev \u2197",a9="Flint Dart \u2197",b0="color.line",b1="color.panel",b2="color.text",b3="color.muted",b4=A.W(new A.b(b0,c),"solid",1),b5=A.l(18,!1),b6=A.a(c,c,c,c,c,new A.c("rgba(255, 255, 255, 0.9)"),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c),b7=t.f
b6=A.a(c,c,c,c,new A.fk("blur("+b5+")"),new A.b(b1,c),c,c,b4,c,c,c,c,c,c,c,c,c,c,c,A.a(c,c,c,c,c,A.bM(A.r([A.bU(90,B.ft),B.af],b7)),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,b6,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.i1,c,c,c,c,c,c,c,c,c,c,c,c,0,c,c,c,c,c,c,c,c,50)
s=d.gW()
r=s!=="ecosystem"
b4=d.d
b5=b4.k(0,a)
q="v"+A.A(b5==null?"1.6.8":b5)
if(s==="fullstack"){b5=b4.k(0,a)
q="v"+A.A(b5==null?"1.6.8":b5)
p=a1
o=a0
n=B.I}else if(s==="mcp"){b5=b4.k(0,"flintMcpVersion")
q="v"+A.A(b5==null?"0.3.0":b5)
p=a2
o="MCP Server"
n=B.J}else if(s==="client"){b5=b4.k(0,"flintClientVersion")
q="v"+A.A(b5==null?"0.1.0":b5)
p=a3
o="Client SDK"
n=B.W}else{m="v0.1.0"
if(s==="ai"){q=m
o="AI Engine"
p="/ai"
n=B.ak}else if(s==="hardware"){q=m
p=a4
o="Hardware (R&D)"
n=B.ag}else{p=b
o="Dart Framework"
n=B.I}}b5=A.a(c,B.d,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.e,c,c,c,c,c,c,c,c,c,c,c,c,10,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,0,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c)
l=A.a(c,B.d,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.e,c,c,c,c,c,c,c,c,c,c,c,c,12,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c)
k=A.T(new A.c("rgba(56, 189, 248, 0.34)"))
k=A.a(c,B.d,c,c,c,A.bM(A.r([A.bU(135,B.fL),new A.b(b1,c)],b7)),c,k,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.e,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,38,c,c,B.q,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,new A.b("radius.md",c),c,c,c,c,c,new A.b("shadow.glow",c),c,c,c,c,c,c,c,c,c,c,38,c,c,c,c)
b7=A.jn(30)
k=A.h(B.a,c,k,B.a,B.a)
b7=A.j(c,[b7])
j=A.a(c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.j,c,c,c,c,c,c,c,c,c,c,c,c,2,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c)
i=A.a(c,B.d,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.e,c,c,c,c,c,c,c,c,c,c,c,c,6,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c)
h=A.x("Flint",A.a(c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,new A.b(b2,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,15,800,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c))
g=A.a(c,c,c,c,c,new A.c("rgba(52, 211, 153, 0.12)"),c,A.T(new A.c("rgba(52, 211, 153, 0.3)")),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.da,c,999,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c)
f=A.x(q,B.cE)
i=A.at([h,new A.k(a5,A.h(B.a,c,g,B.a,B.a),A.j(c,[f]))],i)
h=A.x(o,A.a(c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,r?n:new A.b(b3,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,11,800,c,c,c,c,c,c,c,c,c,c,0.3,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c))
l=[A.ae(c,[new A.k(a5,k,b7),new A.k(a5,A.h(B.a,c,j,B.a,B.a),A.j(c,[i,h]))],l,p,c,B.m,c)]
if(r){b7=A.a(c,B.d,c,c,c,new A.c("rgba(255, 255, 255, 0.05)"),c,A.T(new A.b(b0,c)),c,c,c,c,c,c,c,c,c,new A.b(b3,c),c,c,c,c,B.t,c,c,c,c,c,c,c,c,c,c,11,700,4,c,c,c,c,A.a(c,c,c,c,c,new A.c("rgba(255, 255, 255, 0.1)"),c,c,c,c,c,c,c,c,c,c,c,new A.b(b2,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.dh,c,999,c,c,c,c,c,c,A.a(c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.w,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c)
l.push(A.ae(c,[A.a5(B.e7,c,12),A.x("Flint Dart",c)],b7,b,c,B.m,c))}if(J.a1(b4.k(0,"showGuideMenu"),!0))l.push(d.cR())
if(J.a1(b4.k(0,"showApiMenu"),!0))l.push(d.ct())
b4=A.at(l,b5)
s=d.gW()
if(s==="fullstack")e=A.r([d.q(a1,a6),d.q("/fullstack#features",a7),d.q("/fullstack/guides","Guides"),d.q("/fullstack/api","API"),d.q("/fullstack/whats-new","What's New"),d.q("/fullstack/changelog","Changelog"),d.q(a2,"Flint MCP"),d.q(b,"Home \u2197")],t.Y)
else if(s==="mcp")e=A.r([d.q(a2,a6),d.q("/mcp#quickstart","Quick Start"),d.q("/mcp#oauth","OAuth 2.1"),d.q("/mcp#tools","Tools & OpenAPI"),d.q("https://pub.dev/packages/flint_mcp",a8),d.q(b,a9)],t.Y)
else if(s==="client")e=A.r([d.q(a3,a6),d.q("/client#features",a7),d.q("/client#caching","Caching"),d.q("/client#channels","Real-Time"),d.q("https://pub.dev/packages/flint_client",a8),d.q(b,a9)],t.Y)
else if(s==="ai")e=A.r([d.q("/ai",a6),d.q("/ai#agents","Agents"),d.q("/ai#tools","Tool Policies"),d.q("/ai#chat","Streaming"),d.q("https://pub.dev/packages/flint_ai",a8),d.q(b,a9)],t.Y)
else{b5=t.Y
e=s==="hardware"?A.r([d.q(a4,a6),d.q("/hardware#sensors","Sensors"),d.q("/hardware#statemachine","State Machine"),d.q("/hardware#wokwi","Wokwi Simulator"),d.q("https://pub.dev/packages/flint_hardware",a8),d.q(b,a9)],b5):A.r([d.q(a1,a0),d.q("/guides","Guides"),d.q("/api","API"),d.q(a2,"MCP"),d.q(a3,"Client"),d.q("/ai","AI"),d.q("/examples","Examples"),d.q("/blog","Blog")],b5)}b5=A.at(e,A.a(c,B.d,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.t,c,c,c,c,c,c,c,c,c,c,c,c,6,c,c,c,c,c,c,c,c,c,c,A.a(c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,B.e,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c),c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c,c))
b7=d.cU()
b7=[new A.k(a5,A.h(B.a,c,B.cQ,B.a,B.a),A.j(c,[b4,b5,b7]))]
if(d.e)b7.push(d.cV())
if(d.f)b7.push(d.cQ())
if(d.r)b7.push(d.cs())
return new A.k(a5,A.h(B.a,c,b6,B.a,B.a),A.j(c,b7))},
gW(){var s,r="ecosystem",q=this.d,p=q.k(0,"activePillar"),o=p==null?null:J.E(p)
if(o!=null&&o.length!==0)return o
q=q.k(0,"currentPath")
s=q==null?null:J.E(q)
if(s==null)s=""
if(s==="/examples"||B.f.L(s,"/examples/"))return r
if(B.f.L(s,"/fullstack")||B.f.L(s,"/guides")||B.f.L(s,"/api")||B.f.L(s,"/whats-new")||B.f.L(s,"/changelog")||B.f.L(s,"/ui"))return"fullstack"
if(B.f.L(s,"/client"))return"client"
if(B.f.L(s,"/mcp"))return"mcp"
if(B.f.L(s,"/ai"))return"ai"
if(B.f.L(s,"/hardware"))return"hardware"
return r},
cR(){var s=null,r=A.aJ(["aria-label",this.f?"Close guide navigation":"Open guide navigation"],t.N,t.X),q=A.T(new A.c("rgba(52, 211, 153, 0.34)")),p=this.f,o=p?new A.c("rgba(52, 211, 153, 0.16)"):new A.b("color.panel",s)
q=A.a(s,B.d,s,s,s,o,s,q,s,s,s,s,s,s,s,s,s,new A.b("color.primary",s),s,s,B.cS,s,B.w,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.q,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.t,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,B.k,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s)
return A.aH(A.a5(p?B.Q:B.aI,s,17),B.i,q,new A.f_(this),r,B.v,B.n,B.u)},
ct(){var s=null,r=A.aJ(["aria-label",this.r?"Close API navigation":"Open API navigation"],t.N,t.X),q=A.T(new A.c("rgba(56, 189, 248, 0.34)")),p=this.r,o=p?new A.c("rgba(14, 165, 233, 0.18)"):new A.b("color.panel",s)
q=A.a(s,B.d,s,s,s,o,s,q,s,s,s,s,s,s,s,s,s,new A.b("color.accent",s),s,s,B.cN,s,B.w,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.q,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.t,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,B.k,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s)
return A.aH(A.a5(p?B.Q:B.aG,s,17),B.i,q,new A.eU(this),r,B.v,B.n,B.u)},
q(a,b){var s=null,r=A.a(s,s,s,s,s,new A.c("rgba(255, 255, 255, 0.06)"),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return A.ae(b,B.i,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.a2(0,0,3,new A.c("rgba(56, 189, 248, 0.28)")),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,13,700,s,s,s,s,s,r,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.dq,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,new A.au("all 160ms ease"),s,s,s,s,s,s,s),a,s,B.m,s)},
cU(){var s,r,q,p,o=this,n=null,m="radius.md",l="rgba(52, 211, 153, 0.34)",k="rgba(52, 211, 153, 0.1)",j="color.primary",i="auth.user",h=A.a(n,B.d,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.e,n,n,n,n,n,n,n,n,n,n,n,n,10,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),g=[]
if(o.gbA())g.push(A.ae("Write",B.i,A.a(n,n,n,n,n,new A.c(k),n,A.T(new A.c(l)),n,n,n,n,n,n,n,n,n,new A.b(j,n),n,n,n,n,B.t,n,n,n,n,n,n,n,n,n,n,13,800,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.a(n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.w,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,n,n,B.L,n,new A.b(m,n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),"/blog/write",n,B.m,n))
g.push(o.de())
s=o.d
if(J.a1(s.k(0,"isAuthenticated"),!0)||B.bb.gdN()!=null){r=A.a(n,B.d,n,n,n,new A.c(k),n,A.T(new A.c(l)),n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.t,n,n,n,n,n,n,n,n,n,n,n,n,8,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,A.a(n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.e,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,n,n,B.aA,n,new A.b("radius.pill",n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n)
q=A.h(B.a,n,A.a(n,n,n,n,n,new A.c("#6ee7b7"),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,8,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,9999,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,8,n,n,n,n),B.a,B.a)
p=A.j(n,B.i)
s=s.k(0,"currentUserLabel")
s=s==null?n:J.E(s)
if(s==null){s=B.T.bl(i).k(0,"name")
s=s==null?n:J.E(s)}if(s==null){s=B.T.bl(i).k(0,"email")
s=s==null?n:J.E(s)}if(s==null)s="Signed in"
s=A.x(s,A.a(n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,new A.b(j,n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,12,800,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n))
g.push(new A.k("div",A.h(B.a,n,r,B.a,B.a),A.j(n,[new A.k("div",q,p),s])))}g.push(A.ae("GitHub",B.i,A.a(n,n,n,n,n,new A.c("rgba(2, 132, 199, 0.08)"),n,A.T(new A.c("rgba(2, 132, 199, 0.28)")),n,n,n,n,n,n,n,n,n,new A.b("color.accent",n),n,n,B.cO,n,n,n,n,n,n,n,n,n,n,n,n,13,800,n,n,n,n,n,A.a(n,n,n,n,n,new A.c("rgba(2, 132, 199, 0.14)"),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.L,n,new A.b(m,n),n,n,n,n,n,n,n,n,n,n,n,n,n,new A.au("all 160ms ease"),n,n,n,n,n,n,n),"https://github.com/flint-dart/flint_dart","_blank",B.m,n))
g.push(A.aH("Menu",B.i,A.a(n,n,n,n,n,new A.b("color.panel",n),n,A.T(new A.c("rgba(51, 65, 85, 0.95)")),n,n,n,n,n,n,n,n,n,new A.b("color.muted",n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,12,800,n,n,n,n,n,n,n,n,n,n,n,A.a(n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,B.t,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),n,n,n,n,n,n,n,n,56,n,n,n,n,n,n,n,B.aA,n,new A.b(m,n),n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n,n),new A.f1(o),B.a,B.v,B.n,B.u))
return A.at(g,h)},
bU(a){return new A.bA($.hH().a,new A.f7(a),null,t.ch)},
de(){return this.bU(!1)},
cV(){var s,r,q,p=this,o=null,n="/fullstack",m="Overview",l="Features",k="Examples",j="div",i="/",h="Flint Dart Home",g="/mcp",f="Flint MCP",e="/client",d="Client SDK",c="/ai",b="AI Engine",a="/questions",a0="Questions",a1="pub.dev Package",a2="Fullstack Framework",a3="radius.md",a4="color.panel",a5="color.muted",a6="color.line",a7=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.a8,o,o,0,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,100),a8=A.ho("button",B.i,A.aJ(["type","button","aria-label","Close navigation","onClick",new A.f4(p),"style",B.a5],t.N,t.X)),a9=A.T(new A.c("rgba(71, 85, 105, 0.8)")),b0=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.a2(18,44,-28,new A.c("rgba(15, 23, 42, 0.22)")),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
b0=A.a(o,o,o,o,o,new A.b(a4,o),o,a9,o,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.a2(18,54,-24,new A.c("rgba(0, 0, 0, 0.58)")),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,b0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.a1,B.a7,new A.b(a3,o),o,12,o,o,o,o,o,o,o,o,o,12,o,o,o,o,new A.a3("min(360px, calc(100% - 24px))"),o,o,o,o)
a9=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,o,o,o,o,o,o,12,o,o,o,o,o,o,B.p,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
s=A.x("Navigation",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b("color.text",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,14,900,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))
r=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
a9=A.at([s,A.at([p.bU(!0),A.aH("Close",B.i,A.a(o,o,o,o,o,new A.b(a4,o),o,A.T(new A.c("rgba(51, 65, 85, 0.95)")),o,o,o,o,o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,58,o,o,o,o,o,o,o,B.dm,o,new A.b(a3,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),new A.f5(p),B.a,B.v,B.n,B.u)],r)],a9)
r=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.j,o,o,o,o,o,o,o,o,o,o,o,o,6,o,o,o,o,o,o,o,o,o,o,o,o,o,B.d9,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
s=[]
if(p.gW()==="fullstack")B.b.G(s,[A.x("FLINT FULLSTACK",B.cw),p.l(n,m),p.l("/fullstack#features",l),p.l("/fullstack/guides","Guides"),p.l("/fullstack/api","API Reference"),p.l("/fullstack/whats-new","What's New"),p.l("/fullstack/changelog","Changelog"),p.l("/fullstack/examples",k),new A.k(j,A.h(B.a,o,A.a(o,o,o,o,o,new A.b(a6,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.M,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.a,B.a),A.j(o,B.i)),A.x("PACKAGES",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,11,800,o,o,o,o,o,o,o,o,o,o,0.5,o,o,o,B.B,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(i,h),p.l(g,f),p.l(e,d),p.l(c,b),p.l("/blog","Blog"),p.l(a,a0)])
else if(p.gW()==="mcp")B.b.G(s,[A.x("FLINT MCP SERVER",B.cF),p.l(g,m),p.l("/mcp#quickstart","Quick Start"),p.l("/mcp#oauth","OAuth 2.1 & PKCE"),p.l("/mcp#tools","Tools & OpenAPI Actions"),p.l("https://pub.dev/packages/flint_mcp",a1),new A.k(j,A.h(B.a,o,A.a(o,o,o,o,o,new A.b(a6,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.M,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.a,B.a),A.j(o,B.i)),p.l(i,h),p.l(n,a2),p.l(e,d),p.l(c,b)])
else if(p.gW()==="client")B.b.G(s,[A.x("FLINT CLIENT SDK",B.ce),p.l(e,m),p.l("/client#features",l),p.l("/client#caching","Caching"),p.l("/client#channels","Real-Time Channels"),p.l("https://pub.dev/packages/flint_client",a1),new A.k(j,A.h(B.a,o,A.a(o,o,o,o,o,new A.b(a6,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.M,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.a,B.a),A.j(o,B.i)),p.l(i,h),p.l(n,a2),p.l(g,f),p.l(c,b)])
else if(p.gW()==="ai")B.b.G(s,[A.x("FLINT AI ENGINE",B.cs),p.l(c,m),p.l("/ai#agents","Agents & Workflows"),p.l("/ai#tools","Tool Policies"),p.l("/ai#chat","Streaming Chat"),p.l("https://pub.dev/packages/flint_ai",a1),new A.k(j,A.h(B.a,o,A.a(o,o,o,o,o,new A.b(a6,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.M,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.a,B.a),A.j(o,B.i)),p.l(i,h),p.l(n,a2),p.l(g,f),p.l(e,d)])
else if(p.gW()==="hardware")B.b.G(s,[A.x("FLINT HARDWARE (R&D)",B.co),p.l("/hardware",m),p.l("/hardware#sensors","Sensors & IMU"),p.l("/hardware#statemachine","State Machine"),p.l("/hardware#wokwi","Wokwi Simulator"),p.l("https://pub.dev/packages/flint_hardware",a1),new A.k(j,A.h(B.a,o,A.a(o,o,o,o,o,new A.b(a6,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.M,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),B.a,B.a),A.j(o,B.i)),p.l(i,h),p.l(n,a2),p.l(g,f),p.l(e,d),p.l(c,b)])
else{q=[p.l(i,"Flint Dart"),p.l(n,"Fullstack"),p.l("/guides","Guides"),p.l("/api","API"),p.l(g,"MCP"),p.l(e,"Client"),p.l(c,"AI"),p.l("/examples",k),p.l("/blog","Blog"),p.l(a,a0)]
if(p.gbA())q.push(p.l("/blog/write","Write Blog Post"))
B.b.G(s,q)}r=A.h(B.a,o,r,B.a,B.a)
s=A.j(o,s)
b0=A.h(B.a,o,b0,B.a,B.a)
s=A.j(o,[a9,new A.k(j,r,s)])
return new A.k(j,A.h(B.a,o,a7,B.a,B.a),A.j(o,[a8,new A.k(j,b0,s)]))},
cQ(){var s,r,q=null,p="radius.md",o="color.panel",n=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.t,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,B.a8,q,q,0,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,100),m=t.N,l=A.ho("button",B.i,A.aJ(["type","button","aria-label","Close guide navigation","onClick",new A.eX(this),"style",B.a5],m,t.X)),k=A.T(new A.c("rgba(71, 85, 105, 0.8)")),j=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a2(18,44,-28,new A.c("rgba(15, 23, 42, 0.22)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
j=A.a(q,q,q,q,q,new A.b(o,q),q,k,q,q,q,q,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a2(18,54,-24,new A.c("rgba(0, 0, 0, 0.58)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,q,q,j,q,q,q,new A.a3("calc(100vh - 104px)"),q,q,q,q,q,q,q,B.aW,q,q,q,B.k,B.a7,new A.b(p,q),q,16,q,q,q,q,q,q,q,q,q,82,q,q,q,q,q,q,q,q,q)
k=A.a(q,B.d,q,q,q,q,q,q,A.W(new A.c("rgba(30, 41, 59, 1)"),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,B.p,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.q(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a(q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.at([A.a5(B.aI,B.V,16),A.x("Guides",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,14,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],s)
r=A.a(q,B.d,q,q,q,new A.b(o,q),q,A.T(new A.c("rgba(51, 65, 85, 0.95)")),q,q,q,q,q,q,q,q,q,new A.b("color.muted",q),q,q,q,q,B.w,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,B.q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.k,q,new A.b(p,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,q,q)
k=A.at([s,A.aH(A.a5(B.Q,q,16),B.i,r,new A.eY(this),B.hR,B.v,B.n,B.u)],k)
r=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.q(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=this.d.k(0,"initialSection")
s=s==null?q:J.E(s)
if(s==null)s="introduction"
m=A.aa(m,t.y)
if(B.b.F(B.fH,s))m.j(0,"start",!0)
if(B.b.F(B.fQ,s))m.j(0,"routing",!0)
if(B.b.F(B.fK,s))m.j(0,"middleware",!0)
if(B.b.F(B.fx,s))m.j(0,"auth",!0)
if(B.b.F(B.f8,s))m.j(0,"data",!0)
if(B.b.F(B.fy,s))m.j(0,"ui",!0)
if(B.b.F(B.fb,s))m.j(0,"background",!0)
if(B.b.F(B.fm,s))m.j(0,"reference",!0)
r=A.h(B.a,q,r,B.a,B.a)
m=A.j(q,[new A.d5(s,!0,m,q)])
j=A.h(B.a,q,j,B.a,B.a)
m=A.j(q,[k,new A.k("div",r,m)])
return new A.k("div",A.h(B.a,q,n,B.a,B.a),A.j(q,[l,new A.k("div",j,m)]))},
cs(){var s,r,q=null,p="radius.md",o="color.panel",n=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.t,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,B.a8,q,q,0,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,100),m=A.ho("button",B.i,A.aJ(["type","button","aria-label","Close API navigation","onClick",new A.eR(this),"style",B.a5],t.N,t.X)),l=A.T(new A.c("rgba(71, 85, 105, 0.8)")),k=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a2(18,44,-28,new A.c("rgba(15, 23, 42, 0.22)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
k=A.a(q,q,q,q,q,new A.b(o,q),q,l,q,q,q,q,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a2(18,54,-24,new A.c("rgba(0, 0, 0, 0.58)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,q,q,k,q,q,q,new A.a3("calc(100vh - 104px)"),q,q,q,q,q,q,q,B.aW,q,q,q,B.k,B.a7,new A.b(p,q),q,16,q,q,q,q,q,q,q,q,q,82,q,q,q,q,q,q,q,q,q)
l=A.a(q,B.d,q,q,q,q,q,q,A.W(new A.c("rgba(30, 41, 59, 1)"),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,B.p,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.q(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a(q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.at([A.a5(B.aG,B.Z,16),A.x("API",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,14,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],s)
r=A.a(q,B.d,q,q,q,new A.b(o,q),q,A.T(new A.c("rgba(51, 65, 85, 0.95)")),q,q,q,q,q,q,q,q,q,new A.b("color.muted",q),q,q,q,q,B.w,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,B.q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.k,q,new A.b(p,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,q,q)
l=A.at([s,A.aH(A.a5(B.Q,q,16),B.i,r,new A.eS(this),B.hQ,B.v,B.n,B.u)],l)
r=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.q(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=this.d.k(0,"initialSection")
s=s==null?q:J.E(s)
if(s==null)s="flint-class"
r=A.h(B.a,q,r,B.a,B.a)
s=A.j(q,[new A.cK(s,!0,q)])
k=A.h(B.a,q,k,B.a,B.a)
s=A.j(q,[l,new A.k("div",r,s)])
return new A.k("div",A.h(B.a,q,n,B.a,B.a),A.j(q,[m,new A.k("div",k,s)]))},
l(a,b){var s=null
return A.ae(b,B.i,A.a(s,s,s,s,s,new A.b("color.panel",s),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,B.r,s,s,s,s,s,s,s,s,s,s,14,800,s,s,s,s,s,A.a(s,s,s,s,s,new A.c("rgba(255, 255, 255, 0.07)"),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.d2,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),a,s,B.m,s)}}
A.f_.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.K(new A.eZ(s))},
$S:1}
A.eZ.prototype={
$0(){var s=this.a
s.e=!1
s.f=!s.f},
$S:0}
A.eU.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.K(new A.eT(s))},
$S:1}
A.eT.prototype={
$0(){var s=this.a
s.f=s.e=!1
s.r=!s.r},
$S:0}
A.f1.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.K(new A.f0(s))},
$S:1}
A.f0.prototype={
$0(){var s=this.a
s.r=s.f=!1
s.e=!0},
$S:0}
A.f7.prototype={
$1(a){var s=null,r=t.W.a(a)===B.z,q=r?"Switch to light mode":"Switch to dark mode",p=A.aJ(["aria-label",q,"title",q],t.N,t.X),o=this.a,n=o?B.a9:38,m=o?B.av:B.k,l=A.T(new A.b("color.line",s)),k=o?8:s
n=A.a(s,B.d,s,s,s,new A.b("color.panel",s),s,l,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,B.w,s,s,s,s,s,s,s,s,s,s,s,s,k,s,s,s,38,A.a(s,s,s,s,s,new A.b("color.panelStrong",s),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.primary",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,B.q,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,m,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,new A.au("all 160ms ease"),s,s,n,s,s,s,s)
m=[A.a5(r?B.e8:B.ec,s,17)]
if(o){o=r?"Light mode":"Dark mode"
m.push(A.x(o,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)))}return A.aH(s,m,n,new A.f6(),p,B.v,B.n,B.u)},
$S:33}
A.f6.prototype={
$1(a){var s,r,q,p
A.ai(a)
s=$.hH()
r=s.a
q=r.a===B.z?B.O:B.z
r.a=r.$ti.c.a(q)
r.cb()
p=s.c
if(s.b!=null&&p!=null&&p.length!==0)A.e(A.e(v.G.window).localStorage).setItem(p,q.c)
s.bw(q)
return q},
$S:1}
A.f4.prototype={
$1(a){var s=this.a
return s.K(new A.f3(s))},
$S:2}
A.f3.prototype={
$0(){return this.a.e=!1},
$S:0}
A.f5.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.K(new A.f2(s))},
$S:1}
A.f2.prototype={
$0(){return this.a.e=!1},
$S:0}
A.eX.prototype={
$1(a){var s=this.a
return s.K(new A.eW(s))},
$S:2}
A.eW.prototype={
$0(){return this.a.f=!1},
$S:0}
A.eY.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.K(new A.eV(s))},
$S:1}
A.eV.prototype={
$0(){return this.a.f=!1},
$S:0}
A.eR.prototype={
$1(a){var s=this.a
return s.K(new A.eQ(s))},
$S:2}
A.eQ.prototype={
$0(){return this.a.r=!1},
$S:0}
A.eS.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.K(new A.eP(s))},
$S:1}
A.eP.prototype={
$0(){return this.a.r=!1},
$S:0}
A.ci.prototype={
ao(a){t.D.a(a)
this.sbk(a.y)
this.z=a.z},
O(){var s=null,r=$.jQ(),q=this.y,p=this.z,o=A.h(B.a,s,B.cp,B.a,B.a)
p=A.j(s,[p])
return new A.k("div",A.h(B.a,s,r,B.a,B.a),A.j(s,[new A.ds(q,s),new A.cY(q,s),new A.k("div",o,p),new A.d2(s)]))},
sbk(a){this.y=t.P.a(a)}}
A.hK.prototype={}
A.fE.prototype={}
A.cp.prototype={$ikx:1}
A.fF.prototype={
$1(a){return this.a.$1(A.e(a))},
$S:7}
A.hv.prototype={
$1(a){return new A.bt(t.P.a(a),null)},
$S:34};(function aliases(){var s=J.aV.prototype
s.co=s.i
s=A.i.prototype
s.bs=s.bm
s=A.X.prototype
s.cn=s.ba
s.cm=s.b3})();(function installTearOffs(){var s=hunkHelpers._static_1,r=hunkHelpers._static_0,q=hunkHelpers._instance_0u,p=hunkHelpers.installStaticTearOff
s(A,"m_","kG",6)
s(A,"m0","kH",6)
s(A,"m1","kI",6)
r(A,"jm","lR",0)
s(A,"m5","lb",14)
q(A.X.prototype,"gaB","X",0)
q(A.U.prototype,"gaB","X",0)
s(A,"ic","mt",36)
q(A.bA.prototype,"gaB","X",0)
s(A,"jx","lj",37)
p(A,"mr",1,null,["$2$unitlessNumber","$1"],["l",function(a){return A.l(a,!1)}],25,0)
q(A.bv.prototype,"gaB","X",0)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.v,null)
q(A.v,[A.hN,J.d9,A.cg,J.b3,A.N,A.D,A.fd,A.i,A.aK,A.c7,A.cm,A.ak,A.ck,A.aO,A.bQ,A.aQ,A.bg,A.aX,A.fu,A.f8,A.bS,A.cz,A.S,A.eJ,A.c5,A.bb,A.c4,A.bY,A.ct,A.dS,A.dE,A.e2,A.aB,A.dX,A.fY,A.fW,A.dT,A.ad,A.ax,A.dV,A.be,A.Y,A.dU,A.dD,A.e0,A.fw,A.e_,A.cs,A.cR,A.cV,A.fT,A.fD,A.dt,A.cj,A.fG,A.ez,A.C,A.ab,A.e3,A.bB,A.cX,A.e8,A.em,A.co,A.dQ,A.z,A.bT,A.d_,A.cq,A.dB,A.bN,A.c,A.m,A.d3,A.e9,A.aT,A.I,A.dK,A.b,A.d0,A.ey,A.a6,A.aL,A.fa,A.q,A.a3,A.d4,A.an,A.ap,A.a2,A.al,A.fk,A.d1,A.eb,A.fc,A.ej,A.du,A.fq,A.ea,A.el,A.ft,A.au,A.hT,A.a_,A.t,A.ex,A.b0,A.hK,A.cp])
q(J.d9,[J.db,J.bW,J.c_,J.bZ,J.c0,J.bX,J.b9])
q(J.c_,[J.aV,J.F,A.bx,A.ca])
q(J.aV,[J.dv,J.bd,J.aU])
r(J.da,A.cg)
r(J.eE,J.F)
q(J.bX,[J.bV,J.dc])
q(A.N,[A.df,A.aM,A.dd,A.dN,A.dA,A.dW,A.c1,A.cN,A.aG,A.cl,A.dM,A.bc,A.cU])
r(A.bC,A.D)
r(A.bP,A.bC)
q(A.i,[A.u,A.a7,A.ah,A.cr,A.dR,A.e1,A.bF])
q(A.u,[A.af,A.ba,A.eK,A.L])
r(A.b5,A.a7)
q(A.af,[A.P,A.dZ])
q(A.aO,[A.bD,A.bE])
r(A.n,A.bD)
r(A.G,A.bE)
q(A.aQ,[A.cQ,A.cP,A.dI,A.hp,A.hr,A.fA,A.fz,A.h1,A.fP,A.fi,A.fy,A.eM,A.es,A.et,A.eo,A.ep,A.er,A.hx,A.ht,A.hu,A.hC,A.hD,A.h8,A.h9,A.ha,A.hb,A.hc,A.hf,A.hg,A.h4,A.h5,A.fg,A.fl,A.fm,A.fb,A.hy,A.hz,A.ek,A.fn,A.fo,A.eD,A.eB,A.eC,A.ee,A.eg,A.f_,A.eU,A.f1,A.f7,A.f6,A.f4,A.f5,A.eX,A.eY,A.eR,A.eS,A.fF,A.hv])
q(A.cQ,[A.ei,A.eF,A.hq,A.h2,A.hd,A.fQ,A.eN,A.fU,A.en,A.hi,A.h0,A.ec])
r(A.o,A.bQ)
q(A.aX,[A.bR,A.cy])
r(A.bu,A.bR)
r(A.cc,A.aM)
q(A.dI,[A.dC,A.br])
q(A.S,[A.aI,A.dY])
q(A.ca,[A.di,A.by])
q(A.by,[A.cu,A.cw])
r(A.cv,A.cu)
r(A.c8,A.cv)
r(A.cx,A.cw)
r(A.c9,A.cx)
q(A.c8,[A.dj,A.dk])
q(A.c9,[A.dl,A.dm,A.dn,A.dp,A.dq,A.cb,A.dr])
r(A.cA,A.dW)
q(A.cP,[A.fB,A.fC,A.fX,A.fH,A.fL,A.fK,A.fJ,A.fI,A.fO,A.fN,A.fM,A.fj,A.fx,A.h7,A.ew,A.eq,A.ev,A.eu,A.hh,A.fh,A.ff,A.eA,A.ed,A.ef,A.eZ,A.eT,A.f0,A.f3,A.f2,A.eW,A.eV,A.eQ,A.eP])
r(A.cn,A.dV)
r(A.bh,A.cy)
r(A.de,A.c1)
r(A.eG,A.cR)
q(A.cV,[A.eI,A.eH])
r(A.fS,A.fT)
q(A.aG,[A.cd,A.d8])
q(A.z,[A.X,A.aR,A.b7,A.aq,A.b6])
q(A.X,[A.U,A.cY,A.ds])
q(A.U,[A.bA,A.bv,A.cK,A.d5,A.bt,A.d2,A.ci])
r(A.dP,A.bN)
r(A.dh,A.dP)
q(A.fD,[A.aF,A.ar,A.b4,A.cZ,A.cJ,A.c2,A.bz,A.fp,A.dL,A.cT,A.bO])
q(A.aq,[A.bs,A.fe,A.d6,A.cS,A.k,A.d7,A.dg,A.dz])
r(A.fE,A.dD)
s(A.bC,A.ck)
s(A.cu,A.D)
s(A.cv,A.ak)
s(A.cw,A.D)
s(A.cx,A.ak)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{f:"int",J:"double",bp:"num",d:"String",R:"bool",ab:"Null",B:"List",v:"Object",ag:"Map",O:"JSObject"},mangledNames:{},types:["~()","~(v)","~(@)","R(d)","d(C<d,v?>)","R(C<d,v?>)","~(~())","~(O)","ab(O)","ab(@)","ab()","C<d,@>(@,@)","~(v?,v?)","R(z)","@(@)","ab(v,aY)","~(f,@)","ab(@,aY)","R(d?)","@(@,d)","d(C<d,m>)","d(C<ar,m>)","d(C<aF,m>)","aA<~>(bT,f)","aA<~>()","d(v?{unitlessNumber:R})","ab(~())","d(a6)","d(al)","d(au)","aq(t)","R(+(d,d))","~(d,v?)","bs(ar)","bt(ag<d,@>)","@(d)","z(v?)","d(v)","d(d?)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.n&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.G&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.l_(v.typeUniverse,JSON.parse('{"dv":"aV","bd":"aV","aU":"aV","mB":"bx","db":{"R":[],"K":[]},"bW":{"K":[]},"c_":{"O":[]},"aV":{"O":[]},"F":{"B":["1"],"u":["1"],"O":[],"i":["1"]},"da":{"cg":[]},"eE":{"F":["1"],"B":["1"],"u":["1"],"O":[],"i":["1"]},"b3":{"Z":["1"]},"bX":{"J":[],"bp":[]},"bV":{"J":[],"f":[],"bp":[],"K":[]},"dc":{"J":[],"bp":[],"K":[]},"b9":{"d":[],"f9":[],"K":[]},"df":{"N":[]},"bP":{"D":["f"],"ck":["f"],"B":["f"],"u":["f"],"i":["f"],"D.E":"f"},"u":{"i":["1"]},"af":{"u":["1"],"i":["1"]},"aK":{"Z":["1"]},"a7":{"i":["2"],"i.E":"2"},"b5":{"a7":["1","2"],"u":["2"],"i":["2"],"i.E":"2"},"c7":{"Z":["2"]},"P":{"af":["2"],"u":["2"],"i":["2"],"i.E":"2","af.E":"2"},"ah":{"i":["1"],"i.E":"1"},"cm":{"Z":["1"]},"bC":{"D":["1"],"ck":["1"],"B":["1"],"u":["1"],"i":["1"]},"n":{"bD":[],"aO":[]},"G":{"bE":[],"aO":[]},"bQ":{"ag":["1","2"]},"o":{"bQ":["1","2"],"ag":["1","2"]},"cr":{"i":["1"],"i.E":"1"},"bg":{"Z":["1"]},"bR":{"aX":["1"],"ch":["1"],"u":["1"],"i":["1"]},"bu":{"bR":["1"],"aX":["1"],"ch":["1"],"u":["1"],"i":["1"]},"cc":{"aM":[],"N":[]},"dd":{"N":[]},"dN":{"N":[]},"cz":{"aY":[]},"aQ":{"aS":[]},"cP":{"aS":[]},"cQ":{"aS":[]},"dI":{"aS":[]},"dC":{"aS":[]},"br":{"aS":[]},"dA":{"N":[]},"aI":{"S":["1","2"],"iC":["1","2"],"ag":["1","2"],"S.K":"1","S.V":"2"},"ba":{"u":["1"],"i":["1"],"i.E":"1"},"c5":{"Z":["1"]},"eK":{"u":["1"],"i":["1"],"i.E":"1"},"bb":{"Z":["1"]},"L":{"u":["C<1,2>"],"i":["C<1,2>"],"i.E":"C<1,2>"},"c4":{"Z":["C<1,2>"]},"bD":{"aO":[]},"bE":{"aO":[]},"bY":{"ku":[],"f9":[]},"ct":{"cf":[],"bw":[]},"dR":{"i":["cf"],"i.E":"cf"},"dS":{"Z":["cf"]},"dE":{"bw":[]},"e1":{"i":["bw"],"i.E":"bw"},"e2":{"Z":["bw"]},"bx":{"O":[],"K":[]},"ca":{"O":[]},"di":{"O":[],"K":[]},"by":{"as":["1"],"O":[]},"c8":{"D":["J"],"B":["J"],"as":["J"],"u":["J"],"O":[],"i":["J"],"ak":["J"]},"c9":{"D":["f"],"B":["f"],"as":["f"],"u":["f"],"O":[],"i":["f"],"ak":["f"]},"dj":{"D":["J"],"B":["J"],"as":["J"],"u":["J"],"O":[],"i":["J"],"ak":["J"],"K":[],"D.E":"J"},"dk":{"D":["J"],"B":["J"],"as":["J"],"u":["J"],"O":[],"i":["J"],"ak":["J"],"K":[],"D.E":"J"},"dl":{"D":["f"],"B":["f"],"as":["f"],"u":["f"],"O":[],"i":["f"],"ak":["f"],"K":[],"D.E":"f"},"dm":{"D":["f"],"B":["f"],"as":["f"],"u":["f"],"O":[],"i":["f"],"ak":["f"],"K":[],"D.E":"f"},"dn":{"D":["f"],"B":["f"],"as":["f"],"u":["f"],"O":[],"i":["f"],"ak":["f"],"K":[],"D.E":"f"},"dp":{"D":["f"],"B":["f"],"as":["f"],"u":["f"],"O":[],"i":["f"],"ak":["f"],"K":[],"D.E":"f"},"dq":{"D":["f"],"B":["f"],"as":["f"],"u":["f"],"O":[],"i":["f"],"ak":["f"],"K":[],"D.E":"f"},"cb":{"D":["f"],"B":["f"],"as":["f"],"u":["f"],"O":[],"i":["f"],"ak":["f"],"K":[],"D.E":"f"},"dr":{"D":["f"],"B":["f"],"as":["f"],"u":["f"],"O":[],"i":["f"],"ak":["f"],"K":[],"D.E":"f"},"dW":{"N":[]},"cA":{"aM":[],"N":[]},"ad":{"Z":["1"]},"bF":{"i":["1"],"i.E":"1"},"ax":{"N":[]},"cn":{"dV":["1"]},"Y":{"aA":["1"]},"bh":{"aX":["1"],"iD":["1"],"ch":["1"],"u":["1"],"i":["1"]},"cs":{"Z":["1"]},"D":{"B":["1"],"u":["1"],"i":["1"]},"S":{"ag":["1","2"]},"aX":{"ch":["1"],"u":["1"],"i":["1"]},"cy":{"aX":["1"],"ch":["1"],"u":["1"],"i":["1"]},"dY":{"S":["d","@"],"ag":["d","@"],"S.K":"d","S.V":"@"},"dZ":{"af":["d"],"u":["d"],"i":["d"],"i.E":"d","af.E":"d"},"c1":{"N":[]},"de":{"N":[]},"J":{"bp":[]},"f":{"bp":[]},"B":{"u":["1"],"i":["1"]},"cf":{"bw":[]},"d":{"f9":[]},"cN":{"N":[]},"aM":{"N":[]},"aG":{"N":[]},"cd":{"N":[]},"d8":{"N":[]},"cl":{"N":[]},"dM":{"N":[]},"bc":{"N":[]},"cU":{"N":[]},"dt":{"N":[]},"cj":{"N":[]},"e3":{"aY":[]},"bB":{"ky":[]},"X":{"z":[]},"U":{"X":[],"z":[]},"aq":{"z":[]},"aR":{"z":[]},"b7":{"z":[]},"b6":{"z":[]},"bA":{"U":["@"],"X":[],"z":[],"U.0":"@"},"dh":{"bN":[]},"dP":{"bN":[]},"bs":{"z":[]},"bv":{"U":["@"],"X":[],"z":[],"U.0":"@"},"fe":{"z":[]},"d6":{"z":[]},"cS":{"z":[]},"k":{"z":[]},"d7":{"z":[]},"dg":{"z":[]},"dz":{"z":[]},"cK":{"U":["@"],"X":[],"z":[],"U.0":"@"},"d5":{"U":["@"],"X":[],"z":[],"U.0":"@"},"bt":{"U":["@"],"X":[],"z":[],"U.0":"@"},"cY":{"X":[],"z":[]},"d2":{"U":["@"],"X":[],"z":[],"U.0":"@"},"ds":{"X":[],"z":[]},"ci":{"U":["@"],"X":[],"z":[],"U.0":"@"},"fE":{"dD":["1"]},"cp":{"kx":["1"]},"kf":{"B":["f"],"u":["f"],"i":["f"]},"kE":{"B":["f"],"u":["f"],"i":["f"]},"kD":{"B":["f"],"u":["f"],"i":["f"]},"kd":{"B":["f"],"u":["f"],"i":["f"]},"kB":{"B":["f"],"u":["f"],"i":["f"]},"ke":{"B":["f"],"u":["f"],"i":["f"]},"kC":{"B":["f"],"u":["f"],"i":["f"]},"kb":{"B":["J"],"u":["J"],"i":["J"]},"kc":{"B":["J"],"u":["J"],"i":["J"]}}'))
A.kZ(v.typeUniverse,JSON.parse('{"u":1,"bC":1,"by":1,"cy":1,"cR":2,"cV":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type",f:"https://github.com/flint-dart/flint-client"}
var t=(function rtii(){var s=A.aj
return{n:s("ax"),q:s("aF"),E:s("bP"),J:s("o<d,v?>"),R:s("bu<d>"),x:s("m"),r:s("u<@>"),C:s("N"),dH:s("X"),ex:s("X(ag<d,@>)"),w:s("z"),W:s("ar"),Z:s("aS"),gB:s("bv"),fd:s("t"),V:s("i<@>"),Y:s("F<z>"),l:s("F<t>"),eO:s("F<O>"),p:s("F<a6>"),f:s("F<v>"),L:s("F<+(d,d)>"),s:s("F<d>"),O:s("F<aL>"),b:s("F<@>"),dC:s("F<f>"),d4:s("F<d?>"),T:s("bW"),m:s("O"),g:s("aU"),aU:s("as<@>"),fo:s("a6"),U:s("B<z>"),gk:s("B<+(d,d)>"),c:s("B<@>"),ah:s("C<aF,m>"),ce:s("C<ar,m>"),dv:s("C<d,m>"),t:s("C<d,@>"),d:s("C<d,v?>"),A:s("ag<d,co>"),P:s("ag<d,@>"),I:s("ag<@,@>"),G:s("ag<d,v?>"),a:s("ab"),K:s("v"),gT:s("mC"),bQ:s("+()"),fz:s("+(d,d)"),g4:s("+(d,d,B<+(d,d)>?)"),cz:s("cf"),cq:s("ch<d>"),D:s("ci"),j:s("aY"),ch:s("bA<ar>"),eh:s("U<@>"),N:s("d"),dl:s("al"),bc:s("au"),dm:s("K"),eK:s("aM"),ak:s("bd"),B:s("ah<d>"),cp:s("cn<cq>"),k:s("co"),bJ:s("Y<cq>"),_:s("Y<@>"),fJ:s("Y<f>"),fl:s("Y<X(ag<d,@>)?>"),y:s("R"),al:s("R(v)"),h:s("R(d)"),i:s("J"),z:s("@"),fO:s("@()"),v:s("@(v)"),Q:s("@(v,aY)"),S:s("f"),eH:s("aA<ab>?"),an:s("O?"),bM:s("B<@>?"),X:s("v?"),dk:s("d?"),F:s("be<@,@>?"),e:s("e_?"),u:s("R?"),cD:s("J?"),h6:s("f?"),cg:s("bp?"),g5:s("~()?"),bX:s("~(O)?"),o:s("bp"),H:s("~"),M:s("~()"),cA:s("~(d,@)"),as:s("~(f,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.f1=J.d9.prototype
B.b=J.F.prototype
B.A=J.bV.prototype
B.aM=J.bX.prototype
B.f=J.b9.prototype
B.f2=J.aU.prototype
B.f3=J.c_.prototype
B.aX=J.dv.prototype
B.ab=J.bd.prototype
B.d=new A.cJ("center",2,"center")
B.l=new A.c("transparent")
B.b0=new A.ap(1,B.l,"solid")
B.bz=new A.c("rgba(255, 255, 255, 0.05)")
B.b1=new A.ap(1,B.bz,"solid")
B.bm=new A.c("rgba(0, 0, 0, 0)")
B.b2=new A.ap(0,B.bm,"solid")
B.bI=new A.c("rgba(255, 255, 255, 0.06)")
B.b3=new A.ap(1,B.bI,"solid")
B.ap=new A.c("rgba(255, 255, 255, 0.08)")
B.b6=new A.ap(1,B.ap,"solid")
B.b7=new A.aF(1024,2,"lg")
B.b8=new A.aF(1280,3,"xl")
B.b9=new A.aF(640,0,"sm")
B.ba=new A.aF(768,1,"md")
B.k8=new A.bO(0,"solid")
B.u=new A.bO(2,"outline")
B.H=new A.bO(3,"ghost")
B.T=new A.dh()
B.bb=new A.e8()
B.R=new A.ea()
B.bc=new A.eb()
B.x=new A.el()
B.o=new A.d4()
B.ac=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.bd=function() {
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
B.bi=function(getTagFallback) {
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
B.be=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.bh=function(hooks) {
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
B.bg=function(hooks) {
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
B.bf=function(hooks) {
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
B.ad=function(hooks) { return hooks; }

B.S=new A.eG()
B.bj=new A.dt()
B.bk=new A.fc()
B.Y=new A.fd()
B.ae=new A.fq()
B.y=new A.fw()
B.U=new A.e3()
B.I=new A.c("#34d399")
B.af=new A.c("rgba(5, 7, 13, 0.94)")
B.bp=new A.c("rgba(6, 182, 212, 0.05)")
B.bn=new A.c("rgba(6, 182, 212, 0.12)")
B.bo=new A.c("rgba(6, 182, 212, 0.25)")
B.ag=new A.c("#f97316")
B.D=new A.c("#06b6d4")
B.bu=new A.c("rgba(255, 255, 255, 0.02)")
B.V=new A.c("#a7f3d0")
B.Z=new A.c("#bae6fd")
B.a_=new A.c("#f59e0b")
B.by=new A.c("#ef4444")
B.ak=new A.c("#a78bfa")
B.al=new A.c("#94a3b8")
B.bL=new A.c("rgba(3, 7, 18, 0.85)")
B.W=new A.c("#38bdf8")
B.J=new A.c("#10b981")
B.bR=new A.c("rgba(56, 189, 248, 0.15)")
B.am=new A.c("#cbd5e1")
B.ao=new A.c("rgba(6, 182, 212, 0.3)")
B.c0=new A.c("rgba(255, 255, 255, 0.04)")
B.c2=new A.c("#050b14")
B.ar=new A.cT(1,"sm")
B.v=new A.cT(2,"md")
B.c7=new A.ej("pointer")
B.c8=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aB=new A.q(8,null,null,null)
B.e=new A.b4("flex",3,"flex")
B.q=new A.c2("center",2,"center")
B.c9=new A.m(null,B.aB,null,null,null,null,null,null,B.e,12,null,null,B.q,null,null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dp=new A.q(80,36,80,36)
B.ca=new A.m(B.dp,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cc=new A.m(null,null,null,null,null,null,null,null,B.e,8,B.d,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.C=new A.d1('ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace')
B.cd=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.C,11,null,null,null,B.am,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.B=new A.q(null,null,4,null)
B.ce=new A.m(null,B.B,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.W,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cf=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.C,14,900,null,null,B.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.p=new A.c2("space-between",5,"between")
B.cg=new A.m(null,null,null,null,null,null,null,null,B.e,null,B.d,null,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ch=new A.m(null,null,null,null,null,null,null,null,B.e,6,B.d,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cj=new A.m(null,null,null,null,null,null,null,null,B.e,12,B.d,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.h=new A.a3("100%")
B.b_=new A.cJ("flex-start",0,"start")
B.ck=new A.m(null,null,B.h,null,0,null,null,null,null,16,B.b_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cl=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,12,900,null,0.5,B.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.j=new A.b4("grid",5,"grid")
B.cm=new A.m(null,null,null,null,150,null,null,null,B.j,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cn=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"scale(1)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dk=new A.q(64,56,64,56)
B.E=new A.m(B.dk,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.co=new A.m(null,B.B,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.ag,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.N=new A.cZ("column",2,"column")
B.cp=new A.m(null,null,B.h,null,null,null,null,null,B.e,null,B.d,null,null,null,B.N,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cq=new A.m(null,null,null,null,null,720,null,null,B.j,8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.t=new A.b4("none",6,"none")
B.cr=new A.m(null,null,null,null,null,null,null,null,B.t,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cs=new A.m(null,B.B,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.ak,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ct=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,22,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bP=new A.c("#64748b")
B.cu=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,700,null,null,B.bP,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dn=new A.q(72,80,72,80)
B.F=new A.m(B.dn,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ds=new A.q(96,80,96,80)
B.cv=new A.m(B.ds,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cw=new A.m(null,B.B,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cx=new A.m(null,null,B.h,null,null,null,null,null,B.j,32,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.du=new A.q(null,12,null,12)
B.cy=new A.m(B.du,null,null,null,null,null,34,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.X=new A.du("hidden")
B.cz=new A.m(null,null,null,null,0,null,null,null,B.e,10,B.d,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.X,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cA=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(16px)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.a0=new A.m(null,null,null,null,null,null,null,null,B.j,6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cB=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cC=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,900,null,0.5,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dd=new A.q(32,16,32,16)
B.aY=new A.bz("relative",1,"relative")
B.di=new A.q(56,36,56,36)
B.G=new A.m(B.di,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cD=new A.m(B.dd,null,B.h,null,0,B.h,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.aY,null,null,null,null,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.G,B.E,B.F,null)
B.cE=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,10,800,null,null,B.I,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cF=new A.m(null,B.B,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.J,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.an=new A.c("#f8fafc")
B.cG=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"hidden",null,null,null,null,null,null,null,null,null,null,B.C,13,null,null,null,B.an,null,null,null,"ellipsis","nowrap",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.a1=new A.q(18,18,18,18)
B.c1=new A.c("#e2e8f0")
B.bv=new A.c("#030712")
B.cH=new A.m(B.a1,null,null,null,null,null,null,380,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"auto",null,null,null,null,null,null,null,null,null,null,B.C,12.5,null,1.6,null,B.c1,null,null,null,null,"pre",null,null,null,null,B.bv,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cI=new A.m(null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"hidden",null,null,null,null,null,null,null,null,null,null,null,12,null,null,null,B.al,null,null,null,"ellipsis","nowrap",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aq=new A.c("rgba(52, 211, 153, 0.08)")
B.cJ=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.V,null,null,null,null,null,null,null,null,null,B.aq,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cK=new A.m(null,null,null,null,null,null,null,null,B.e,36,null,null,B.p,null,null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dy=new A.q(null,8,null,8)
B.cL=new A.m(B.dy,null,null,null,null,null,28,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.as=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(0)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.at=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,900,null,0.5,B.D,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ah=new A.c("rgba(15, 23, 42, 0.72)")
B.cN=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,null,null,null,null,null,null,null,null,null,B.ah,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bC=new A.c("rgba(52, 211, 153, 0.1)")
B.bD=new A.c("rgba(52, 211, 153, 0.2)")
B.b5=new A.ap(1,B.bD,"solid")
B.au=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.V,null,null,null,null,null,null,null,null,null,B.bC,null,null,B.b5,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bH=new A.c("rgba(14, 165, 233, 0.1)")
B.bS=new A.c("rgba(56, 189, 248, 0.32)")
B.b4=new A.ap(1,B.bS,"solid")
B.cO=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.Z,null,null,null,null,null,null,null,null,null,B.bH,null,null,B.b4,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cP=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"scale(0.95)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.d5=new A.q(14,20,14,20)
B.d6=new A.q(14,36,14,36)
B.cM=new A.m(B.d6,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.d7=new A.q(14,56,14,56)
B.ci=new A.m(B.d7,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.d8=new A.q(14,80,14,80)
B.cb=new A.m(B.d8,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cQ=new A.m(B.d5,null,B.h,null,null,B.h,null,null,B.e,16,B.d,null,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.cM,B.ci,B.cb,null)
B.cR=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cS=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.V,null,null,null,null,null,null,null,null,null,B.ah,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dw=new A.q(null,18,null,18)
B.cT=new A.m(B.dw,null,null,null,null,null,46,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dr=new A.q(96,56,96,56)
B.cU=new A.m(B.dr,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.dv=new A.q(null,14,null,14)
B.cV=new A.m(B.dv,null,null,null,null,null,40,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cW=new A.m(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(-16px)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cX=new A.m(null,null,null,null,260,380,null,null,B.j,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cY=new A.m(null,null,null,null,null,null,null,null,B.j,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.cZ=new A.m(null,null,B.h,null,null,null,null,null,B.j,24,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.d_=new A.m(null,null,null,null,null,null,null,null,B.e,12,B.d,null,null,null,null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.d0=new A.m(null,null,B.h,null,null,null,null,null,null,24,B.d,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.r=new A.b4("block",0,"block")
B.w=new A.b4("inline-flex",4,"inlineFlex")
B.k=new A.q(0,0,0,0)
B.av=new A.q(0,12,0,12)
B.aw=new A.q(10,14,10,14)
B.d1=new A.q(10,16,10,16)
B.d2=new A.q(11,12,11,12)
B.d3=new A.q(12,16,12,16)
B.d4=new A.q(12,null,4,null)
B.ax=new A.q(14,14,14,14)
B.ay=new A.q(16,16,16,16)
B.d9=new A.q(18,null,null,null)
B.da=new A.q(1,5,1,5)
B.db=new A.q(20,20,20,20)
B.dc=new A.q(20,null,20,null)
B.a2=new A.q(28,28,28,28)
B.de=new A.q(3,8,3,8)
B.K=new A.q(48,16,48,16)
B.df=new A.q(48,null,0,null)
B.dg=new A.q(4,10,4,10)
B.dh=new A.q(4,8,4,8)
B.dj=new A.q(64,16,64,16)
B.dl=new A.q(6,10,6,10)
B.az=new A.q(6,12,6,12)
B.dm=new A.q(6,8,6,8)
B.aA=new A.q(7,10,7,10)
B.dq=new A.q(8,10,8,10)
B.L=new A.q(8,12,8,12)
B.M=new A.q(8,null,8,null)
B.a9=new A.a3("auto")
B.dt=new A.q(null,B.a9,null,B.a9)
B.dx=new A.q(null,20,null,20)
B.dz=new A.cZ("row",0,"row")
B.z=new A.ar("dark",1,"dark")
B.O=new A.ar("light",0,"light")
B.aS={bg:0,text:1,muted:2,panel:3,panelStrong:4,line:5,primary:6,accent:7,warning:8}
B.ai=new A.c("#0f172a")
B.bG=new A.c("#475569")
B.aj=new A.c("#ffffff")
B.bM=new A.c("#f1f5f9")
B.bQ=new A.c("rgba(148, 163, 184, 0.42)")
B.bw=new A.c("#059669")
B.bZ=new A.c("#0284c7")
B.bl=new A.c("#b45309")
B.hP=new A.o(B.aS,[B.an,B.ai,B.bG,B.aj,B.bM,B.bQ,B.bw,B.bZ,B.bl],t.J)
B.hW={pageX:0,sectionY:1}
B.jR=new A.a3("min(1152px, calc(100% - 32px))")
B.aQ=new A.o(B.hW,[B.jR,64],t.J)
B.hV={md:0,pill:1}
B.aP=new A.o(B.hV,[8,9999],t.J)
B.aV={sm:0,glow:1}
B.bt=new A.c("rgba(15, 23, 42, 0.18)")
B.jM=new A.a2(14,34,-24,B.bt)
B.bK=new A.c("rgba(2, 132, 199, 0.2)")
B.jK=new A.a2(18,54,-30,B.bK)
B.fZ=new A.o(B.aV,[B.jM,B.jK],t.J)
B.hY={sans:0,mono:1}
B.dD=new A.d1('Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif')
B.fX=new A.o(B.hY,[B.dD,B.C],t.J)
B.a6={}
B.a=new A.o(B.a6,[],t.J)
B.ka=new A.dK(B.a)
B.dC=new A.d0(B.hP,B.aQ,B.aP,B.fZ)
B.bE=new A.c("#05070d")
B.bY=new A.c("#a8b3c5")
B.c_=new A.c("#111827")
B.bs=new A.c("rgba(51, 65, 85, 0.82)")
B.hO=new A.o(B.aS,[B.bE,B.aj,B.bY,B.ai,B.c_,B.bs,B.I,B.W,B.a_],t.J)
B.bx=new A.c("rgba(2, 6, 23, 0.42)")
B.jJ=new A.a2(14,34,-24,B.bx)
B.bT=new A.c("rgba(56, 189, 248, 0.42)")
B.jL=new A.a2(18,54,-30,B.bT)
B.fY=new A.o(B.aV,[B.jJ,B.jL],t.J)
B.dB=new A.d0(B.hO,B.aQ,B.aP,B.fY)
B.dA=new A.ey(B.dC,B.dB,B.z)
B.dE=new A.aT("85% 15%")
B.aC=new A.aT("88% 8%")
B.aD=new A.aT("18% 0%")
B.dF=new A.aT("80% 10%")
B.dG=new A.aT("15% 0%")
B.dH=new A.aT("20% 0%")
B.P=new A.an("1fr")
B.c={d:0}
B.ht=new A.o(B.c,["M14.9961 17H16.9961C19.7575 17 21.9961 14.7614 21.9961 12C21.9961 9.23858 19.7575 7 16.9961 7H14.9961M8.99609 17H6.99609C4.23467 17 1.99609 14.7614 1.99609 12C1.99609 9.23858 4.23467 7 6.99609 7H8.99609"],t.J)
B.eJ=new A.t("path",B.ht)
B.hz=new A.o(B.c,["M8.49609 12H15.4961"],t.J)
B.eP=new A.t("path",B.hz)
B.f7=s([B.eJ,B.eP],t.l)
B.aF=new A.a_("link",B.f7)
B.hq=new A.o(B.c,["M8.62814 12.6736H8.16918C6.68545 12.6736 5.94358 12.6736 5.62736 12.1844C5.31114 11.6953 5.61244 11.0138 6.21504 9.65083L8.02668 5.55323C8.57457 4.314 8.84852 3.69438 9.37997 3.34719C9.91142 3 10.5859 3 11.935 3H14.0244C15.6632 3 16.4826 3 16.7916 3.53535C17.1007 4.0707 16.6942 4.78588 15.8811 6.21623L14.8092 8.10188C14.405 8.81295 14.2029 9.16849 14.2057 9.45952C14.2094 9.83775 14.4105 10.1862 14.7354 10.377C14.9854 10.5239 15.3927 10.5239 16.2074 10.5239C17.2373 10.5239 17.7523 10.5239 18.0205 10.7022C18.3689 10.9338 18.5513 11.3482 18.4874 11.7632C18.4382 12.0826 18.0918 12.4656 17.399 13.2317L11.8639 19.3523C10.7767 20.5545 10.2331 21.1556 9.86807 20.9654C9.50303 20.7751 9.67833 19.9822 10.0289 18.3962L10.7157 15.2896C10.9826 14.082 11.1161 13.4782 10.7951 13.0759C10.4741 12.6736 9.85877 12.6736 8.62814 12.6736Z"],t.J)
B.eG=new A.t("path",B.hq)
B.fk=s([B.eG],t.l)
B.e6=new A.a_("zap",B.fk)
B.h7=new A.o(B.c,["M5.5 12.002H19"],t.J)
B.en=new A.t("path",B.h7)
B.ha=new A.o(B.c,["M10.9999 18.002C10.9999 18.002 4.99998 13.583 4.99997 12.0019C4.99996 10.4208 11 6.00195 11 6.00195"],t.J)
B.eq=new A.t("path",B.ha)
B.f9=s([B.en,B.eq],t.l)
B.e7=new A.a_("arrowLeft02",B.f9)
B.hr=new A.o(B.c,["M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z"],t.J)
B.eH=new A.t("path",B.hr)
B.hD=new A.o(B.c,["M12 2V3.5M12 20.5V22M19.0708 19.0713L18.0101 18.0106M5.98926 5.98926L4.9286 4.9286M22 12H20.5M3.5 12H2M19.0713 4.92871L18.0106 5.98937M5.98975 18.0107L4.92909 19.0714"],t.J)
B.eT=new A.t("path",B.hD)
B.fu=s([B.eH,B.eT],t.l)
B.e8=new A.a_("sun03",B.fu)
B.h8=new A.o(B.c,["M16 6.99998L19.0664 9.64296C20.3554 10.7541 21 11.3096 21 12C21 12.6903 20.3555 13.2459 19.0664 14.357L16 17"],t.J)
B.eo=new A.t("path",B.h8)
B.hu=new A.o(B.c,["M8 6.99998L4.93365 9.64296C3.64455 10.7541 3 11.3096 3 12C3 12.6903 3.64455 13.2459 4.93365 14.357L8 17"],t.J)
B.eK=new A.t("path",B.hu)
B.fM=s([B.eo,B.eK],t.l)
B.a3=new A.a_("code",B.fM)
B.hb=new A.o(B.c,["M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9"],t.J)
B.er=new A.t("path",B.hb)
B.fi=s([B.er],t.l)
B.e9=new A.a_("chevronDown",B.fi)
B.hs=new A.o(B.c,["M8 17H16"],t.J)
B.eI=new A.t("path",B.hs)
B.hJ=new A.o(B.c,["M8 13H12"],t.J)
B.eZ=new A.t("path",B.hJ)
B.hv=new A.o(B.c,["M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z"],t.J)
B.eL=new A.t("path",B.hv)
B.fB=s([B.eI,B.eZ,B.eL],t.l)
B.aG=new A.a_("file02",B.fB)
B.hH=new A.o(B.c,["M8.87038 6.13264L14.7327 4.19538C18.033 3.10476 19.6831 2.55945 20.5579 3.43426C21.4327 4.30907 20.8874 5.95922 19.7968 9.25953L17.8595 15.1218C16.6236 18.8619 16.0056 20.7319 14.8796 20.9603C14.6411 21.0087 14.3955 21.0129 14.1549 20.9727C13.019 20.7832 12.3132 18.9359 10.9016 15.2413C10.6328 14.5376 10.4983 14.1858 10.2574 13.9127C10.2018 13.8497 10.1424 13.7903 10.0795 13.7348C9.80638 13.4938 9.45455 13.3594 8.75089 13.0906C5.05627 11.679 3.20896 10.9732 3.01945 9.83727C2.97931 9.59669 2.98353 9.35108 3.03189 9.11259C3.26025 7.98657 5.13029 7.36859 8.87038 6.13264Z"],t.J)
B.eX=new A.t("path",B.hH)
B.hc=new A.o(B.c,["M12.8008 11.1865L15.498 8.48926"],t.J)
B.es=new A.t("path",B.hc)
B.fo=s([B.eX,B.es],t.l)
B.ea=new A.a_("send",B.fo)
B.hj=new A.o(B.c,["M12.5 19L12.5 22"],t.J)
B.ez=new A.t("path",B.hj)
B.hL=new A.o(B.c,["M10.5 22H14.5"],t.J)
B.f0=new A.t("path",B.hL)
B.i_={cx:0,cy:1,r:2,transform:3}
B.h2=new A.o(B.i_,["7","7","7","matrix(-1 0 0 1 20.5 2)"],t.J)
B.eg=new A.t("circle",B.h2)
B.h4=new A.o(B.c,["M8.5 4C9.15431 4.0385 9.49236 4.35899 10.0735 4.97301C11.1231 6.08206 12.1727 6.1746 12.8724 5.80492C13.922 5.2504 13.04 4.35221 14.2719 3.86409C15.0748 3.54595 15.1868 2.68026 14.7399 2"],t.J)
B.ek=new A.t("path",B.h4)
B.hi=new A.o(B.c,["M20 10C18.5 10 18.2338 11.2468 17 11C14.5 10.5 13.7916 11.0589 13.7916 12.2511C13.7916 13.4432 13.7916 13.4432 13.2717 14.3373C12.9335 14.9189 12.8153 15.5004 13.4894 16"],t.J)
B.ey=new A.t("path",B.hi)
B.h3=new A.o(B.c,["M6.5 2C4.64864 3.79995 3.5 6.3082 3.5 9.08251C3.5 14.5598 7.97715 19 13.5 19C16.2255 19 18.6962 17.9187 20.5 16.165"],t.J)
B.ej=new A.t("path",B.h3)
B.fC=s([B.ez,B.f0,B.eg,B.ek,B.ey,B.ej],t.l)
B.eb=new A.a_("globe",B.fC)
B.he=new A.o(B.c,["M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"],t.J)
B.eu=new A.t("path",B.he)
B.hl=new A.o(B.c,["M12 22C15.3137 22 18 17.5228 18 12C18 6.47715 15.3137 2 12 2"],t.J)
B.eB=new A.t("path",B.hl)
B.hC=new A.o(B.c,["M10 14.5C10 15.3284 9.32843 16 8.5 16C7.67157 16 7 15.3284 7 14.5C7 13.6716 7.67157 13 8.5 13C9.32843 13 10 13.6716 10 14.5Z"],t.J)
B.eS=new A.t("path",B.hC)
B.hI=new A.o(B.c,["M11.125 7H11M11.25 7C11.25 7.13807 11.1381 7.25 11 7.25C10.8619 7.25 10.75 7.13807 10.75 7C10.75 6.86193 10.8619 6.75 11 6.75C11.1381 6.75 11.25 6.86193 11.25 7Z"],t.J)
B.eY=new A.t("path",B.hI)
B.fd=s([B.eu,B.eB,B.eS,B.eY],t.l)
B.ec=new A.a_("moon",B.fd)
B.ho=new A.o(B.c,["M8 10.1667L12.1232 6.04344C13.2481 4.91858 13.8105 4.35614 14.4312 3.90314C15.7047 2.9737 17.1818 2.36187 18.7395 2.11858C19.4988 2 20.2942 2 21.885 2C21.9681 2 22 2.03812 22 2.11504C22 3.70584 22 4.50125 21.8814 5.26046C21.6381 6.81818 21.0263 8.29527 20.0969 9.56878C19.6439 10.1895 19.0814 10.7519 17.9566 11.8768L13.8333 16"],t.J)
B.eE=new A.t("path",B.ho)
B.hn=new A.o(B.c,["M10.341 8.09838C8.63808 8.09838 6.49778 7.73765 4.9043 8.39769C3.73671 8.88132 2.87754 10.0012 2 10.8787L5.30597 12.2955C6.18208 12.671 5.64651 13.7766 5.50147 14.5018C5.33985 15.3099 5.34886 15.3397 5.93158 15.9224L8.07758 18.0684C8.6603 18.6511 8.69008 18.6602 9.49816 18.4985C10.2234 18.3535 11.329 17.8179 11.7044 18.694L13.1213 22C13.9988 21.1225 15.1187 20.2633 15.6023 19.0957C16.2624 17.5022 15.9016 15.3619 15.9016 13.659"],t.J)
B.eD=new A.t("path",B.hn)
B.hG=new A.o(B.c,["M12 20L11 21"],t.J)
B.eW=new A.t("path",B.hG)
B.h5=new A.o(B.c,["M4 12L3 13"],t.J)
B.el=new A.t("path",B.h5)
B.i0={d:0,"stroke-linecap":1}
B.h1=new A.o(B.i0,["M15 4.07996C16.2 4.25996 17.46 4.73996 18.1614 5.45996C19.0576 6.25211 19.68 7.31996 19.92 8.99996","square"],t.J)
B.ei=new A.t("path",B.h1)
B.hE=new A.o(B.c,["M17.94 6.06006L16.5 7.50006"],t.J)
B.eU=new A.t("path",B.hE)
B.fP=s([B.eE,B.eD,B.eW,B.el,B.ei,B.eU],t.l)
B.aH=new A.a_("rocket",B.fP)
B.hK=new A.o(B.c,["M15.5 7H8.5M12.499 11H8.49902"],t.J)
B.f_=new A.t("path",B.hK)
B.hh=new A.o(B.c,["M20 22H6C4.89543 22 4 21.1046 4 20M4 20C4 18.8954 4.89543 18 6 18H20V6C20 4.11438 20 3.17157 19.4142 2.58579C18.8284 2 17.8856 2 16 2H10C7.17157 2 5.75736 2 4.87868 2.87868C4 3.75736 4 5.17157 4 8V20Z"],t.J)
B.ex=new A.t("path",B.hh)
B.hp=new A.o(B.c,["M19.5 18C19.5 18 18.5 18.7628 18.5 20C18.5 21.2372 19.5 22 19.5 22"],t.J)
B.eF=new A.t("path",B.hp)
B.fv=s([B.f_,B.ex,B.eF],t.l)
B.aI=new A.a_("book02",B.fv)
B.h9=new A.o(B.c,["M4.31802 19.682C3 18.364 3 16.2426 3 12C3 7.75736 3 5.63604 4.31802 4.31802C5.63604 3 7.75736 3 12 3C16.2426 3 18.364 3 19.682 4.31802C21 5.63604 21 7.75736 21 12C21 16.2426 21 18.364 19.682 19.682C18.364 21 16.2426 21 12 21C7.75736 21 5.63604 21 4.31802 19.682Z"],t.J)
B.ep=new A.t("path",B.h9)
B.hm=new A.o(B.c,["M7 14L9.79289 11.2071C10.1834 10.8166 10.8166 10.8166 11.2071 11.2071L12.7929 12.7929C13.1834 13.1834 13.8166 13.1834 14.2071 12.7929L17 10"],t.J)
B.eC=new A.t("path",B.hm)
B.fT=s([B.ep,B.eC],t.l)
B.ed=new A.a_("activity01",B.fT)
B.hd=new A.o(B.c,["M20.0092 2V5.13219C20.0092 5.42605 19.6418 5.55908 19.4537 5.33333C17.6226 3.2875 14.9617 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12"],t.J)
B.et=new A.t("path",B.hd)
B.fj=s([B.et],t.l)
B.aJ=new A.a_("refresh",B.fj)
B.h6=new A.o(B.c,["M18 6L12 12M12 12L6 18M12 12L18 18M12 12L6 6"],t.J)
B.em=new A.t("path",B.h6)
B.fh=s([B.em],t.l)
B.Q=new A.a_("x",B.fh)
B.hy=new A.o(B.c,["M5 13.2592L7.58583 15.9568C8.2525 16.6523 8.58583 17 9.00004 17C9.41425 17 9.74759 16.6523 10.4143 15.9568L19 7"],t.J)
B.eO=new A.t("path",B.hy)
B.fl=s([B.eO],t.l)
B.ee=new A.a_("check",B.fl)
B.hA=new A.o(B.c,["M7 11V9C7 5.70017 7 4.05025 8.02513 3.02513C9.05025 2 10.7002 2 14 2C17.2998 2 18.9497 2 19.9749 3.02513C21 4.05025 21 5.70017 21 9V11C21 14.2998 21 15.9497 19.9749 16.9749C18.9497 18 17.2998 18 14 18C10.7002 18 9.05025 18 8.02513 16.9749C7 15.9497 7 14.2998 7 11Z"],t.J)
B.eQ=new A.t("path",B.hA)
B.hx=new A.o(B.c,["M3 6V15C3 18.2998 3 19.9497 4.02513 20.9749C5.05025 22 6.70017 22 10 22H17"],t.J)
B.eN=new A.t("path",B.hx)
B.fN=s([B.eQ,B.eN],t.l)
B.ef=new A.a_("copy",B.fN)
B.hT={cx:0,cy:1,rx:2,ry:3}
B.hN=new A.o(B.hT,["12","5","8","3"],t.J)
B.eh=new A.t("ellipse",B.hN)
B.hg=new A.o(B.c,["M7 10.842C7.60158 11.0229 8.27434 11.1718 9 11.282"],t.J)
B.ew=new A.t("path",B.hg)
B.hk=new A.o(B.c,["M20 12C20 13.6569 16.4183 15 12 15C7.58172 15 4 13.6569 4 12"],t.J)
B.eA=new A.t("path",B.hk)
B.hB=new A.o(B.c,["M7 17.842C7.60158 18.0229 8.27434 18.1718 9 18.282"],t.J)
B.eR=new A.t("path",B.hB)
B.hf=new A.o(B.c,["M20 5V19C20 20.6569 16.4183 22 12 22C7.58172 22 4 20.6569 4 19V5"],t.J)
B.ev=new A.t("path",B.hf)
B.fw=s([B.eh,B.ew,B.eA,B.eR,B.ev],t.l)
B.aK=new A.a_("database",B.fw)
B.hF=new A.o(B.c,["M18.5 12L4.99997 12"],t.J)
B.eV=new A.t("path",B.hF)
B.hw=new A.o(B.c,["M13 18C13 18 19 13.5811 19 12C19 10.4188 13 6 13 6"],t.J)
B.eM=new A.t("path",B.hw)
B.fR=s([B.eV,B.eM],t.l)
B.aL=new A.a_("arrowRight02",B.fR)
B.f4=new A.eH(null)
B.f5=new A.eI(null)
B.f6=new A.c2("flex-start",0,"start")
B.f8=s(["models","models-and-database","database","database-api","orm","orm-query","orm-relations","table-sync","seeders","cache","storage"],t.s)
B.c3=new A.c("rgba(59, 130, 246, 0.12)")
B.e_=new A.I(B.c3,0)
B.aE=new A.I(B.l,45)
B.fa=s([B.e_,B.aE],t.f)
B.fb=s(["websockets","jobs-and-workers","isolate","isolate-tasks","logging"],t.s)
B.c4=new A.c("rgba(59, 130, 246, 0.14)")
B.e0=new A.I(B.c4,0)
B.dP=new A.I(B.l,44)
B.fc=s([B.e0,B.dP],t.f)
B.bq=new A.c("rgba(6, 182, 212, 0.18)")
B.e4=new A.I(B.bq,0)
B.dO=new A.I(B.l,42)
B.fe=s([B.e4,B.dO],t.f)
B.jd=new A.G("flint-story","Flint Story",null)
B.im=new A.n("flint-vs-jaspr","Flint vs Jaspr")
B.fO=s([B.im],t.L)
B.jt=new A.G("comparisons","Comparisons",B.fO)
B.iK=new A.n("introduction","Introduction")
B.ik=new A.n("getting-started","Getting Started")
B.iJ=new A.n("installation","Install")
B.iT=new A.n("create-run","Create & Run")
B.iB=new A.n("cli","CLI")
B.i2=new A.n("project-structure","Project Structure")
B.iF=new A.n("building-a-feature","Building A Feature")
B.id=new A.n("common-patterns","Common Patterns")
B.j2=new A.n("testing","Testing")
B.fS=s([B.iK,B.ik,B.iJ,B.iT,B.iB,B.i2,B.iF,B.id,B.j2],t.L)
B.jF=new A.G("start","Start",B.fS)
B.iW=new A.n("routing","Overview")
B.jb=new A.n("route-params","Route Params")
B.iL=new A.n("query-params","Query Params")
B.j4=new A.n("request-response","Request & Response")
B.it=new A.n("request-body","Request Body")
B.iN=new A.n("file-uploads","File Uploads")
B.iX=new A.n("route-groups","Route Groups")
B.fG=s([B.iW,B.jb,B.iL,B.j4,B.it,B.iN,B.iX],t.L)
B.jk=new A.G("routing","Routing",B.fG)
B.iP=new A.n("middleware","Overview")
B.i4=new A.n("validation","Input Validation")
B.fU=s([B.iP,B.i4],t.L)
B.jr=new A.G("middleware","Middleware",B.fU)
B.iw=new A.n("authentication","Overview")
B.is=new A.n("sessions","Sessions & Cookies")
B.i6=new A.n("sessions-and-cookies","Session Details")
B.iZ=new A.n("security","Security")
B.iU=new A.n("security-and-utilities","Security Utilities")
B.j9=new A.n("errors","Errors & Exceptions")
B.ii=new A.n("helpers","Helpers & Utils")
B.fA=s([B.iw,B.is,B.i6,B.iZ,B.iU,B.j9,B.ii],t.L)
B.jj=new A.G("authentication","Auth & Security",B.fA)
B.iQ=new A.n("models","Overview")
B.ig=new A.n("models-and-database","Models And Database")
B.iD=new A.n("database","Database")
B.iY=new A.n("database-api","Database API")
B.iS=new A.n("orm","ORM")
B.ia=new A.n("orm-query","Query")
B.i3=new A.n("orm-relations","Relations")
B.iC=new A.n("table-sync","Table Sync")
B.j_=new A.n("seeders","Seeders")
B.iA=new A.n("cache","Caching")
B.j0=new A.n("storage","Storage")
B.fI=s([B.iQ,B.ig,B.iD,B.iY,B.iS,B.ia,B.i3,B.iC,B.j_,B.iA,B.j0],t.L)
B.jh=new A.G("data","Data",B.fI)
B.i8=new A.n("build-and-rendering","Build & Rendering")
B.io=new A.n("frontend-ui","Frontend UI")
B.iV=new A.n("ui-widgets","UI Widgets & State")
B.j5=new A.n("views","Views")
B.i9=new A.n("templates","Template Engine")
B.ip=new A.n("theme-mode","Light & Dark Mode")
B.fg=s([B.i8,B.io,B.iV,B.j5,B.i9,B.ip],t.L)
B.jg=new A.G("ui","Web UI",B.fg)
B.j7=new A.n("websockets","WebSockets")
B.j3=new A.n("jobs-and-workers","Jobs & Workers")
B.i5=new A.n("isolate","Isolate Tasks")
B.ij=new A.n("isolate-tasks","Isolate Details")
B.iM=new A.n("logging","Logging")
B.fD=s([B.j7,B.j3,B.i5,B.ij,B.iM],t.L)
B.jC=new A.G("background","Realtime & Workers",B.fD)
B.iv=new A.n("architecture","Architecture")
B.iO=new A.n("mail","Mail")
B.ja=new A.n("ai","AI Runtime")
B.ih=new A.n("swagger-docs","Swagger Docs")
B.iH=new A.n("swagger-and-api-docs","Swagger Details")
B.iE=new A.n("deployment","Deployment")
B.fs=s([B.iv,B.iO,B.ja,B.ih,B.iH,B.iE],t.L)
B.jx=new A.G("reference","Reference",B.fs)
B.ff=s([B.jd,B.jt,B.jF,B.jk,B.jr,B.jj,B.jh,B.jg,B.jC,B.jx],A.aj("F<+(d,d,B<+(d,d)>?)>"))
B.fm=s(["mail","ai","swagger-docs","swagger-and-api-docs","deployment"],t.s)
B.br=new A.c("rgba(6, 182, 212, 0.15)")
B.e5=new A.I(B.br,0)
B.fn=s([B.e5,B.aE],t.f)
B.bN=new A.c("#f0f9ff")
B.dY=new A.I(B.bN,0)
B.bF=new A.c("#ecfeff")
B.dW=new A.I(B.bF,48)
B.bO=new A.c("#f0fdf4")
B.dU=new A.I(B.bO,100)
B.fp=s([B.dY,B.dW,B.dU],t.f)
B.bA=new A.c("rgba(16, 185, 129, 0.12)")
B.dI=new A.I(B.bA,null)
B.dL=new A.I(B.l,30)
B.fq=s([B.dI,B.dL],t.f)
B.bJ=new A.c("rgba(14, 165, 233, 0.14)")
B.dV=new A.I(B.bJ,null)
B.dN=new A.I(B.l,34)
B.fr=s([B.dV,B.dN],t.f)
B.bU=new A.c("rgba(56, 189, 248, 0.08)")
B.dR=new A.I(B.bU,null)
B.e1=new A.I(B.aq,null)
B.dJ=new A.I(B.af,null)
B.ft=s([B.dR,B.e1,B.dJ],t.f)
B.fx=s(["authentication","sessions","sessions-and-cookies","security","security-and-utilities","errors","helpers"],t.s)
B.fy=s(["build-and-rendering","frontend-ui","ui-widgets","views","templates","theme-mode"],t.s)
B.jl=new A.G("flint-class","Flint Class","Core Framework")
B.jm=new A.G("request","Request","Core Framework")
B.jz=new A.G("response","Response","Core Framework")
B.jc=new A.G("router","Router","Core Framework")
B.js=new A.G("middleware","Middleware","Core Framework")
B.jw=new A.G("model","Model","Database")
B.je=new A.G("query-builder","Query Builder","Database")
B.jv=new A.G("migration","Migration","Database")
B.jA=new A.G("schema","Schema","Database")
B.jp=new A.G("auth","Auth Manager","Authentication")
B.jo=new A.G("guards","Auth Guards","Authentication")
B.ji=new A.G("providers","Auth Providers","Authentication")
B.jy=new A.G("components","Components","Flint UI")
B.jf=new A.G("layout","Layout","Flint UI")
B.jq=new A.G("forms","Forms","Flint UI")
B.jn=new A.G("cache","Cache","Utilities")
B.jB=new A.G("session","Session","Utilities")
B.jD=new A.G("storage","Storage","Utilities")
B.ju=new A.G("mail","Mail","Utilities")
B.jE=new A.G("validation","Validation","Utilities")
B.fz=s([B.jl,B.jm,B.jz,B.jc,B.js,B.jw,B.je,B.jv,B.jA,B.jp,B.jo,B.ji,B.jy,B.jf,B.jq,B.jn,B.jB,B.jD,B.ju,B.jE],A.aj("F<+(d,d,d)>"))
B.fF=s([],A.aj("F<~(d_)>"))
B.aN=s([],t.Y)
B.k9=s([],t.O)
B.fE=s([],A.aj("F<mE>"))
B.i=s([],A.aj("F<v?>"))
B.dX=new A.I(B.D,0)
B.bX=new A.c("#3b82f6")
B.dQ=new A.I(B.bX,50)
B.dZ=new A.I(B.J,100)
B.aO=s([B.dX,B.dQ,B.dZ],t.f)
B.k4=new A.b0("Smart Retries","Exponential Backoff","#10b981","Idempotent requests automatically retry on 429, 502, 503, and network timeouts with jitter.","HTTP 200 OK \u2022 3 attempts \u2022 412ms","import 'package:flint_client/flint_client.dart';\n\nfinal client = FlintClient(\n  baseUrl: 'https://api.flintdart.dev/v1',\n  retryPolicy: RetryPolicy(\n    maxAttempts: 4,\n    initialDelay: Duration(milliseconds: 200),\n    maxDelay: Duration(seconds: 5),\n    retryOnStatuses: {429, 502, 503, 504},\n    backoffStrategy: BackoffStrategy.exponentialWithJitter,\n  ),\n);\n\n// Transparently retries with exponential backoff on transient failure\nfinal response = await client.get<Map<String, dynamic>>(\n  '/analytics/realtime',\n  headers: {'X-Correlation-Id': Uuid().v4()},\n);\nprint('Payload: ${response.data}');")
B.k5=new A.b0("Tiered Caching","Memory + Disk LRU","#06b6d4","Serve instant cached responses while validating stale data in the background.","CACHE HIT (Memory LRU) \u2022 1.4ms","import 'package:flint_client/flint_client.dart';\n\nfinal client = FlintClient(\n  baseUrl: 'https://api.flintdart.dev/v1',\n  cacheStore: MemoryCacheStore(maxEntries: 500),\n);\n\n// Cache response for 10 minutes with stale-while-revalidate\nfinal response = await client.get<List<Product>>(\n  '/products/catalog',\n  cachePolicy: CachePolicy.staleWhileRevalidate(\n    ttl: Duration(minutes: 10),\n    maxStale: Duration(hours: 2),\n  ),\n);\n\nprint('Products: ${response.data.length} (From cache: ${response.isFromCache})');")
B.k7=new A.b0("Cancellation","Cooperative Abort","#f59e0b","Cancel in-flight HTTP requests instantly when users navigate away or change search queries.","REQUEST CANCELLED \u2022 0 socket leaks","import 'package:flint_client/flint_client.dart';\n\nCancellationToken? _searchCancelToken;\n\nFuture<void> onSearchQueryChanged(String query) async {\n  // Cancel previous running search query immediately\n  _searchCancelToken?.cancel('User typed a new query');\n  _searchCancelToken = CancellationToken();\n\n  try {\n    final results = await client.get<List<SearchResult>>(\n      '/search',\n      queryParameters: {'q': query},\n      cancelToken: _searchCancelToken,\n    );\n    updateSearchResults(results.data);\n  } on FlintCancelledException catch (e) {\n    print('Search aborted cleanly: ${e.message}');\n  }\n}")
B.k3=new A.b0("File Uploads","Progress Streaming","#a855f7","Multipart streaming uploads with real-time byte progress callbacks and chunking.","UPLOAD PROGRESS: 100% (24.8 MB)","import 'package:flint_client/flint_client.dart';\n\nfinal file = MultipartFile.fromBytes(\n  imageBytes,\n  filename: 'telemetry_scan.png',\n  contentType: MediaType('image', 'png'),\n);\n\nfinal response = await client.upload<UploadResult>(\n  '/media/upload',\n  files: {'avatar': file},\n  data: {'userId': 'usr_9812', 'tag': 'production'},\n  onSendProgress: (sentBytes, totalBytes) {\n    final percent = (sentBytes / totalBytes * 100).toStringAsFixed(1);\n    print('Upload Progress: $percent% ($sentBytes / $totalBytes bytes)');\n  },\n);")
B.k6=new A.b0("WebSockets","Auto-Reconnect","#ec4899","Full-duplex real-time communication with automatic heartbeats, backoff, and typed channels.","CONNECTED \u2022 wss://api.flintdart.dev/v1/live","import 'package:flint_client/flint_client.dart';\n\nfinal ws = FlintWebSocket(\n  'wss://api.flintdart.dev/v1/live',\n  reconnectPolicy: ReconnectPolicy(\n    maxAttempts: 10,\n    interval: Duration(seconds: 2),\n  ),\n  heartbeatInterval: Duration(seconds: 30),\n);\n\nawait ws.connect();\n\n// Stream typed incoming telemetry frames\nws.stream.listen((message) {\n  print('Realtime event: ${message.data}');\n});\n\n// Send JSON message frame\nws.sendJson({'action': 'subscribe', 'channel': 'robotics_fleet'});")
B.a4=s([B.k4,B.k5,B.k7,B.k3,B.k6],A.aj("F<b0>"))
B.fH=s(["introduction","getting-started","installation","create-run","cli","project-structure","building-a-feature","common-patterns","testing"],t.s)
B.bV=new A.c("rgba(56, 189, 248, 0.16)")
B.dS=new A.I(B.bV,null)
B.dM=new A.I(B.l,32)
B.fJ=s([B.dS,B.dM],t.f)
B.fK=s(["middleware","validation"],t.s)
B.bW=new A.c("rgba(56, 189, 248, 0.24)")
B.dT=new A.I(B.bW,null)
B.c5=new A.c("rgba(52, 211, 153, 0.18)")
B.e2=new A.I(B.c5,null)
B.fL=s([B.dT,B.e2],t.f)
B.fQ=s(["routing","route-params","query-params","request-response","request-body","file-uploads","route-groups"],t.s)
B.c6=new A.c("rgba(52, 211, 153, 0.12)")
B.e3=new A.I(B.c6,null)
B.dK=new A.I(B.l,28)
B.fV=s([B.e3,B.dK],t.f)
B.hX={display:0,"max-width":1}
B.fW=new A.o(B.hX,["block","100%"],t.J)
B.aU={display:0,"flex-direction":1}
B.h_=new A.o(B.aU,["flex","row"],t.J)
B.h0=new A.o(B.aU,["flex","column"],t.J)
B.hM=new A.o(B.a6,[],A.aj("o<d,m>"))
B.aR=new A.o(B.a6,[],A.aj("o<d,@>"))
B.hS={position:0,inset:1,display:2,width:3,height:4,padding:5,margin:6,border:7,"border-radius":8,background:9,appearance:10,cursor:11}
B.a5=new A.o(B.hS,["absolute","0","block","100%","100%","0","0","0","0","rgba(2, 6, 23, 0.78)","none","pointer"],A.aj("o<d,d>"))
B.aT={"aria-label":0}
B.hQ=new A.o(B.aT,["Close API navigation"],t.J)
B.hR=new A.o(B.aT,["Close guide navigation"],t.J)
B.aW=new A.du("auto")
B.a7=new A.bz("absolute",2,"absolute")
B.a8=new A.bz("fixed",3,"fixed")
B.i1=new A.bz("sticky",4,"sticky")
B.i7=new A.n("/client","Flint Client SDK")
B.ib=new A.n("/ai","Flint AI Engine")
B.ic=new A.n("/fullstack","Flint Dart (Fullstack)")
B.ie=new A.n("/fullstack/whats-new","What's New")
B.il=new A.n("https://github.com/flint-dart/flint_dart/discussions","Discussions")
B.iq=new A.n("/fullstack/changelog","Fullstack Changelog")
B.ir=new A.n("/mcp","Flint MCP Server")
B.iu=new A.n("/examples","Examples")
B.ix=new A.n("https://github.com/flint-dart/flint_dart/issues","Issues")
B.iy=new A.n("/fullstack/guides","Guides")
B.iz=new A.n("https://github.com/flint-dart/flint_dart/pulls","Pull requests")
B.iG=new A.n("/showcase","Built with Flint")
B.iI=new A.n("/blog","Blog")
B.iR=new A.n("/fullstack/api","API Reference")
B.j1=new A.n("/dart","Dart Lessons")
B.j6=new A.n("/showcase/submit","Submit a build")
B.j8=new A.n("/questions","Questions")
B.hZ={flex:0,"flex-grow":1,"flex-shrink":2,"font-weight":3,"line-height":4,opacity:5,"z-index":6}
B.jG=new A.bu(B.hZ,7,t.R)
B.hU={svg:0,path:1,line:2,polyline:3,polygon:4,circle:5,rect:6,ellipse:7,title:8,g:9}
B.jH=new A.bu(B.hU,10,t.R)
B.jI=new A.a2(1,0,0,B.l)
B.bB=new A.c("rgba(0, 0, 0, 0.8)")
B.jN=new A.a2(20,60,-20,B.bB)
B.jO=new A.a3("clamp(2.2rem, 5.5vw, 4.4rem)")
B.jP=new A.a3("100vh")
B.jQ=new A.a3("clamp(1.6rem, 4vw, 2.4rem)")
B.aZ=new A.fp(1,"center")
B.n=new A.dL(0,"neutral")
B.m=new A.dL(1,"primary")
B.aa=new A.ft("ease")
B.jS=A.aD("mx")
B.jT=A.aD("my")
B.jU=A.aD("kb")
B.jV=A.aD("kc")
B.jW=A.aD("kd")
B.jX=A.aD("ke")
B.jY=A.aD("kf")
B.jZ=A.aD("v")
B.k_=A.aD("kB")
B.k0=A.aD("kC")
B.k1=A.aD("kD")
B.k2=A.aD("kE")})();(function staticFields(){$.fR=null
$.aw=A.r([],t.f)
$.iH=null
$.ir=null
$.iq=null
$.jr=null
$.jl=null
$.jv=null
$.hk=null
$.hs=null
$.ie=null
$.fV=A.r([],A.aj("F<B<v>?>"))
$.bG=null
$.cG=null
$.cH=null
$.i6=!1
$.Q=B.y
$.jh=A.eL(t.N)
$.jg=A.eL(t.N)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"mA","jD",()=>A.hn("_$dart_dartClosure"))
s($,"mz","il",()=>A.hn("_$dart_dartClosure_dartJSInterop"))
s($,"mU","jP",()=>A.r([new J.da()],A.aj("F<cg>")))
s($,"mF","jE",()=>A.aN(A.fv({
toString:function(){return"$receiver$"}})))
s($,"mG","jF",()=>A.aN(A.fv({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"mH","jG",()=>A.aN(A.fv(null)))
s($,"mI","jH",()=>A.aN(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"mL","jK",()=>A.aN(A.fv(void 0)))
s($,"mM","jL",()=>A.aN(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"mK","jJ",()=>A.aN(A.iP(null)))
s($,"mJ","jI",()=>A.aN(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"mO","jN",()=>A.aN(A.iP(void 0)))
s($,"mN","jM",()=>A.aN(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"mP","im",()=>A.kF())
s($,"mT","hG",()=>A.jt(B.jZ))
s($,"mR","hF",()=>new A.cX(new WeakMap(),A.aj("cX<ag<d,aS>>")))
s($,"mY","jT",()=>{var r=null
return A.a(r,B.d,r,r,r,r,r,A.T(B.l),r,r,r,r,r,r,r,r,r,r,B.c7,r,r,r,B.w,r,r,r,r,r,r,r,r,r,r,r,600,8,r,r,r,r,r,r,B.q,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"none",r,r,r,r,r,r,8,r,r,r,r,r,r,r,r,B.ae,r,r,r,r,A.kz(A.r([A.hV("color",120,B.aa),A.hV("background",120,B.aa),A.hV("border-color",120,B.aa)],A.aj("F<au>"))),r,r,r,r,r,r,r)})
s($,"n_","hH",()=>new A.ex(new A.dB(B.O,A.eL(A.aj("~(ar)")),A.aj("dB<ar>"))))
s($,"mZ","jU",()=>{var r,q=null,p=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.bc,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),o=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.bk,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),n=A.dJ("bg",q),m=t.f,l=A.a(q,q,q,q,q,A.bM(A.r([A.b8(B.aD,B.fr),A.b8(B.aC,B.fq),A.hI("#f8fafc")],m)),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
m=A.a(q,q,q,q,q,A.bM(A.r([A.b8(B.aD,B.fJ),A.b8(B.aC,B.fV),A.hI("#05070d")],m)),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
l=A.a(q,q,q,q,q,n,q,q,q,q,q,q,q,q,q,q,q,A.dJ("text",q),q,q,m,q,q,q,q,q,q,q,q,q,q,q,A.kA("font.sans",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,l,q,B.k,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
m=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hI("inherit"),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.ae,q,q,q,q,q,q,q,q,q,q,q,q)
n=t.p
r=A.aj("F<al>")
return A.iK(p,l,o,A.r([A.dF("flint-docs-rise",A.r([A.hP(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dH(22),q,q,q,q,q,q,q,q)),A.hQ(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dH(0),q,q,q,q,q,q,q,q))],n)),A.dF("flint-docs-float",A.r([A.c3(0,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hU(A.r([A.dH(0),A.dG(0)],r)),q,q,q,q,q,q,q,q)),A.c3(50,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hU(A.r([A.dH(-16),A.dG("3deg")],r)),q,q,q,q,q,q,q,q)),A.c3(100,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hU(A.r([A.dH(0),A.dG(0)],r)),q,q,q,q,q,q,q,q))],n)),A.dF("flint-docs-orbit",A.r([A.hP(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dG(0),q,q,q,q,q,q,q,q)),A.hQ(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dG("360deg"),q,q,q,q,q,q,q,q))],n)),A.dF("flint-docs-scan",A.r([A.hP(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.iO(A.iM(-120)),q,q,q,q,q,q,q,q)),A.hQ(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.iO(A.iM(120)),q,q,q,q,q,q,q,q))],n)),A.dF("flint-docs-pulse",A.r([A.c3(0,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.42,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.c3(50,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.86,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.c3(100,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.42,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],n))],t.O),m,"flint-docs-root",q,B.dA)})
s($,"mX","jS",()=>{var r=null,q=A.hJ(16,0)
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.j,r,r,r,r,r,r,r,r,r,r,r,r,8,r,r,r,r,r,r,r,r,r,r,r,r,r,A.k8(0,r,16),r,r,1152,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mW","jR",()=>{var r=null,q=A.hJ(16,12),p=A.W(A.eh(52,211,153,0.4),"solid",1)
return A.a(r,r,r,r,r,A.eh(52,211,153,0.1),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mS","jO",()=>{var r=null,q=A.hJ(16,12),p=A.W(A.eh(248,113,113,0.4),"solid",1)
return A.a(r,r,r,r,r,A.eh(248,113,113,0.1),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mQ","io",()=>{var r=null
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.dJ("text",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,14,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.k7(0),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mV","jQ",()=>{var r=null
return A.a(r,r,r,r,r,A.dJ("bg",r),r,r,r,r,r,r,r,r,r,r,r,A.dJ("text",r),r,r,r,r,B.e,r,r,r,B.N,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.jP,0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.h,r,r,r,r)})})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bx,SharedArrayBuffer:A.bx,ArrayBufferView:A.ca,DataView:A.di,Float32Array:A.dj,Float64Array:A.dk,Int16Array:A.dl,Int32Array:A.dm,Int8Array:A.dn,Uint16Array:A.dp,Uint32Array:A.dq,Uint8ClampedArray:A.cb,CanvasPixelArray:A.cb,Uint8Array:A.dr})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.by.$nativeSuperclassTag="ArrayBufferView"
A.cu.$nativeSuperclassTag="ArrayBufferView"
A.cv.$nativeSuperclassTag="ArrayBufferView"
A.c8.$nativeSuperclassTag="ArrayBufferView"
A.cw.$nativeSuperclassTag="ArrayBufferView"
A.cx.$nativeSuperclassTag="ArrayBufferView"
A.c9.$nativeSuperclassTag="ArrayBufferView"})()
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
var s=A.mm
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()
//# sourceMappingURL=client.fb4a38a3e701.dart.js.map
