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
ig(a,b,c,d){return{i:a,p:b,e:c,x:d}},
ic(a){var s,r,q,p,o,n="_$dart_js",m=a[v.dispatchPropertyName]
if(m==null)if($.id==null){A.mh()
m=a[v.dispatchPropertyName]}if(m!=null){s=m.p
if(!1===s)return m.i
if(!0===s)return a
r=Object.getPrototypeOf(a)
if(s===r)return m.i
if(m.e===r)throw A.l(A.hX("Return interceptor for "+A.z(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.fR
if(o==null)o=$.fR=A.hn(n)
p=q[o]}if(p!=null)return p
p=A.mn(a)
if(p!=null)return p
if(typeof a=="function")return B.cM
s=Object.getPrototypeOf(a)
if(s==null)return B.am
if(s===Object.prototype)return B.am
if(typeof q=="function"){o=$.fR
if(o==null)o=$.fR=A.hn(n)
Object.defineProperty(q,o,{value:B.U,enumerable:false,writable:true,configurable:true})
return B.U}return B.U},
kk(a,b){if(a<0||a>4294967295)throw A.l(A.bz(a,0,4294967295,"length",null))
return J.km(new Array(a),b)},
kl(a,b){if(a<0)throw A.l(A.cM("Length must be a non-negative integer: "+a,null))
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
aj(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bV.prototype
return J.db.prototype}if(typeof a=="string")return J.b5.prototype
if(a==null)return J.bW.prototype
if(typeof a=="boolean")return J.da.prototype
if(Array.isArray(a))return J.B.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aP.prototype
if(typeof a=="symbol")return J.c0.prototype
if(typeof a=="bigint")return J.bZ.prototype
return a}if(a instanceof A.p)return a
return J.ic(a)},
e6(a){if(typeof a=="string")return J.b5.prototype
if(a==null)return a
if(Array.isArray(a))return J.B.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aP.prototype
if(typeof a=="symbol")return J.c0.prototype
if(typeof a=="bigint")return J.bZ.prototype
return a}if(a instanceof A.p)return a
return J.ic(a)},
e7(a){if(a==null)return a
if(Array.isArray(a))return J.B.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aP.prototype
if(typeof a=="symbol")return J.c0.prototype
if(typeof a=="bigint")return J.bZ.prototype
return a}if(a instanceof A.p)return a
return J.ic(a)},
md(a){if(typeof a=="string")return J.b5.prototype
if(a==null)return a
if(!(a instanceof A.p))return J.bb.prototype
return a},
me(a){if(a==null)return a
if(!(a instanceof A.p))return J.bb.prototype
return a},
R(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.aj(a).F(a,b)},
jV(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.mk(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.e6(a).i(a,b)},
jW(a,b){return J.md(a).bS(a,b)},
io(a,b){return J.e7(a).N(a,b)},
aw(a){return J.aj(a).gG(a)},
jX(a){return J.e6(a).gD(a)},
bp(a){return J.e7(a).gt(a)},
bq(a){return J.e6(a).gn(a)},
jY(a){return J.aj(a).gI(a)},
jZ(a,b,c){return J.e7(a).X(a,b,c)},
k_(a,b){return J.me(a).V(a,b)},
w(a){return J.aj(a).k(a)},
k0(a,b){return J.e7(a).ce(a,b)},
d8:function d8(){},
da:function da(){},
bW:function bW(){},
c_:function c_(){},
aQ:function aQ(){},
dw:function dw(){},
bb:function bb(){},
aP:function aP(){},
bZ:function bZ(){},
c0:function c0(){},
B:function B(a){this.$ti=a},
d9:function d9(){},
eI:function eI(a){this.$ti=a},
aY:function aY(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bX:function bX(){},
bV:function bV(){},
db:function db(){},
b5:function b5(){}},A={hM:function hM(){},
k3(a,b,c){if(t.V.b(a))return new A.cq(a,b.h("@<0>").v(c).h("cq<1,2>"))
return new A.b_(a,b.h("@<0>").v(c).h("b_<1,2>"))},
aU(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
hW(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
hf(a,b,c){return a},
ie(a){var s,r
for(s=$.aq.length,r=0;r<s;++r)if(a===$.aq[r])return!0
return!1},
kz(a,b,c,d){A.hR(b,"start")
if(c!=null){A.hR(c,"end")
if(b>c)A.aX(A.bz(b,0,c,"start",null))}return new A.cj(a,b,c,d.h("cj<0>"))},
di(a,b,c,d){if(t.V.b(a))return new A.b2(a,b,c.h("@<0>").v(d).h("b2<1,2>"))
return new A.a4(a,b,c.h("@<0>").v(d).h("a4<1,2>"))},
ki(){return new A.ba("No element")},
bE:function bE(){},
bP:function bP(a,b){this.a=a
this.$ti=b},
b_:function b_(a,b){this.a=a
this.$ti=b},
cq:function cq(a,b){this.a=a
this.$ti=b},
b0:function b0(a,b){this.a=a
this.$ti=b},
ei:function ei(a,b){this.a=a
this.b=b},
eh:function eh(a){this.a=a},
de:function de(a){this.a=a},
bQ:function bQ(a){this.a=a},
fg:function fg(){},
o:function o(){},
Y:function Y(){},
cj:function cj(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
az:function az(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
a4:function a4(a,b,c){this.a=a
this.b=b
this.$ti=c},
b2:function b2(a,b,c){this.a=a
this.b=b
this.$ti=c},
c6:function c6(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
M:function M(a,b,c){this.a=a
this.b=b
this.$ti=c},
ad:function ad(a,b,c){this.a=a
this.b=b
this.$ti=c},
cm:function cm(a,b,c){this.a=a
this.b=b
this.$ti=c},
bc:function bc(a,b){this.a=a
this.$ti=b},
cn:function cn(a,b){this.a=a
this.$ti=b},
ag:function ag(){},
ck:function ck(){},
bD:function bD(){},
iu(){throw A.l(A.dP("Cannot modify unmodifiable Map"))},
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
s=J.w(a)
return s},
dx(a){var s,r=$.iI
if(r==null)r=$.iI=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
dy(a){var s,r,q,p
if(a instanceof A.p)return A.ap(A.bm(a),null)
s=J.aj(a)
if(s===B.cL||s===B.cN||t.ak.b(a)){r=B.V(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.ap(A.bm(a),null)},
iJ(a){var s,r,q
if(a==null||typeof a=="number"||A.i5(a))return J.w(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aM)return a.k(0)
if(a instanceof A.aK)return a.bQ(!0)
s=$.jP()
for(r=0;r<1;++r){q=s[r].dQ(a)
if(q!=null)return q}return"Instance of '"+A.dy(a)+"'"},
a9(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.r.bN(s,10)|55296)>>>0,s&1023|56320)}throw A.l(A.bz(a,0,1114111,null,null))},
kq(a){var s=a.$thrownJsError
if(s==null)return null
return A.bl(s)},
iK(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a6(a,s)
a.$thrownJsError=s
s.stack=b.k(0)}},
D(a,b){if(a==null)J.bq(a)
throw A.l(A.hl(a,b))},
hl(a,b){var s,r="index"
if(!A.jd(b))return new A.aE(!0,b,r,null)
s=A.I(J.bq(a))
if(b<0||b>=s)return A.hK(b,s,a,r)
return A.kr(b,r)},
l(a){return A.a6(a,new Error())},
a6(a,b){var s
if(a==null)a=new A.aI()
b.dartException=a
s=A.mw
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
mw(){return J.w(this.dartException)},
aX(a,b){throw A.a6(a,b==null?new Error():b)},
e9(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.aX(A.ld(a,b,c),s)},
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
return new A.cl("'"+s+"': Cannot "+o+" "+l+k+n)},
cK(a){throw A.l(A.af(a))},
aJ(a){var s,r,q,p,o,n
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
aL(a){var s
if(a==null)return new A.fa(a)
if(a instanceof A.bT){s=a.a
return A.aW(a,s==null?A.ai(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.aW(a,a.dartException)
return A.lY(a)},
aW(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
lY(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.r.bN(r,16)&8191)===10)switch(q){case 438:return A.aW(a,A.hN(A.z(s)+" (Error "+q+")",null))
case 445:case 5007:A.z(s)
return A.aW(a,new A.cb())}}if(a instanceof TypeError){p=$.jE()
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
if(g!=null)return A.aW(a,A.hN(A.t(s),g))
else{g=o.S(s)
if(g!=null){g.method="call"
return A.aW(a,A.hN(A.t(s),g))}else if(n.S(s)!=null||m.S(s)!=null||l.S(s)!=null||k.S(s)!=null||j.S(s)!=null||m.S(s)!=null||i.S(s)!=null||h.S(s)!=null){A.t(s)
return A.aW(a,new A.cb())}}return A.aW(a,new A.dO(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.ci()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.aW(a,new A.aE(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.ci()
return a},
bl(a){var s
if(a instanceof A.bT)return a.b
if(a==null)return new A.cB(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.cB(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
jt(a){if(a==null)return J.aw(a)
if(typeof a=="object")return A.dx(a)
return J.aw(a)},
mb(a,b){var s,r,q,p=a.length
for(s=0;s<p;s=q){r=s+1
q=r+1
b.j(0,a[s],a[r])}return b},
mc(a,b){var s,r=a.length
for(s=0;s<r;++s)b.B(0,a[s])
return b},
lr(a,b,c,d,e,f){t.Z.a(a)
switch(A.I(b)){case 0:return a.$0()
case 1:return a.$1(c)
case 2:return a.$2(c,d)
case 3:return a.$3(c,d,e)
case 4:return a.$4(c,d,e,f)}throw A.l(new A.fG("Unsupported number of arguments for wrapped closure"))},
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
s=h?Object.create(new A.dD().constructor.prototype):Object.create(new A.br(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.it(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.k4(a1,h,g)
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
k4(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.l("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.k1)}throw A.l("Error in functionType of tearoff")},
k5(a,b,c,d){var s=A.is
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
it(a,b,c,d){if(c)return A.k7(a,b,d)
return A.k5(b.length,d,a,b)},
k6(a,b,c,d){var s=A.is,r=A.k2
switch(b?-1:a){case 0:throw A.l(new A.dB("Intercepted function with no arguments."))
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
if($.iq==null)$.iq=A.ip("interceptor")
if($.ir==null)$.ir=A.ip("receiver")
s=b.length
r=A.k6(s,c,a,b)
return r},
ia(a){return A.k8(a)},
k1(a,b){return A.cG(v.typeUniverse,A.bm(a.a),b)},
is(a){return a.a},
k2(a){return a.b},
ip(a){var s,r,q,p=new A.br("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.l(A.cM("Field name "+a+" not found.",null))},
hn(a){return v.getIsolateTag(a)},
mn(a){var s,r,q,p,o,n=A.t($.jr.$1(a)),m=$.hm[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hr[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.av($.jm.$2(a,n))
if(q!=null){m=$.hm[q]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hr[q]
if(s!=null)return s
r=v.interceptorsByTag[q]
n=q}}if(r==null)return null
s=r.prototype
p=n[0]
if(p==="!"){m=A.hv(s)
$.hm[n]=m
Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}if(p==="~"){$.hr[n]=s
return s}if(p==="-"){o=A.hv(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}if(p==="+")return A.ju(a,s)
if(p==="*")throw A.l(A.hX(n))
if(v.leafTags[n]===true){o=A.hv(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.ju(a,s)},
ju(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.ig(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
hv(a){return J.ig(a,!1,null,!!a.$iam)},
mp(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.hv(s)
else return J.ig(s,c,null,null)},
mh(){if(!0===$.id)return
$.id=!0
A.mi()},
mi(){var s,r,q,p,o,n,m,l
$.hm=Object.create(null)
$.hr=Object.create(null)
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
mg(){var s,r,q,p,o,n,m=B.ay()
m=A.bK(B.az,A.bK(B.aA,A.bK(B.W,A.bK(B.W,A.bK(B.aB,A.bK(B.aC,A.bK(B.aD(B.V),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.jr=new A.ho(p)
$.jm=new A.hp(o)
$.jv=new A.hq(n)},
bK(a,b){return a(b)||b},
m9(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
iz(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.l(A.iw("Illegal RegExp pattern ("+String(o)+")",a))},
jq(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
jw(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
cJ(a,b,c){var s
if(typeof b=="string")return A.ms(a,b,c)
if(b instanceof A.bY){s=b.gbC()
s.lastIndex=0
return a.replace(s,A.jq(c))}return A.mr(a,b,c)},
mr(a,b,c){var s,r,q,p
for(s=J.jW(b,a),s=s.gt(s),r=0,q="";s.m();){p=s.gq()
q=q+a.substring(r,p.gbk())+c
r=p.gb8()}s=q+a.substring(r)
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
bR:function bR(){},
el:function el(a,b,c){this.a=a
this.b=b
this.c=c},
u:function u(a,b,c){this.a=a
this.b=b
this.$ti=c},
ct:function ct(a,b){this.a=a
this.$ti=b},
bf:function bf(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bS:function bS(){},
bt:function bt(a,b,c){this.a=a
this.b=b
this.$ti=c},
cf:function cf(){},
fu:function fu(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
cb:function cb(){},
dc:function dc(a,b,c){this.a=a
this.b=b
this.c=c},
dO:function dO(a){this.a=a},
fa:function fa(a){this.a=a},
bT:function bT(a,b){this.a=a
this.b=b},
cB:function cB(a){this.a=a
this.b=null},
aM:function aM(){},
cQ:function cQ(){},
cR:function cR(){},
dJ:function dJ(){},
dD:function dD(){},
br:function br(a,b){this.a=a
this.b=b},
dB:function dB(a){this.a=a},
aF:function aF(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eJ:function eJ(a){this.a=a},
eN:function eN(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
b6:function b6(a,b){this.a=a
this.$ti=b},
c5:function c5(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
eO:function eO(a,b){this.a=a
this.$ti=b},
b7:function b7(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
H:function H(a,b){this.a=a
this.$ti=b},
c4:function c4(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ho:function ho(a){this.a=a},
hp:function hp(a){this.a=a},
hq:function hq(a){this.a=a},
aK:function aK(){},
bF:function bF(){},
bG:function bG(){},
bY:function bY(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
cv:function cv(a){this.b=a},
dS:function dS(a,b,c){this.a=a
this.b=b
this.c=c},
dT:function dT(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
dF:function dF(a,b){this.a=a
this.c=b},
e2:function e2(a,b,c){this.a=a
this.b=b
this.c=c},
e3:function e3(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
bi(a,b,c){if(a>>>0!==a||a>=c)throw A.l(A.hl(b,a))},
bw:function bw(){},
c9:function c9(){},
dj:function dj(){},
bx:function bx(){},
c7:function c7(){},
c8:function c8(){},
dk:function dk(){},
dl:function dl(){},
dm:function dm(){},
dn:function dn(){},
dp:function dp(){},
dq:function dq(){},
dr:function dr(){},
ca:function ca(){},
ds:function ds(){},
cw:function cw(){},
cx:function cx(){},
cy:function cy(){},
cz:function cz(){},
hS(a,b){var s=b.c
return s==null?b.c=A.cE(a,"ax",[b.x]):s},
iM(a){var s=a.w
if(s===6||s===7)return A.iM(a.x)
return s===11||s===12},
ku(a){return a.as},
ae(a){return A.fZ(v.typeUniverse,a,!1)},
bj(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.bj(a1,s,a3,a4)
if(r===s)return a2
return A.j_(a1,r,!0)
case 7:s=a2.x
r=A.bj(a1,s,a3,a4)
if(r===s)return a2
return A.iZ(a1,r,!0)
case 8:q=a2.y
p=A.bJ(a1,q,a3,a4)
if(p===q)return a2
return A.cE(a1,a2.x,p)
case 9:o=a2.x
n=A.bj(a1,o,a3,a4)
m=a2.y
l=A.bJ(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.i0(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.bJ(a1,j,a3,a4)
if(i===j)return a2
return A.j0(a1,k,i)
case 11:h=a2.x
g=A.bj(a1,h,a3,a4)
f=a2.y
e=A.lT(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.iY(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.bJ(a1,d,a3,a4)
o=a2.x
n=A.bj(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.i1(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.l(A.cP("Attempted to substitute unexpected RTI kind "+a0))}},
bJ(a,b,c,d){var s,r,q,p,o=b.length,n=A.h_(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.bj(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
lU(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.h_(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.bj(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
lT(a,b,c,d){var s,r=b.a,q=A.bJ(a,r,c,d),p=b.b,o=A.bJ(a,p,c,d),n=b.c,m=A.lU(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.dY()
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
if(A.iM(b))if(a instanceof A.aM){s=A.jp(a)
if(s!=null)return s}return A.bm(a)},
bm(a){if(a instanceof A.p)return A.q(a)
if(Array.isArray(a))return A.Z(a)
return A.i4(J.aj(a))},
Z(a){var s=a[v.arrayRti],r=t.r
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
q(a){var s=a.$ti
return s!=null?s:A.i4(a)},
i4(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.lo(a,s)},
lo(a,b){var s=a instanceof A.aM?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.l1(v.typeUniverse,s.name)
b.$ccache=r
return r},
mf(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.fZ(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
bL(a){return A.bk(A.q(a))},
i8(a){var s
if(a instanceof A.aK)return A.ma(a.$r,a.aP())
s=a instanceof A.aM?A.jp(a):null
if(s!=null)return s
if(t.dm.b(a))return J.jY(a).a
if(Array.isArray(a))return A.Z(a)
return A.bm(a)},
bk(a){var s=a.r
return s==null?a.r=new A.fY(a):s},
ma(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.D(q,0)
s=A.cG(v.typeUniverse,A.i8(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.D(q,r)
s=A.j2(v.typeUniverse,s,A.i8(q[r]))}return A.cG(v.typeUniverse,s,a)},
aC(a){return A.bk(A.fZ(v.typeUniverse,a,!1))},
ln(a){var s=this
s.b=A.lQ(s)
return s.b(a)},
lQ(a){var s,r,q,p,o
if(a===t.K)return A.lx
if(A.bn(a))return A.lB
s=a.w
if(s===6)return A.li
if(s===1)return A.jf
if(s===7)return A.ls
r=A.lP(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.bn)){a.f="$i"+q
if(q==="y")return A.lv
if(a===t.m)return A.lu
return A.lA}}else if(s===10){p=A.m9(a.x,a.y)
o=p==null?A.jf:p
return o==null?A.ai(o):o}return A.lg},
lP(a){if(a.w===8){if(a===t.S)return A.jd
if(a===t.i||a===t.o)return A.lw
if(a===t.N)return A.lz
if(a===t.y)return A.i5}return null},
lm(a){var s=this,r=A.lf
if(A.bn(s))r=A.l9
else if(s===t.K)r=A.ai
else if(A.bM(s)){r=A.lh
if(s===t.h6)r=A.i2
else if(s===t.dk)r=A.av
else if(s===t.u)r=A.l4
else if(s===t.cg)r=A.j5
else if(s===t.cD)r=A.l6
else if(s===t.an)r=A.U}else if(s===t.S)r=A.I
else if(s===t.N)r=A.t
else if(s===t.y)r=A.e5
else if(s===t.o)r=A.l7
else if(s===t.i)r=A.l5
else if(s===t.m)r=A.e
s.a=r
return s.a(a)},
lg(a){var s=this
if(a==null)return A.bM(s)
return A.ml(v.typeUniverse,A.mj(a,s),s)},
li(a){if(a==null)return!0
return this.x.b(a)},
lA(a){var s,r=this
if(a==null)return A.bM(r)
s=r.f
if(a instanceof A.p)return!!a[s]
return!!J.aj(a)[s]},
lv(a){var s,r=this
if(a==null)return A.bM(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.p)return!!a[s]
return!!J.aj(a)[s]},
lu(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.p)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
je(a){if(typeof a=="object"){if(a instanceof A.p)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
lf(a){var s=this
if(a==null){if(A.bM(s))return a}else if(s.b(a))return a
throw A.a6(A.j9(a,s),new Error())},
lh(a){var s=this
if(a==null||s.b(a))return a
throw A.a6(A.j9(a,s),new Error())},
j9(a,b){return new A.cC("TypeError: "+A.iT(a,A.ap(b,null)))},
iT(a,b){return A.cV(a)+": type '"+A.ap(A.i8(a),null)+"' is not a subtype of type '"+b+"'"},
au(a,b){return new A.cC("TypeError: "+A.iT(a,b))},
ls(a){var s=this
return s.x.b(a)||A.hS(v.typeUniverse,s).b(a)},
lx(a){return a!=null},
ai(a){if(a!=null)return a
throw A.a6(A.au(a,"Object"),new Error())},
lB(a){return!0},
l9(a){return a},
jf(a){return!1},
i5(a){return!0===a||!1===a},
e5(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a6(A.au(a,"bool"),new Error())},
l4(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a6(A.au(a,"bool?"),new Error())},
l5(a){if(typeof a=="number")return a
throw A.a6(A.au(a,"double"),new Error())},
l6(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a6(A.au(a,"double?"),new Error())},
jd(a){return typeof a=="number"&&Math.floor(a)===a},
I(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a6(A.au(a,"int"),new Error())},
i2(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a6(A.au(a,"int?"),new Error())},
lw(a){return typeof a=="number"},
l7(a){if(typeof a=="number")return a
throw A.a6(A.au(a,"num"),new Error())},
j5(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a6(A.au(a,"num?"),new Error())},
lz(a){return typeof a=="string"},
t(a){if(typeof a=="string")return a
throw A.a6(A.au(a,"String"),new Error())},
av(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a6(A.au(a,"String?"),new Error())},
e(a){if(A.je(a))return a
throw A.a6(A.au(a,"JSObject"),new Error())},
U(a){if(a==null)return a
if(A.je(a))return a
throw A.a6(A.au(a,"JSObject?"),new Error())},
jj(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.ap(a[q],b)
return s},
lG(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.jj(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.ap(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
ja(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.n([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.b.B(a4,"T"+(r+q))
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
r=A.cF(a,5,"#")
q=A.h_(s)
for(p=0;p<s;++p)q[p]=r
o=A.cE(a,b,q)
n[b]=o
return o}else return m},
l0(a,b){return A.j3(a.tR,b)},
l_(a,b){return A.j3(a.eT,b)},
fZ(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.j1(a,null,b,!1)
r.set(b,s)
return s},
cG(a,b,c){var s,r,q=b.z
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
q=A.i0(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
j1(a,b,c,d){return A.kS(A.kM(a,b,c,d))},
aV(a,b){b.a=A.lm
b.b=A.ln
return b},
cF(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.aA(null,null)
s.w=b
s.as=c
r=A.aV(a,s)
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
if(!A.bn(b))if(!(b===t.a||b===t.T))if(s!==6)r=s===7&&A.bM(b.x)
if(r)return b
else if(s===1)return t.a}q=new A.aA(null,null)
q.w=6
q.x=b
q.as=c
return A.aV(a,q)},
iZ(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.kW(a,b,r,c)
a.eC.set(r,s)
return s},
kW(a,b,c,d){var s,r
if(d){s=b.w
if(A.bn(b)||b===t.K)return b
else if(s===1)return A.cE(a,"ax",[b])
else if(b===t.a||b===t.T)return t.eH}r=new A.aA(null,null)
r.w=7
r.x=b
r.as=c
return A.aV(a,r)},
kZ(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.aA(null,null)
s.w=13
s.x=b
s.as=q
r=A.aV(a,s)
a.eC.set(q,r)
return r},
cD(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
kV(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
cE(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.cD(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.aA(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.aV(a,r)
a.eC.set(p,q)
return q},
i0(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.cD(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.aA(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.aV(a,o)
a.eC.set(q,n)
return n},
j0(a,b,c){var s,r,q="+"+(b+"("+A.cD(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.aA(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.aV(a,s)
a.eC.set(q,r)
return r},
iY(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.cD(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.cD(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.kV(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.aA(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.aV(a,p)
a.eC.set(r,o)
return o},
i1(a,b,c,d){var s,r=b.as+("<"+A.cD(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.kX(a,b,c,r,d)
a.eC.set(r,s)
return s},
kX(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.h_(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.bj(a,b,r,0)
m=A.bJ(a,c,r,0)
return A.i1(a,n,m,c!==m)}}l=new A.aA(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.aV(a,l)},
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
case 59:k.push(A.bh(a.u,a.e,k.pop()))
break
case 94:k.push(A.kZ(a.u,k.pop()))
break
case 35:k.push(A.cF(a.u,5,"#"))
break
case 64:k.push(A.cF(a.u,2,"@"))
break
case 126:k.push(A.cF(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.kQ(a,k)
break
case 38:A.kP(a,k)
break
case 63:p=a.u
k.push(A.j_(p,A.bh(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.iZ(p,A.bh(p,a.e,k.pop()),a.n))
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
return A.bh(a.u,a.e,m)},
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
if(n==null)A.aX('No "'+p+'" in "'+A.ku(o)+'"')
d.push(A.cG(s,o,n))}else d.push(p)
return m},
kQ(a,b){var s,r=a.u,q=A.iU(a,b),p=b.pop()
if(typeof p=="string")b.push(A.cE(r,p,q))
else{s=A.bh(r,a.e,p)
switch(s.w){case 11:b.push(A.i1(r,s,q,a.n))
break
default:b.push(A.i0(r,s,q))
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
r=A.bh(p,a.e,o)
q=new A.dY()
q.a=s
q.b=n
q.c=m
b.push(A.iY(p,r,q))
return
case-4:b.push(A.j0(p,b.pop(),s))
return
default:throw A.l(A.cP("Unexpected state under `()`: "+A.z(o)))}},
kP(a,b){var s=b.pop()
if(0===s){b.push(A.cF(a.u,1,"0&"))
return}if(1===s){b.push(A.cF(a.u,4,"1&"))
return}throw A.l(A.cP("Unexpected extended operation "+A.z(s)))},
iU(a,b){var s=b.splice(a.p)
A.iW(a.u,a.e,s)
a.p=b.pop()
return s},
bh(a,b,c){if(typeof c=="string")return A.cE(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.kR(a,b,c)}else return c},
iW(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.bh(a,b,c[s])},
kT(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.bh(a,b,c[s])},
kR(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.l(A.cP("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.l(A.cP("Bad index "+c+" for "+b.k(0)))},
ml(a,b,c){var s,r=b.d
if(r==null)r=b.d=new Map()
s=r.get(c)
if(s==null){s=A.a_(a,b,null,c,null)
r.set(c,s)}return s},
a_(a,b,c,d,e){var s,r,q,p,o,n,m,l,k,j,i
if(b===d)return!0
if(A.bn(d))return!0
s=b.w
if(s===4)return!0
if(A.bn(b))return!1
if(b.w===1)return!0
r=s===13
if(r)if(A.a_(a,c[b.x],c,d,e))return!0
q=d.w
p=t.a
if(b===p||b===t.T){if(q===7)return A.a_(a,b,c,d.x,e)
return d===p||d===t.T||q===6}if(d===t.K){if(s===7)return A.a_(a,b.x,c,d,e)
return s!==6}if(s===7){if(!A.a_(a,b.x,c,d,e))return!1
return A.a_(a,A.hS(a,b),c,d,e)}if(s===6)return A.a_(a,p,c,d,e)&&A.a_(a,b.x,c,d,e)
if(q===7){if(A.a_(a,b,c,d.x,e))return!0
return A.a_(a,b,c,A.hS(a,d),e)}if(q===6)return A.a_(a,b,c,p,e)||A.a_(a,b,c,d.x,e)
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
if(!A.a_(a,j,c,i,e)||!A.a_(a,i,e,j,c))return!1}return A.jc(a,b.x,c,d.x,e)}if(q===11){if(b===t.g)return!0
if(p)return!1
return A.jc(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.lt(a,b,c,d,e)}if(o&&q===10)return A.ly(a,b,c,d,e)
return!1},
jc(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
if(!A.a_(a3,a4.x,a5,a6.x,a7))return!1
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
if(!A.a_(a3,p[h],a7,g,a5))return!1}for(h=0;h<m;++h){g=l[h]
if(!A.a_(a3,p[o+h],a7,g,a5))return!1}for(h=0;h<i;++h){g=l[m+h]
if(!A.a_(a3,k[h],a7,g,a5))return!1}f=s.c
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
if(!A.a_(a3,e[a+2],a7,g,a5))return!1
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
for(o=0;o<q;++o)p[o]=A.cG(a,b,r[o])
return A.j4(a,p,null,c,d.y,e)}return A.j4(a,b.y,null,c,d.y,e)},
j4(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.a_(a,b[s],d,e[s],f))return!1
return!0},
ly(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.a_(a,r[s],c,q[s],e))return!1
return!0},
bM(a){var s=a.w,r=!0
if(!(a===t.a||a===t.T))if(!A.bn(a))if(s!==6)r=s===7&&A.bM(a.x)
return r},
bn(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
j3(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
h_(a){return a>0?new Array(a):v.typeUniverse.sEA},
aA:function aA(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dY:function dY(){this.c=this.b=this.a=null},
fY:function fY(a){this.a=a},
dX:function dX(){},
cC:function cC(a){this.a=a},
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
s.co(a,b)
return s},
jg(a){return new A.dU(new A.T($.O,a.h("T<0>")),a.h("dU<0>"))},
j8(a,b){a.$2(0,null)
b.b=!0
return b.a},
i3(a,b){A.la(a,b)},
j7(a,b){b.b2(a)},
j6(a,b){b.b4(A.aL(a),A.bl(a))},
la(a,b){var s,r,q=new A.h1(b),p=new A.h2(b)
if(a instanceof A.T)a.bP(q,p,t.z)
else{s=t.z
if(a instanceof A.T)a.cc(q,p,s)
else{r=new A.T($.O,t._)
r.a=8
r.c=a
r.bP(q,p,s)}}},
jl(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.O
return r.bH(r,t.as.a(new A.he(s)),t.H,t.S,t.z)},
iX(a,b,c){return 0},
eb(a){var s
if(t.C.b(a)){s=a.ga1()
if(s!=null)return s}return B.G},
lp(a,b){var s=$.O
if(s===B.p)return null
s.cJ(s,a,b)
return null},
lq(a,b){if($.O!==B.p)A.lp(a,b)
if(b==null)if(t.C.b(a)){b=a.ga1()
if(b==null){A.iK(a,B.G)
b=B.G}}else b=B.G
else if(t.C.b(a))A.iK(a,b)
return new A.as(a,b)},
hZ(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t._;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.kv()
b.aH(new A.as(new A.aE(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.bF(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.a5()
b.ad(n.a)
A.be(b,p)
return}b.a^=2
o=b.b
o.a6(o,new A.fK(n,b))},
be(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.n,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.aQ(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.be(e.a,d)
q.a=l
k=l.a}j=e.a.c
q.b=n
q.c=j
if(o){p=d.c
p=(p&1)!==0||(p&15)===8}else p=!0
if(p){i=d.b.b
h=$.O
if(h!==i)$.O=i
else h=null
d=d.c
if((d&15)===8)new A.fO(q,e,n).$0()
else if(o){if((d&1)!==0)new A.fN(q,j).$0()}else if((d&2)!==0)new A.fM(e,q).$0()
if(h!=null)$.O=h
d=q.c
if(d instanceof A.T){p=q.a.$ti
p=p.h("ax<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.af(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.hZ(d,g,!0)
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
if(s.b(a))return b.bH(b,s.a(a),t.z,t.K,t.j)
s=t.v
if(s.b(a))return b.aX(b,s.a(a),t.z,t.K)
throw A.l(A.cN(a,"onError",u.c))},
lD(){var s,r
for(s=$.bI;s!=null;s=$.bI){$.cI=null
r=s.b
$.bI=r
if(r==null)$.cH=null
s.a.$0()}},
lS(){$.i6=!0
try{A.lD()}finally{$.cI=null
$.i6=!1
if($.bI!=null)$.il().$1(A.jn())}},
jk(a){var s=new A.dV(a),r=$.cH
if(r==null){$.bI=$.cH=s
if(!$.i6)$.il().$1(A.jn())}else $.cH=r.b=s},
lK(a){var s,r,q,p=$.bI
if(p==null){A.jk(a)
$.cI=$.cH
return}s=new A.dV(a)
r=$.cI
if(r==null){s.b=p
$.bI=$.cI=s}else{q=r.b
s.b=q
$.cI=r.b=s
if(q==null)$.cH=s}},
hz(a){var s=$.O
if(B.p===s){A.i7(B.p,a)
return}A.i7(s,s.bI(s,a,t.H))
return},
mF(a,b){A.hf(a,"stream",t.K)
return new A.e1(b.h("e1<0>"))},
lI(a,b){A.lK(new A.h8(a,b))},
i7(a,b){if(B.p!==a)b=a.di(b,t.H)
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
dU:function dU(a,b){this.a=a
this.b=!1
this.$ti=b},
h1:function h1(a){this.a=a},
h2:function h2(a){this.a=a},
he:function he(a){this.a=a},
aa:function aa(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bH:function bH(a,b){this.a=a
this.$ti=b},
as:function as(a,b){this.a=a
this.b=b},
dW:function dW(){},
co:function co(a,b){this.a=a
this.$ti=b},
bd:function bd(a,b,c,d,e){var _=this
_.a=null
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
T:function T(a,b){var _=this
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
dV:function dV(a){this.a=a
this.b=null},
dE:function dE(){},
fl:function fl(a,b){this.a=a
this.b=b},
fm:function fm(a,b){this.a=a
this.b=b},
e1:function e1(a){this.$ti=a},
fw:function fw(){},
fx:function fx(a,b,c){this.a=a
this.b=b
this.c=c},
fy:function fy(a,b,c){this.a=a
this.b=b
this.c=c},
h8:function h8(a,b){this.a=a
this.b=b},
kp(a,b){return new A.aF(a.h("@<0>").v(b).h("aF<1,2>"))},
aG(a,b,c){return b.h("@<0>").v(c).h("iB<1,2>").a(A.mb(a,new A.aF(b.h("@<0>").v(c).h("aF<1,2>"))))},
a3(a,b){return new A.aF(a.h("@<0>").v(b).h("aF<1,2>"))},
dg(a){return new A.bg(a.h("bg<0>"))},
iD(a,b){return b.h("iC<0>").a(A.mc(a,new A.bg(b.h("bg<0>"))))},
i_(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
b8(a,b,c){var s=A.kp(b,c)
s.H(0,a)
return s},
hQ(a){var s,r
if(A.ie(a))return"{...}"
s=new A.bB("")
try{r={}
B.b.B($.aq,a)
s.a+="{"
r.a=!0
a.P(0,new A.eQ(r,s))
s.a+="}"}finally{if(0>=$.aq.length)return A.D($.aq,-1)
$.aq.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
bg:function bg(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
e0:function e0(a){this.a=a
this.c=this.b=null},
cu:function cu(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
A:function A(){},
G:function G(){},
eP:function eP(a){this.a=a},
eQ:function eQ(a,b){this.a=a
this.b=b},
aR:function aR(){},
cA:function cA(){},
lF(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.aL(r)
q=A.iw(String(s),null)
throw A.l(q)}q=A.h3(p)
return q},
h3(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dZ(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.h3(a[s])
return a},
iA(a,b,c){return new A.c1(a,b)},
lc(a){return a.e_()},
kK(a,b){return new A.fS(a,[],A.m7())},
kL(a,b,c){var s,r=new A.bB(""),q=A.kK(r,b)
q.aE(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
dZ:function dZ(a,b){this.a=a
this.b=b
this.c=null},
e_:function e_(a){this.a=a},
cS:function cS(){},
cU:function cU(){},
c1:function c1(a,b){this.a=a
this.b=b},
dd:function dd(a,b){this.a=a
this.b=b},
eK:function eK(){},
eM:function eM(a){this.b=a},
eL:function eL(a){this.a=a},
fT:function fT(){},
fU:function fU(a,b){this.a=a
this.b=b},
fS:function fS(a,b,c){this.c=a
this.a=b
this.b=c},
hJ(a){},
kb(a,b){a=A.a6(a,new Error())
if(a==null)a=A.ai(a)
a.stack=b.k(0)
throw a},
iE(a,b,c,d){var s,r=c?J.kl(a,d):J.kk(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
iF(a,b,c){var s,r=A.n([],c.h("B<0>"))
for(s=J.bp(a);s.m();)B.b.B(r,c.a(s.gq()))
if(b)return r
r.$flags=1
return r},
b9(a,b){var s,r=A.n([],b.h("B<0>"))
for(s=a.gt(a);s.m();)B.b.B(r,s.gq())
return r},
dz(a,b,c){return new A.bY(a,A.iz(a,!1,b,!1,c,""))},
iO(a,b,c){var s=J.bp(b)
if(!s.m())return a
if(c.length===0){do a+=A.z(s.gq())
while(s.m())}else{a+=A.z(s.gq())
while(s.m())a=a+c+A.z(s.gq())}return a},
kv(){return A.bl(new Error())},
cV(a){if(typeof a=="number"||A.i5(a)||a==null)return J.w(a)
if(typeof a=="string")return JSON.stringify(a)
return A.iJ(a)},
kc(a,b){A.hf(a,"error",t.K)
A.hf(b,"stackTrace",t.j)
A.kb(a,b)},
cP(a){return new A.cO(a)},
cM(a,b){return new A.aE(!1,null,b,a)},
cN(a,b,c){return new A.aE(!0,a,b,c)},
kr(a,b){return new A.cd(null,null,!0,a,b,"Value not in range")},
bz(a,b,c,d,e){return new A.cd(b,c,!0,a,d,"Invalid value")},
ks(a,b,c){if(0>a||a>c)throw A.l(A.bz(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.l(A.bz(b,a,c,"end",null))
return b}return c},
hR(a,b){if(a<0)throw A.l(A.bz(a,0,null,b,null))
return a},
hK(a,b,c,d){return new A.d7(b,!0,a,d,"Index out of range")},
dP(a){return new A.cl(a)},
hX(a){return new A.dN(a)},
aT(a){return new A.ba(a)},
af(a){return new A.cT(a)},
iw(a,b){return new A.eC(a,b)},
kj(a,b,c){var s,r
if(A.ie(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.n([],t.s)
B.b.B($.aq,a)
try{A.lC(a,s)}finally{if(0>=$.aq.length)return A.D($.aq,-1)
$.aq.pop()}r=A.iO(b,t.c.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
hL(a,b,c){var s,r
if(A.ie(a))return b+"..."+c
s=new A.bB(b)
B.b.B($.aq,a)
try{r=s
r.a=A.iO(r.a,a,", ")}finally{if(0>=$.aq.length)return A.D($.aq,-1)
$.aq.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
lC(a,b){var s,r,q,p,o,n,m,l=a.gt(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.m())return
s=A.z(l.gq())
B.b.B(b,s)
k+=s.length+2;++j}if(!l.m()){if(j<=5)return
if(0>=b.length)return A.D(b,-1)
r=b.pop()
if(0>=b.length)return A.D(b,-1)
q=b.pop()}else{p=l.gq();++j
if(!l.m()){if(j<=4){B.b.B(b,A.z(p))
return}r=A.z(p)
if(0>=b.length)return A.D(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gq();++j
for(;l.m();p=o,o=n){n=l.gq();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.D(b,-1)
k-=b.pop().length+2;--j}B.b.B(b,"...")
return}}q=A.z(p)
r=A.z(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.D(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.b.B(b,m)
B.b.B(b,q)
B.b.B(b,r)},
iG(a,b,c,d,e){return new A.b0(a,b.h("@<0>").v(c).v(d).v(e).h("b0<1,2,3,4>"))},
iH(a,b,c,d){var s
if(B.K===c){s=B.r.gG(a)
b=J.aw(b)
return A.hW(A.aU(A.aU($.hE(),s),b))}if(B.K===d){s=B.r.gG(a)
b=J.aw(b)
c=J.aw(c)
return A.hW(A.aU(A.aU(A.aU($.hE(),s),b),c))}s=B.r.gG(a)
b=J.aw(b)
c=J.aw(c)
d=J.aw(d)
d=A.hW(A.aU(A.aU(A.aU(A.aU($.hE(),s),b),c),d))
return d},
fD:function fD(){},
J:function J(){},
cO:function cO(a){this.a=a},
aI:function aI(){},
aE:function aE(a,b,c,d){var _=this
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
d7:function d7(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
cl:function cl(a){this.a=a},
dN:function dN(a){this.a=a},
ba:function ba(a){this.a=a},
cT:function cT(a){this.a=a},
du:function du(){},
ci:function ci(){},
fG:function fG(a){this.a=a},
eC:function eC(a,b){this.a=a
this.b=b},
d:function d(){},
v:function v(a,b,c){this.a=a
this.b=b
this.$ti=c},
a8:function a8(){},
p:function p(){},
e4:function e4(){},
bB:function bB(a){this.a=a},
cW:function cW(a,b){this.a=a
this.$ti=b},
ec:function ec(){},
iS(a){var s,r,q,p,o,n=null,m=A.U(A.e(v.G.document).activeElement)
if(m==null||!A.e5(a.contains(m)))return n
s=A.t(m.tagName).toLowerCase()
if(s==="input"){r=A.t(m.value)
q=A.t(m.id).length===0?n:A.t(m.id)
p=A.t(m.name).length===0?n:A.t(m.name)
o=A.t(m.type).length===0?n:A.t(m.type)
return new A.dR("input",r,q,p,o,A.iR(a,m),A.i2(m.selectionStart),A.i2(m.selectionEnd))}if(s==="textarea"){r=A.t(m.value)
q=A.t(m.id).length===0?n:A.t(m.id)
p=A.t(m.name).length===0?n:A.t(m.name)
return new A.dR("textarea",r,q,p,n,A.iR(a,m),A.I(m.selectionStart),A.I(m.selectionEnd))}return n},
iR(a,b){var s,r,q,p,o,n=A.n([],t.dC),m=n.$flags|0,l=b
for(;;){s=l!==a
if(!s)break
r=A.U(l.parentNode)
if(r==null)return null
q=A.e(r.childNodes)
o=0
for(;;){if(!(o<A.I(q.length))){p=-1
break}if(A.U(q.item(o))===l){p=o
break}++o}if(p===-1)return null
m&1&&A.e9(n,"insert",2)
n.splice(0,0,p)
l=r}if(s)return null
return n},
ep:function ep(a,b,c){var _=this
_.a=a
_.c=_.b=null
_.d=b
_.e=c
_.r=_.f=!1},
ez:function ez(a){this.a=a},
et:function et(a,b){this.a=a
this.b=b},
ey:function ey(a,b){this.a=a
this.b=b},
ev:function ev(a){this.a=a},
ew:function ew(a){this.a=a},
eq:function eq(a,b){this.a=a
this.b=b},
ex:function ex(a,b){this.a=a
this.b=b},
er:function er(){},
es:function es(){},
eu:function eu(a,b){this.a=a
this.b=b},
cp:function cp(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.d=c
_.f=_.e=!1},
dR:function dR(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f
_.r=g
_.w=h},
V:function V(){},
X:function X(){},
ah(a,b,c,d,e){var s,r,q,p,o,n,m,l="className",k=null,j="style",i=a.i(0,l),h=i==null?k:J.w(i),g=a.i(0,j)
i=c==null
s=i?k:c.T()
if(s==null)s=B.a
A:{if(t.G.b(g)){r=g
break A}if(typeof g=="string"){r=A.aG(["_cssText",g],t.N,t.X)
break A}r=B.a
break A}q=A.js(d,B.a,s,e,r)
r=t.N
s=t.X
p=A.b8(a,r,s)
p.V(0,j)
if(i)o=k
else o=c.a9!=null||c.aa!=null||c.ab!=null||c.ac!=null||c.a8!=null||c.au!=null||c.av!=null||c.aw!=null||c.az!=null||c.aA!=null
if(o===!0){c.toString
n="flint-s-"+B.r.dP(A.lR(A.lM(c)),36)}else n=k
m=A.mm(A.n([h,b,n],t.d4))
s=A.b8(p,r,s)
if(m.length!==0)s.j(0,l,m)
if(n!=null){c.toString
s.j(0,"_flintStyleCss",A.lL(n,c))}if(q.a!==0){if(typeof g=="string"){i=i?k:c.T()
i=new A.ad(A.n([A.hA(A.js(d,B.a,i==null?B.a:i,e,B.a)),g],t.s),t.h.a(new A.hw()),t.B).E(0,"; ")}else i=q
s.j(0,j,i)}return s},
js(a,b,c,d,e){var s,r,q,p,o,n,m=A.a3(t.N,t.X)
for(s=[a,b,c,d,e],r=s.length,q=0;q<r;++q)for(p=s[q].gJ(),p=p.gt(p);p.m();){o=p.gq()
n=o.b
if(n!=null&&o.a!=="_cssText")m.j(0,o.a,n)}return m},
ar(a,b){var s,r,q=[]
if(a!=null)q.push(a)
B.b.H(q,b)
s=A.Z(q)
r=s.h("M<1,x>")
q=A.b9(new A.M(q,s.h("x(1)").a(A.ib()),r),r.h("Y.E"))
q.$flags=1
return q},
mv(a){var s
if(a instanceof A.x)return a
if(a instanceof A.V)return new A.b3(a)
if(t.c.b(a))return new A.b4(J.jZ(a,A.ib(),t.w).cd(0,!1))
s=a==null?null:J.w(a)
return new A.aN(s==null?"":s)},
mm(a){var s=A.Z(a)
return new A.a4(new A.ad(a,s.h("P(1)").a(new A.hs()),s.h("ad<1>")),s.h("c(1)").a(new A.ht()),s.h("a4<1,c>")).E(0," ")},
hA(a){var s=A.q(a).h("H<1,2>")
return new A.a4(new A.ad(new A.H(a,s),s.h("P(d.E)").a(new A.hB()),s.h("ad<d.E>")),s.h("c(d.E)").a(new A.hC()),s.h("a4<d.E,c>")).E(0,"; ")},
lL(a,b){var s,r,q,p,o,n=A.n([],t.s)
for(s=b.gbl(),s=new A.H(s,A.q(s).h("H<1,2>")).gt(0),r="."+a;s.m();){q=s.d
p=A.i9(q.b.T())
if(p.length===0)continue
B.b.B(n,r+q.a+" { "+p+"; }")}for(s=b.gcb(),s=new A.H(s,A.q(s).h("H<1,2>")).gt(0);s.m();){q=s.d
p=A.i9(q.b.T())
if(p.length===0)continue
o=q.a.c
B.b.B(n,'[data-theme="'+o+'"] .'+a+", ."+a+'[data-theme="'+o+'"] { '+p+"; }")}for(s=b.gbT(),s=new A.H(s,A.q(s).h("H<1,2>")).gt(0);s.m();){q=s.d
p=A.i9(q.b.T())
if(p.length===0)continue
B.b.B(n,"@media (min-width: "+q.a.c+"px) { ."+a+" { "+p+"; } }")}return B.b.E(n,"\n")},
lM(a){var s,r=a.gbl(),q=A.q(r).h("H<1,2>"),p=t.N
r=A.b9(A.di(new A.H(r,q),q.h("c(d.E)").a(new A.h9()),q.h("d.E"),p),p)
q=a.gcb()
s=A.q(q).h("H<1,2>")
B.b.H(r,A.di(new A.H(q,s),s.h("c(d.E)").a(new A.ha()),s.h("d.E"),p))
s=a.gbT()
q=A.q(s).h("H<1,2>")
B.b.H(r,A.di(new A.H(s,q),q.h("c(d.E)").a(new A.hb()),q.h("d.E"),p))
return B.b.E(r,"|")},
i9(a){var s=A.q(a).h("H<1,2>")
return new A.a4(new A.ad(new A.H(a,s),s.h("P(d.E)").a(new A.hc()),s.h("ad<d.E>")),s.h("c(d.E)").a(new A.hd()),s.h("a4<d.E,c>")).E(0,"; ")},
lR(a){var s,r,q,p
for(s=new A.bQ(a),r=t.e8,s=new A.az(s,s.gn(0),r.h("az<A.E>")),r=r.h("A.E"),q=2166136261;s.m();){p=s.d
q=((q^(p==null?r.a(p):p))>>>0)*16777619>>>0}return q},
hw:function hw(){},
hs:function hs(){},
ht:function ht(){},
hB:function hB(){},
hC:function hC(){},
h9:function h9(){},
ha:function ha(){},
hb:function hb(){},
hc:function hc(){},
hd:function hd(){},
x:function x(){},
aN:function aN(a){this.a=a},
b4:function b4(a){this.a=a},
a1:function a1(a,b,c){this.a=a
this.b=b
this.c=c},
b3:function b3(a){this.a=a},
iv(a){var s,r,q=a.i(0,"component")
q=q==null?null:J.w(q)
if(q==null)q=""
s=A.l8(a.i(0,"props"))
r=a.i(0,"url")
if(r!=null)J.w(r)
r=a.i(0,"version")
if(r!=null)J.w(r)
return new A.bU(q,s)},
m8(a,b,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="from",d="to",c={}
c.a=s
c.a=null
r=v.G
q=A.U(A.e(r.document).querySelector(a))
if(q==null)throw A.l(A.aT('No element found for selector "'+a+'".'))
p=A.av(q.getAttribute("data-flint-flavor"))
if(p==null){p=A.U(A.e(r.document).querySelector('meta[name="flint-flavor"]'))
p=p==null?f:A.av(p.getAttribute("content"))
o=p}else o=p
if(o==null)o=""
if(o.length!==0)B.c.K(o.toLowerCase())
n=A.ll(a0,f,f)
p=n!=null
if(p&&A.av(q.getAttribute("data-theme"))==null)q.setAttribute("data-theme",n.c)
if(p){p=$.hF()
p.b=B.F
p.c="flint.theme.mode"
p.d=q
m=p.a
l=p.dc()
if(l==null)l=p.dd()
if(l==null)l=n
m.a=m.$ti.c.a(l)
m.c8()
p.br(m.a)}p=t.q
A.ih(A.iL(f,f,f,A.n([new A.aH("flint-spin",A.n([new A.a2(e,A.a(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.ao("rotate("+A.i(0,!1)+")"),f,f,f,f,f,f,f,f)),new A.a2(d,A.a(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.ao("rotate("+A.i("360deg",!1)+")"),f,f,f,f,f,f,f,f))],p)),new A.aH("flint-fade-in",A.n([new A.a2(e,B.bb),new A.a2(d,B.bp)],p)),new A.aH("flint-slide-up",A.n([new A.a2(e,B.bo),new A.a2(d,B.a4)],p)),new A.aH("flint-slide-down",A.n([new A.a2(e,B.bD),new A.a2(d,B.a4)],p)),new A.aH("flint-scale-in",A.n([new A.a2(e,B.bz),new A.a2(d,B.bh)],p))],t.O),f,"flint-animations",f,f))
k=A.l3(f,f,f)
if(k!=null)A.ih(k)
A.ih(a0)
for(j=0;!1;++j)A.mq(B.d8[j])
i=A.av(q.getAttribute("data-flint-page"))
if(i==null||B.c.K(i).length===0)A.aX(A.aT("Missing data-flint-page payload on Flint app root."))
h=B.E.b6(i,f)
if(!t.P.b(h))A.aX(A.aT("Invalid Flint page payload."))
g=A.iv(h)
p=t.N
c.b=0
p=new A.hk(c,q,B.d9,b,f,f,new A.ep(q,A.a3(p,t.k),A.dg(p)))
m=new A.hj(c,a,q,p)
p.$2(g,0)
A.e(r.window).addEventListener("flint:navigate",A.h7(new A.hh(m)))
A.e(r.window).addEventListener("popstate",A.h7(new A.hi(m)))},
l3(a,b,c){return null},
ll(a,b,c){var s=a.c
s=s==null?null:s.c
return s},
l8(a){if(t.P.b(a))return a
if(t.I.b(a))return a.be(0,new A.h0(),t.N,t.z)
return B.ah},
le(a){var s,r=v.G,q=A.t(A.e(A.e(r.window).location).pathname),p=A.t(A.e(A.e(r.window).location).search),o=A.e(new r.XMLHttpRequest())
r=new A.T($.O,t.bJ)
s=new A.co(r,t.cp)
o.open("GET",q+p,!0)
o.setRequestHeader("Accept","text/html")
p=t.bX
q=t.m
A.hY(o,"load",p.a(new A.h5(o,s,a)),!1,q)
A.hY(o,"error",p.a(new A.h6(s)),!1,q)
o.send()
return r},
lW(a){var s,r,q,p=A.dz("<title[^>]*>(.*?)</title>",!1,!0).dE(a)
if(p==null)return null
s=p.b
if(1>=s.length)return A.D(s,1)
r=s[1]
if(r==null)r=""
q=A.e(A.e(v.G.document).createElement("textarea"))
q.innerHTML=r
s=A.av(q.textContent)
return B.c.K(s==null?r:s)},
bU:function bU(a,b){this.a=a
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
cs:function cs(a,b){this.a=a
this.b=b},
dC:function dC(a,b,c){this.a=a
this.b=b
this.$ti=c},
fk:function fk(a,b){this.a=a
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
fj:function fj(a){this.a=a},
fi:function fi(){},
bN:function bN(){},
eg:function eg(){},
dh:function dh(){},
dQ:function dQ(){},
hG(a){return new A.f(a)},
ej(a,b,c,d){return new A.f("rgba("+a+", "+b+", "+c+", "+A.z(d)+")")},
a(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7){return new A.k(e4,d0,g3,c0,d6,d3,d5,d2,a3,b6,b,c4,c3,a5,a7,b0,a8,a9,a6,b8,b9,e5,f8,e8,o,c5,g7,e0,e2,e3,p,e9,f0,d,d7,f9,e,d1,b3,b4,b5,c9,c6,r,f4,f7,f5,f6,g2,g5,e1,s,e7,f,e6,l,h,n,m,i,k,j,d9,f2,d8,b7,g,g1,g0,c,g4,c1,b1,b2,a,a2,q,f1,a4,c2,c8,a1,f3,d4,c7,g6,a0)},
lO(a){return null},
lE(a){return null},
ix(a,b){var s=A.Z(b)
return new A.d2("linear-gradient("+a+"deg, "+new A.M(b,s.h("c(1)").a(A.jx()),s.h("M<1,c>")).E(0,", ")+")")},
eD(a,b){var s=A.i(a,!1),r=A.Z(b)
return new A.d2("radial-gradient("+("circle at "+s)+", "+new A.M(b,r.h("c(1)").a(A.jx()),r.h("M<1,c>")).E(0,", ")+")")},
ee(a){var s
if(a.length===0)throw A.l(A.cN(a,"layers","Must not be empty."))
s=A.Z(a)
return new A.ed(new A.M(a,s.h("c(1)").a(A.mt()),s.h("M<1,c>")).E(0,", "))},
lk(a){A.ai(a)
if(a instanceof A.ac)return a.p()
return A.i(a,!1)},
lj(a){var s
if(typeof a=="number"){B.r.ci(a,1)
s=B.r.dO(a)
return""+s+"%"}return A.i(a,!1)},
kB(a,b){return new A.b(a,b)},
dK(a,b){return new A.b("color."+a,b)},
hO(a){return new A.a2("from",a)},
hP(a){return new A.a2("to",a)},
c3(a,b){return new A.a2(a,b)},
dG(a,b){return new A.aH(a,b)},
iL(a,b,c,d,e,f,g,h){return new A.fd(f,g,h,c,b,a,e,d)},
ii(a){var s=A.q(a).h("H<1,2>")
return new A.a4(new A.ad(new A.H(a,s),s.h("P(d.E)").a(new A.hx()),s.h("ad<d.E>")),s.h("c(d.E)").a(new A.hy()),s.h("a4<d.E,c>")).E(0,"; ")},
lN(a,b){if((b==null?null:B.c.K(J.w(b)).toLowerCase())!=="none")return""
return B.b.E(A.n([a+"::-webkit-scrollbar { width: 0; height: 0; display: none; }",a+"::-webkit-scrollbar-track { background: transparent; }",a+"::-webkit-scrollbar-thumb { background: transparent; }"],t.s),"\n")},
ka(a,b,c){return new A.m(c,null,a,b)},
k9(a){return new A.m(a,a,a,a)},
hH(a,b){return new A.m(b,a,b,a)},
iN(a){return new A.W(""+a+"%")},
ab(a,b,c){return new A.ak(c,a,b)},
a0(a){return new A.ak(1,a,"solid")},
dI(a){return new A.ao("translate3d("+A.i(0,!1)+", "+A.i(a,!1)+", "+A.i(0,!1)+")")},
iP(a){return new A.ao("translateX("+A.i(a,!1)+")")},
dH(a){return new A.ao("rotate("+A.i(a,!1)+")")},
hU(a){var s
if(a.length===0)throw A.l(A.cN(a,"transforms","Must not be empty."))
s=A.Z(a)
return new A.ao(new A.M(a,s.h("c(1)").a(new A.fq()),s.h("M<1,c>")).E(0," "))},
hV(a,b,c){return new A.aB(a+" "+b+"ms "+c.a)},
ky(a){var s
if(a.length===0)throw A.l(A.cN(a,"transitions","Must not be empty."))
s=A.Z(a)
return new A.aB(new A.M(a,s.h("c(1)").a(new A.fr()),s.h("M<1,c>")).E(0,", "))},
i(a,b){A.e5(b)
if(a==null)return""
if(a instanceof A.b)return a.p()
if(a instanceof A.W)return a.a
if(a instanceof A.ak)return a.p()
if(a instanceof A.a7)return a.p()
if(typeof a=="number")return b?B.ad.k(a):A.z(a)+"px"
return J.w(a)},
lZ(a){var s,r,q,p=A.a3(t.N,t.X)
for(s=new A.H(a,A.q(a).h("H<1,2>")).gt(0);s.m();){r=s.d
q=r.b
if(q!=null&&!J.R(q,""))p.j(0,r.a,q)}return p},
lJ(a){var s,r=B.c.K(a),q=A.dz("[^a-zA-Z0-9_-]+",!0,!1)
r=A.cJ(r,q,"-")
q=A.dz("^-+|-+$",!0,!1)
s=A.cJ(r,q,"")
return s.length===0?"style":s},
f:function f(a){this.a=a},
k:function k(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7){var _=this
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
_.bU=c8
_.bV=c9
_.bW=d0
_.bX=d1
_.al=d2
_.bY=d3
_.am=d4
_.an=d5
_.dt=d6
_.ao=d7
_.ba=d8
_.du=d9
_.bb=e0
_.dv=e1
_.bZ=e2
_.bc=e3
_.ap=e4
_.aq=e5
_.dw=e6
_.c_=e7
_.c0=e8
_.ar=e9
_.c1=f0
_.c2=f1
_.a8=f2
_.au=f3
_.av=f4
_.aw=f5
_.dz=f6
_.dA=f7
_.dB=f8
_.dC=f9
_.dD=g0
_.az=g1
_.aA=g2
_.a9=g3
_.aa=g4
_.ab=g5
_.ac=g6
_.aB=g7},
d2:function d2(a){this.a=a},
ed:function ed(a){this.a=a},
d3:function d3(a){this.a=a},
ac:function ac(a,b){this.a=a
this.b=b},
aD:function aD(a,b,c){this.c=a
this.a=b
this.b=c},
dL:function dL(a){this.a=a},
al:function al(a,b,c){this.c=a
this.a=b
this.b=c},
b:function b(a,b){this.a=a
this.b=b},
d_:function d_(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=d},
eB:function eB(a,b,c){this.a=a
this.b=b
this.c=c},
a2:function a2(a,b){this.a=a
this.b=b},
aH:function aH(a,b){this.a=a
this.b=b},
fo:function fo(){},
fp:function fp(){},
fd:function fd(a,b,c,d,e,f,g,h){var _=this
_.a=a
_.b=b
_.c=c
_.e=d
_.f=e
_.r=f
_.w=g
_.y=h},
fe:function fe(){},
hx:function hx(){},
hy:function hy(){},
m:function m(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
en:function en(a){this.a=a},
W:function W(a){this.a=a},
ak:function ak(a,b,c){this.a=a
this.b=b
this.c=c},
a7:function a7(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=d},
ao:function ao(a){this.a=a},
fq:function fq(){},
fn:function fn(a){this.a=a},
d0:function d0(a){this.a=a},
ef:function ef(){},
ff:function ff(){},
em:function em(a){this.a=a},
dv:function dv(a){this.a=a},
fs:function fs(){},
eo:function eo(){},
ft:function ft(a){this.a=a},
aB:function aB(a){this.a=a},
fr:function fr(){},
hT:function hT(a){this.a=a},
b1:function b1(a,b,c){this.c=a
this.a=b
this.b=c},
cY:function cY(a,b,c){this.c=a
this.a=b
this.b=c},
ea:function ea(a,b){this.a=a
this.b=b},
c2:function c2(a,b,c){this.c=a
this.a=b
this.b=c},
cc:function cc(a,b,c){this.c=a
this.a=b
this.b=c},
aZ(a,b,c,d,e,f,g){var s=A.b8(e,t.N,t.X),r=e.i(0,"type")
s.j(0,"type",r==null?"button":r)
s.j(0,"onClick",d)
s=A.ah(s,null,A.m3(!1,!1,B.b8,f,g).Z(c),B.a,B.a)
r=A.n([],t.Y)
B.b.H(r,A.ar(a==null?null:a,b))
return new A.bs("button",s,r)},
bs:function bs(a,b,c){this.a=a
this.b=b
this.c=c},
fh:function fh(a,b,c){this.a=a
this.b=b
this.c=c},
ay(a,b,c){var s,r,q="currentColor",p=t.N,o=t.X,n=A.b8(B.a,p,o)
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
p=A.ah(n,null,null,A.aG(["display","inline-block","width",s,"height",r,"color",b==null?q:b,"vertical-align","middle","flex-shrink",0],p,o),B.a)
o=A.n([],t.Y)
n=a.c
s=A.Z(n)
B.b.H(o,new A.M(n,s.h("x(1)").a(new A.eH()),s.h("M<1,x>")))
return new A.d5("svg",p,o)},
jb(a){return""+a+"px"},
at:function at(a,b){this.a=a
this.c=b},
K:function K(a){this.b=a},
d5:function d5(a,b,c){this.a=a
this.b=b
this.c=c},
eH:function eH(){},
r(a,b){return new A.bu("div",A.ah(B.a,null,b,B.a,B.a),A.ar(null,a))},
bu:function bu(a,b,c){this.a=a
this.b=b
this.c=c},
d6:function d6(a,b,c){this.a=a
this.b=b
this.c=c},
an(a,b,c,d,e){var s=A.b8(B.a,t.N,t.X)
s.j(0,"href",d)
if(e!=null)s.j(0,"target",e)
return new A.df("a",A.ah(s,null,c,B.a,B.a),A.ar(a,b))},
df:function df(a,b,c){this.a=a
this.b=b
this.c=c},
a5(a,b){var s=null,r=b.x
if(r===B.i)r=B.e
else if(r==null)r=B.e
return new A.dA("div",A.ah(B.a,s,A.a(s,b.z,s,s,b.p4,b.am,s,b.ao,s,s,s,s,s,s,b.fx,s,s,b.x2,b.al,s,s,s,r,s,s,s,B.c0,s,s,b.ay,s,s,s,b.rx,b.ry,b.y,s,s,s,b.d,s,s,b.as,s,b.fy,s,b.ab,s,s,b.b,s,s,b.f,b.aa,b.r,b.e,s,b.aq,s,b.id,s,s,s,b.a,b.dx,b.an,s,b.fr,s,s,s,b.ap,b.a9,b.xr,s,s,s,b.dy,b.p3,b.ar,s,s,b.c,s,s,b.ac,b.go),B.dx,B.a),A.ar(s,a))},
dA:function dA(a,b,c){this.a=a
this.b=b
this.c=c},
m3(a,b,c,d,e){var s=null,r=$.jT().Z(A.m4(c)).Z(A.m5(e,d)),q=A.a(A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.ao("scale(0.98)"),s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"none",s,s,s,s,s,s,s,s,s,s,s,s,new A.a7(0,0,3,A.jy(d)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"none",s,s,s,s,s,s,s,s,s,s,s,s,new A.a7(0,0,3,A.jy(d)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return r.Z(q)},
m4(a){var s
switch(a.a){case 0:s=B.bv
break
case 1:s=B.bn
break
case 2:s=B.bC
break
case 3:s=B.bB
break
default:s=null}return s},
m5(a,b){var s,r=null
switch(a.a){case 0:s=A.a(r,r,r,r,r,A.jA(b),r,A.a0(A.jA(b)),r,r,r,r,r,r,r,r,r,A.my(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 1:s=A.a(r,r,r,r,r,A.jz(b),r,A.a0(A.jz(b)),r,r,r,r,r,r,r,r,r,A.ij(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 2:s=A.a(r,r,r,r,r,B.m,r,A.a0(A.mx(b)),r,r,r,r,r,r,r,r,r,A.ij(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 3:s=A.a(r,r,r,r,r,B.m,r,B.an,r,r,r,r,r,r,r,r,r,A.ij(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
default:s=r}return s},
jA(a){var s
switch(a.a){case 0:s=new A.b("color.neutralSolid","#111827").p()
break
case 1:s=new A.b("color.primarySolid","#155eef").p()
break
case 2:s=new A.b("color.successSolid","#079455").p()
break
case 3:s=new A.b("color.warningSolid","#dc6803").p()
break
case 4:s=new A.b("color.dangerSolid","#d92d20").p()
break
case 5:s=new A.b("color.infoSolid","#1570ef").p()
break
default:s=null}return s},
jz(a){var s
switch(a.a){case 0:s=new A.b("color.neutralSoft","#f3f4f6").p()
break
case 1:s=new A.b("color.primarySoft","#eff4ff").p()
break
case 2:s=new A.b("color.successSoft","#ecfdf3").p()
break
case 3:s=new A.b("color.warningSoft","#fffaeb").p()
break
case 4:s=new A.b("color.dangerSoft","#fef3f2").p()
break
case 5:s=new A.b("color.infoSoft","#eff8ff").p()
break
default:s=null}return s},
mx(a){var s
switch(a.a){case 0:s=new A.b("color.neutralBorder","#d1d5db").p()
break
case 1:s=new A.b("color.primaryBorder","#b2ccff").p()
break
case 2:s=new A.b("color.successBorder","#abefc6").p()
break
case 3:s=new A.b("color.warningBorder","#fedf89").p()
break
case 4:s=new A.b("color.dangerBorder","#fecdca").p()
break
case 5:s=new A.b("color.infoBorder","#b2ddff").p()
break
default:s=null}return s},
ij(a){var s
switch(a.a){case 0:s=new A.b("color.neutralText","#374151").p()
break
case 1:s=new A.b("color.primaryText","#1849a9").p()
break
case 2:s=new A.b("color.successText","#067647").p()
break
case 3:s=new A.b("color.warningText","#b54708").p()
break
case 4:s=new A.b("color.dangerText","#b42318").p()
break
case 5:s=new A.b("color.infoText","#175cd3").p()
break
default:s=null}return s},
my(a){var s
switch(a.a){case 3:s=new A.b("color.warningOnSolid","#111827").p()
break
default:s=new A.b("color.onSolid","#ffffff").p()
break}return s},
jy(a){var s
switch(a.a){case 0:s=new A.b("color.neutralFocus","#9ca3af").p()
break
case 1:s=new A.b("color.primaryFocus","#155eef").p()
break
case 2:s=new A.b("color.successFocus","#079455").p()
break
case 3:s=new A.b("color.warningFocus","#dc6803").p()
break
case 4:s=new A.b("color.dangerFocus","#d92d20").p()
break
case 5:s=new A.b("color.infoFocus","#1570ef").p()
break
default:s=null}return s},
dM:function dM(a,b){this.a=a
this.b=b},
ek:function ek(a,b){this.a=a
this.b=b},
bO:function bO(a,b){this.a=a
this.b=b},
lV(a){var s
switch(a){case"light":s=B.D
break
case"dark":s=B.q
break
default:s=null
break}return s},
eA:function eA(a){var _=this
_.a=a
_.d=_.c=_.b=null},
cL:function cL(a,b,c){var _=this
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
eF:function eF(a){this.a=a},
eG:function eG(a,b,c){this.a=a
this.b=b
this.c=c},
eE:function eE(a,b,c){this.a=a
this.b=b
this.c=c},
by:function by(a,b){var _=this
_.y=a
_.e=_.d=null
_.f=!1
_.a=b
_.b=null
_.c=!1},
fc:function fc(){},
cX:function cX(a,b){var _=this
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
dt:function dt(a,b){var _=this
_.d=a
_.r=_.f=_.e=!1
_.a=b
_.b=null
_.c=!1},
f1:function f1(a){this.a=a},
f0:function f0(a){this.a=a},
eW:function eW(a){this.a=a},
eV:function eV(a){this.a=a},
f3:function f3(a){this.a=a},
f2:function f2(a){this.a=a},
f9:function f9(a){this.a=a},
f8:function f8(){},
f6:function f6(a){this.a=a},
f5:function f5(a){this.a=a},
f7:function f7(a){this.a=a},
f4:function f4(a){this.a=a},
eZ:function eZ(a){this.a=a},
eY:function eY(a){this.a=a},
f_:function f_(a){this.a=a},
eX:function eX(a){this.a=a},
eT:function eT(a){this.a=a},
eS:function eS(a){this.a=a},
eU:function eU(a){this.a=a},
eR:function eR(a){this.a=a},
ch:function ch(a,b,c){var _=this
_.y=a
_.z=b
_.e=_.d=null
_.f=!1
_.a=c
_.b=null
_.c=!1},
hY(a,b,c,d,e){var s=A.m_(new A.fF(c),t.m)
s=s==null?null:A.h7(s)
if(s!=null)a.addEventListener(b,s,!1)
return new A.cr(a,b,s,!1,e.h("cr<0>"))},
m_(a,b){var s=$.O
if(s===B.p)return a
return s.dj(a,b)},
hI:function hI(a,b){this.a=a
this.$ti=b},
fE:function fE(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
cr:function cr(a,b,c,d,e){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
fF:function fF(a){this.a=a},
mo(){A.m8("#app",A.aG(["Questions",new A.hu()],t.N,t.ex),$.jU())},
hu:function hu(){},
jB(a){return v.mangledGlobalNames[a]},
mu(a){throw A.a6(new A.de("Field '"+a+"' has been assigned during initialization."),new Error())},
h7(a){var s
if(typeof a=="function")throw A.l(A.cM("Attempting to rewrap a JS function.",null))
s=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.lb,a)
s[$.ik()]=a
return s},
lb(a,b,c){t.Z.a(a)
if(A.I(c)>=1)return a.$1(b)
return a.$0()},
e8(a,b,c){var s=A.Z(b),r=s.h("M<1,x>")
s=A.b9(new A.M(b,s.h("x(1)").a(A.ib()),r),r.h("Y.E"))
s.$flags=1
return new A.a1(a,c,s)},
ih(a){var s,r,q,p,o=a.a
if($.jh.C(0,o))return
s=a.gaj()
if(B.c.K(s).length===0)return
r=v.G
q=A.U(A.e(r.document).querySelector("head"))
if(q==null)return
p=A.e(A.e(r.document).createElement("style"))
p.setAttribute("data-flint-root-design",o)
p.textContent=s
A.e(q.appendChild(p))
$.jh.B(0,o)},
mq(a){var s,r,q
if($.ji.C(0,a.gc7()))return
s=v.G
r=A.U(A.e(s.document).querySelector("head"))
if(r==null)return
q=A.e(A.e(s.document).createElement("style"))
q.setAttribute("data-flint-stylesheet",a.gc7())
q.textContent=a.gaj()
A.e(r.appendChild(q))
$.ji.B(0,a.gc7())},
kA(a,b){return A.h4("h2",a,null,B.a,B.a,b)},
bC(a,b){return A.h4("p",a,null,B.a,B.a,b)},
N(a,b){return A.h4("span",a,null,B.a,B.a,b)},
h4(a,b,c,d,e,f){return new A.a1(a,A.ah(d,c,f,B.a,e),A.ar(b,B.f))},
jo(a){var s=null,r=A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,a,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"contain",s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,a,s,s,s,s),q=A.b8(B.a,t.N,t.X)
q.j(0,"src","/logo-icon.png")
q.j(0,"alt","Flint Dart logo")
q.j(0,"width",A.i(a,!1))
q.j(0,"height",A.i(a,!1))
q.j(0,"loading","lazy")
q.j(0,"decoding","async")
return new A.d6("img",A.ah(q,s,r,B.dt,B.a),B.ae)}},B={}
var w=[A,J,B]
var $={}
A.hM.prototype={}
J.d8.prototype={
F(a,b){return a===b},
gG(a){return A.dx(a)},
k(a){return"Instance of '"+A.dy(a)+"'"},
gI(a){return A.bk(A.i4(this))}}
J.da.prototype={
k(a){return String(a)},
gG(a){return a?519018:218159},
gI(a){return A.bk(t.y)},
$iF:1,
$iP:1}
J.bW.prototype={
F(a,b){return null==b},
k(a){return"null"},
gG(a){return 0},
$iF:1}
J.c_.prototype={$iL:1}
J.aQ.prototype={
gG(a){return 0},
k(a){return String(a)}}
J.dw.prototype={}
J.bb.prototype={}
J.aP.prototype={
k(a){var s=a[$.jD()]
if(s==null)s=a[$.ik()]
if(s==null)return this.cn(a)
return"JavaScript function for "+J.w(s)},
$iaO:1}
J.bZ.prototype={
gG(a){return 0},
k(a){return String(a)}}
J.c0.prototype={
gG(a){return 0},
k(a){return String(a)}}
J.B.prototype={
B(a,b){A.Z(a).c.a(b)
a.$flags&1&&A.e9(a,29)
a.push(b)},
H(a,b){var s
A.Z(a).h("d<1>").a(b)
a.$flags&1&&A.e9(a,"addAll",2)
if(Array.isArray(b)){this.cq(a,b)
return}for(s=J.bp(b);s.m();)a.push(s.gq())},
cq(a,b){var s,r
t.r.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.l(A.af(a))
for(r=0;r<s;++r)a.push(b[r])},
dl(a){a.$flags&1&&A.e9(a,"clear","clear")
a.length=0},
X(a,b,c){var s=A.Z(a)
return new A.M(a,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("M<1,2>"))},
E(a,b){var s,r=A.iE(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.j(r,s,A.z(a[s]))
return r.join(b)},
N(a,b){if(!(b>=0&&b<a.length))return A.D(a,b)
return a[b]},
gc3(a){if(a.length>0)return a[0]
throw A.l(A.ki())},
ai(a,b){var s,r
A.Z(a).h("P(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.l(A.af(a))}return!1},
ds(a,b){var s,r
A.Z(a).h("P(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.l(A.af(a))}return!0},
C(a,b){var s
for(s=0;s<a.length;++s)if(J.R(a[s],b))return!0
return!1},
gD(a){return a.length===0},
gc6(a){return a.length!==0},
k(a){return A.hL(a,"[","]")},
gt(a){return new J.aY(a,a.length,A.Z(a).h("aY<1>"))},
gG(a){return A.dx(a)},
gn(a){return a.length},
i(a,b){if(!(b>=0&&b<a.length))throw A.l(A.hl(a,b))
return a[b]},
j(a,b,c){A.Z(a).c.a(c)
a.$flags&2&&A.e9(a)
if(!(b>=0&&b<a.length))throw A.l(A.hl(a,b))
a[b]=c},
ce(a,b){return new A.bc(a,b.h("bc<0>"))},
$io:1,
$id:1,
$iy:1}
J.d9.prototype={
dQ(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.dy(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.eI.prototype={}
J.aY.prototype={
gq(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.cK(q)
throw A.l(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iQ:1}
J.bX.prototype={
dO(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.l(A.dP(""+a+".toInt()"))},
dP(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.l(A.bz(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.D(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.aX(A.dP("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.D(p,1)
s=p[1]
if(3>=r)return A.D(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.c.cj("0",o)},
k(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gG(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
ci(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
bN(a,b){var s
if(a>0)s=this.d8(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
d8(a,b){return b>31?0:a>>>b},
gI(a){return A.bk(t.o)},
$iE:1,
$ibo:1}
J.bV.prototype={
gI(a){return A.bk(t.S)},
$iF:1,
$ih:1}
J.db.prototype={
gI(a){return A.bk(t.i)},
$iF:1}
J.b5.prototype={
bS(a,b){return new A.e2(b,a,0)},
L(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
a_(a,b,c){return a.substring(b,A.ks(b,c,a.length))},
bm(a,b){return this.a_(a,b,null)},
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
cj(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.l(B.aE)
for(s=a,r="";;){if((b&1)===1)r=s+r
b=b>>>1
if(b===0)break
s+=s}return r},
k(a){return a},
gG(a){var s,r,q
for(s=a.length,r=0,q=0;q<s;++q){r=r+a.charCodeAt(q)&536870911
r=r+((r&524287)<<10)&536870911
r^=r>>6}r=r+((r&67108863)<<3)&536870911
r^=r>>11
return r+((r&16383)<<15)&536870911},
gI(a){return A.bk(t.N)},
gn(a){return a.length},
$iF:1,
$ifb:1,
$ic:1}
A.bE.prototype={
gt(a){var s=this.a
return new A.bP(s.gt(s),A.q(this).h("bP<1,2>"))},
gn(a){var s=this.a
return s.gn(s)},
gD(a){var s=this.a
return s.gD(s)},
C(a,b){return this.a.C(0,b)},
k(a){return this.a.k(0)}}
A.bP.prototype={
m(){return this.a.m()},
gq(){return this.$ti.y[1].a(this.a.gq())},
$iQ:1}
A.b_.prototype={}
A.cq.prototype={$io:1}
A.b0.prototype={
b1(a,b,c){return new A.b0(this.a,this.$ti.h("@<1,2>").v(b).v(c).h("b0<1,2,3,4>"))},
A(a){return this.a.A(a)},
i(a,b){return this.$ti.h("4?").a(this.a.i(0,b))},
j(a,b,c){var s=this.$ti
s.y[2].a(b)
s.y[3].a(c)
this.a.j(0,s.c.a(b),s.y[1].a(c))},
V(a,b){return this.$ti.h("4?").a(this.a.V(0,b))},
P(a,b){this.a.P(0,new A.ei(this,this.$ti.h("~(3,4)").a(b)))},
gM(){var s=this.$ti
return A.k3(this.a.gM(),s.c,s.y[2])},
gn(a){var s=this.a
return s.gn(s)},
gD(a){var s=this.a
return s.gD(s)},
gJ(){return this.a.gJ().X(0,new A.eh(this),this.$ti.h("v<3,4>"))}}
A.ei.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.h("~(1,2)")}}
A.eh.prototype={
$1(a){var s=this.a.$ti
s.h("v<1,2>").a(a)
return new A.v(s.y[2].a(a.a),s.y[3].a(a.b),s.h("v<3,4>"))},
$S(){return this.a.$ti.h("v<3,4>(v<1,2>)")}}
A.de.prototype={
k(a){return"LateInitializationError: "+this.a}}
A.bQ.prototype={
gn(a){return this.a.length},
i(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.D(s,b)
return s.charCodeAt(b)}}
A.fg.prototype={}
A.o.prototype={}
A.Y.prototype={
gt(a){var s=this
return new A.az(s,s.gn(s),A.q(s).h("az<Y.E>"))},
gD(a){return this.gn(this)===0},
C(a,b){var s,r=this,q=r.gn(r)
for(s=0;s<q;++s){if(J.R(r.N(0,s),b))return!0
if(q!==r.gn(r))throw A.l(A.af(r))}return!1},
E(a,b){var s,r,q,p=this,o=p.gn(p)
if(b.length!==0){if(o===0)return""
s=A.z(p.N(0,0))
if(o!==p.gn(p))throw A.l(A.af(p))
for(r=s,q=1;q<o;++q){r=r+b+A.z(p.N(0,q))
if(o!==p.gn(p))throw A.l(A.af(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.z(p.N(0,q))
if(o!==p.gn(p))throw A.l(A.af(p))}return r.charCodeAt(0)==0?r:r}},
bh(a,b){return this.bn(0,A.q(this).h("P(Y.E)").a(b))},
X(a,b,c){var s=A.q(this)
return new A.M(this,s.v(c).h("1(Y.E)").a(b),s.h("@<Y.E>").v(c).h("M<1,2>"))},
cd(a,b){var s=A.q(this).h("Y.E")
if(b)s=A.b9(this,s)
else{s=A.b9(this,s)
s.$flags=1
s=s}return s}}
A.cj.prototype={
gcI(){var s=J.bq(this.a),r=this.c
if(r==null||r>s)return s
return r},
gda(){var s=J.bq(this.a),r=this.b
if(r>s)return s
return r},
gn(a){var s,r=J.bq(this.a),q=this.b
if(q>=r)return 0
s=this.c
if(s==null||s>=r)return r-q
return s-q},
N(a,b){var s=this,r=s.gda()+b
if(b<0||r>=s.gcI())throw A.l(A.hK(b,s.gn(0),s,"index"))
return J.io(s.a,r)}}
A.az.prototype={
gq(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s,r=this,q=r.a,p=J.e6(q),o=p.gn(q)
if(r.b!==o)throw A.l(A.af(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.N(q,s);++r.c
return!0},
$iQ:1}
A.a4.prototype={
gt(a){return new A.c6(J.bp(this.a),this.b,A.q(this).h("c6<1,2>"))},
gn(a){return J.bq(this.a)},
gD(a){return J.jX(this.a)}}
A.b2.prototype={$io:1}
A.c6.prototype={
m(){var s=this,r=s.b
if(r.m()){s.a=s.c.$1(r.gq())
return!0}s.a=null
return!1},
gq(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iQ:1}
A.M.prototype={
gn(a){return J.bq(this.a)},
N(a,b){return this.b.$1(J.io(this.a,b))}}
A.ad.prototype={
gt(a){return new A.cm(J.bp(this.a),this.b,this.$ti.h("cm<1>"))},
X(a,b,c){var s=this.$ti
return new A.a4(this,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("a4<1,2>"))}}
A.cm.prototype={
m(){var s,r
for(s=this.a,r=this.b;s.m();)if(r.$1(s.gq()))return!0
return!1},
gq(){return this.a.gq()},
$iQ:1}
A.bc.prototype={
gt(a){return new A.cn(J.bp(this.a),this.$ti.h("cn<1>"))}}
A.cn.prototype={
m(){var s,r
for(s=this.a,r=this.$ti.c;s.m();)if(r.b(s.gq()))return!0
return!1},
gq(){return this.$ti.c.a(this.a.gq())},
$iQ:1}
A.ag.prototype={}
A.ck.prototype={}
A.bD.prototype={}
A.j.prototype={$r:"+(1,2)",$s:1}
A.C.prototype={$r:"+(1,2,3)",$s:2}
A.bR.prototype={
b1(a,b,c){var s=A.q(this)
return A.iG(this,s.c,s.y[1],b,c)},
gD(a){return this.gn(this)===0},
k(a){return A.hQ(this)},
j(a,b,c){var s=A.q(this)
s.c.a(b)
s.y[1].a(c)
A.iu()},
V(a,b){A.iu()},
gJ(){return new A.bH(this.dr(),A.q(this).h("bH<v<1,2>>"))},
dr(){var s=this
return function(){var r=0,q=1,p=[],o,n,m,l,k
return function $async$gJ(a,b,c){if(b===1){p.push(c)
r=q}for(;;)switch(r){case 0:o=s.gM(),o=o.gt(o),n=A.q(s),m=n.y[1],n=n.h("v<1,2>")
case 2:if(!o.m()){r=3
break}l=o.gq()
k=s.i(0,l)
r=4
return a.b=new A.v(l,k==null?m.a(k):k,n),1
case 4:r=2
break
case 3:return 0
case 1:return a.c=p.at(-1),3}}}},
be(a,b,c,d){var s=A.a3(c,d)
this.P(0,new A.el(this,A.q(this).v(c).v(d).h("v<1,2>(3,4)").a(b),s))
return s},
$iS:1}
A.el.prototype={
$2(a,b){var s=A.q(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.j(0,r.a,r.b)},
$S(){return A.q(this.a).h("~(1,2)")}}
A.u.prototype={
gn(a){return this.b.length},
gby(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
A(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
i(a,b){if(!this.A(b))return null
return this.b[this.a[b]]},
P(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gby()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gM(){return new A.ct(this.gby(),this.$ti.h("ct<1>"))}}
A.ct.prototype={
gn(a){return this.a.length},
gD(a){return 0===this.a.length},
gt(a){var s=this.a
return new A.bf(s,s.length,this.$ti.h("bf<1>"))}}
A.bf.prototype={
gq(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iQ:1}
A.bS.prototype={}
A.bt.prototype={
gn(a){return this.b},
gD(a){return this.b===0},
gt(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.bf(s,s.length,r.$ti.h("bf<1>"))},
C(a,b){if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.cf.prototype={}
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
A.cb.prototype={
k(a){return"Null check operator used on a null value"}}
A.dc.prototype={
k(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.dO.prototype={
k(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.fa.prototype={
k(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.bT.prototype={}
A.cB.prototype={
k(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iaS:1}
A.aM.prototype={
k(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.jC(r==null?"unknown":r)+"'"},
$iaO:1,
gdT(){return this},
$C:"$1",
$R:1,
$D:null}
A.cQ.prototype={$C:"$0",$R:0}
A.cR.prototype={$C:"$2",$R:2}
A.dJ.prototype={}
A.dD.prototype={
k(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.jC(s)+"'"}}
A.br.prototype={
F(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.br))return!1
return this.$_target===b.$_target&&this.a===b.a},
gG(a){return(A.jt(this.a)^A.dx(this.$_target))>>>0},
k(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.dy(this.a)+"'")}}
A.dB.prototype={
k(a){return"RuntimeError: "+this.a}}
A.aF.prototype={
gn(a){return this.a},
gD(a){return this.a===0},
gM(){return new A.b6(this,A.q(this).h("b6<1>"))},
gJ(){return new A.H(this,A.q(this).h("H<1,2>"))},
A(a){var s=this.b
if(s==null)return!1
return s[a]!=null},
H(a,b){A.q(this).h("S<1,2>").a(b).P(0,new A.eJ(this))},
i(a,b){var s,r,q,p,o=null
if(typeof b=="string"){s=this.b
if(s==null)return o
r=s[b]
q=r==null?o:r.b
return q}else if(typeof b=="number"&&(b&0x3fffffff)===b){p=this.c
if(p==null)return o
r=p[b]
q=r==null?o:r.b
return q}else return this.dH(b)},
dH(a){var s,r,q=this.d
if(q==null)return null
s=this.cO(q,a)
r=this.c5(s,a)
if(r<0)return null
return s[r].b},
j(a,b,c){var s,r,q=this,p=A.q(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.bo(s==null?q.b=q.aS():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.bo(r==null?q.c=q.aS():r,b,c)}else q.dI(b,c)},
dI(a,b){var s,r,q,p,o=this,n=A.q(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.aS()
r=o.c4(a)
q=s[r]
if(q==null)s[r]=[o.aF(a,b)]
else{p=o.c5(q,a)
if(p>=0)q[p].b=b
else q.push(o.aF(a,b))}},
V(a,b){var s=this.d1(this.b,b)
return s},
P(a,b){var s,r,q=this
A.q(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.l(A.af(q))
s=s.c}},
bo(a,b,c){var s,r=A.q(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.aF(b,c)
else s.b=c},
d1(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.dh(s)
delete a[b]
return s.b},
bp(){this.r=this.r+1&1073741823},
aF(a,b){var s=this,r=A.q(s),q=new A.eN(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.bp()
return q},
dh(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.bp()},
c4(a){return J.aw(a)&1073741823},
cO(a,b){return a[this.c4(b)]},
c5(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.R(a[r].a,b))return r
return-1},
k(a){return A.hQ(this)},
aS(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$iiB:1}
A.eJ.prototype={
$2(a,b){var s=this.a,r=A.q(s)
s.j(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.q(this.a).h("~(1,2)")}}
A.eN.prototype={}
A.b6.prototype={
gn(a){return this.a.a},
gD(a){return this.a.a===0},
gt(a){var s=this.a
return new A.c5(s,s.r,s.e,this.$ti.h("c5<1>"))},
C(a,b){return this.a.A(b)}}
A.c5.prototype={
gq(){return this.d},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.l(A.af(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iQ:1}
A.eO.prototype={
gn(a){return this.a.a},
gD(a){return this.a.a===0},
gt(a){var s=this.a
return new A.b7(s,s.r,s.e,this.$ti.h("b7<1>"))}}
A.b7.prototype={
gq(){return this.d},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.l(A.af(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iQ:1}
A.H.prototype={
gn(a){return this.a.a},
gD(a){return this.a.a===0},
gt(a){var s=this.a
return new A.c4(s,s.r,s.e,this.$ti.h("c4<1,2>"))}}
A.c4.prototype={
gq(){var s=this.d
s.toString
return s},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.l(A.af(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.v(s.a,s.b,r.$ti.h("v<1,2>"))
r.c=s.c
return!0}},
$iQ:1}
A.ho.prototype={
$1(a){return this.a(a)},
$S:12}
A.hp.prototype={
$2(a,b){return this.a(a,b)},
$S:17}
A.hq.prototype={
$1(a){return this.a(A.t(a))},
$S:26}
A.aK.prototype={
k(a){return this.bQ(!1)},
bQ(a){var s,r,q,p,o,n=this.cL(),m=this.aP(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.D(m,q)
o=m[q]
l=a?l+A.iJ(o):l+A.z(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
cL(){var s,r=this.$s
while($.fV.length<=r)B.b.B($.fV,null)
s=$.fV[r]
if(s==null){s=this.cD()
B.b.j($.fV,r,s)}return s},
cD(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.n(new Array(l),t.f)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.b.j(k,q,r[s])}}k=A.iF(k,!1,t.K)
k.$flags=3
return k}}
A.bF.prototype={
aP(){return[this.a,this.b]},
F(a,b){if(b==null)return!1
return b instanceof A.bF&&this.$s===b.$s&&J.R(this.a,b.a)&&J.R(this.b,b.b)},
gG(a){return A.iH(this.$s,this.a,this.b,B.K)}}
A.bG.prototype={
aP(){return[this.a,this.b,this.c]},
F(a,b){var s=this
if(b==null)return!1
return b instanceof A.bG&&s.$s===b.$s&&J.R(s.a,b.a)&&J.R(s.b,b.b)&&J.R(s.c,b.c)},
gG(a){var s=this
return A.iH(s.$s,s.a,s.b,s.c)}}
A.bY.prototype={
k(a){return"RegExp/"+this.a+"/"+this.b.flags},
gbC(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.iz(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
dE(a){var s=this.b.exec(a)
if(s==null)return null
return new A.cv(s)},
bS(a,b){return new A.dS(this,b,0)},
cK(a,b){var s,r=this.gbC()
if(r==null)r=A.ai(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.cv(s)},
$ifb:1,
$ikt:1}
A.cv.prototype={
gbk(){return this.b.index},
gb8(){var s=this.b
return s.index+s[0].length},
$ibv:1,
$ice:1}
A.dS.prototype={
gt(a){return new A.dT(this.a,this.b,this.c)}}
A.dT.prototype={
gq(){var s=this.d
return s==null?t.cz.a(s):s},
m(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.cK(l,s)
if(p!=null){m.d=p
o=p.gb8()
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
$iQ:1}
A.dF.prototype={
gb8(){return this.a+this.c.length},
$ibv:1,
gbk(){return this.a}}
A.e2.prototype={
gt(a){return new A.e3(this.a,this.b,this.c)}}
A.e3.prototype={
m(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.dF(s,o)
q.c=r===q.c?r+1:r
return!0},
gq(){var s=this.d
s.toString
return s},
$iQ:1}
A.bw.prototype={
gI(a){return B.fS},
$iF:1}
A.c9.prototype={}
A.dj.prototype={
gI(a){return B.fT},
$iF:1}
A.bx.prototype={
gn(a){return a.length},
$iam:1}
A.c7.prototype={
i(a,b){A.bi(b,a,a.length)
return a[b]},
$io:1,
$id:1,
$iy:1}
A.c8.prototype={$io:1,$id:1,$iy:1}
A.dk.prototype={
gI(a){return B.fU},
$iF:1}
A.dl.prototype={
gI(a){return B.fV},
$iF:1}
A.dm.prototype={
gI(a){return B.fW},
i(a,b){A.bi(b,a,a.length)
return a[b]},
$iF:1}
A.dn.prototype={
gI(a){return B.fX},
i(a,b){A.bi(b,a,a.length)
return a[b]},
$iF:1}
A.dp.prototype={
gI(a){return B.fY},
i(a,b){A.bi(b,a,a.length)
return a[b]},
$iF:1}
A.dq.prototype={
gI(a){return B.h_},
i(a,b){A.bi(b,a,a.length)
return a[b]},
$iF:1}
A.dr.prototype={
gI(a){return B.h0},
i(a,b){A.bi(b,a,a.length)
return a[b]},
$iF:1}
A.ca.prototype={
gI(a){return B.h1},
gn(a){return a.length},
i(a,b){A.bi(b,a,a.length)
return a[b]},
$iF:1}
A.ds.prototype={
gI(a){return B.h2},
gn(a){return a.length},
i(a,b){A.bi(b,a,a.length)
return a[b]},
$iF:1}
A.cw.prototype={}
A.cx.prototype={}
A.cy.prototype={}
A.cz.prototype={}
A.aA.prototype={
h(a){return A.cG(v.typeUniverse,this,a)},
v(a){return A.j2(v.typeUniverse,this,a)}}
A.dY.prototype={}
A.fY.prototype={
k(a){return A.ap(this.a,null)}}
A.dX.prototype={
k(a){return this.a}}
A.cC.prototype={$iaI:1}
A.fA.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:13}
A.fz.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:16}
A.fB.prototype={
$0(){this.a.$0()},
$S:14}
A.fC.prototype={
$0(){this.a.$0()},
$S:14}
A.fW.prototype={
co(a,b){if(self.setTimeout!=null)self.setTimeout(A.hg(new A.fX(this,b),0),a)
else throw A.l(A.dP("`setTimeout()` not found."))}}
A.fX.prototype={
$0(){this.b.$0()},
$S:0}
A.dU.prototype={
b2(a){var s,r=this,q=r.$ti
q.h("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.bt(a)
else{s=r.a
if(q.h("ax<1>").b(a))s.bw(a)
else s.bx(a)}},
b4(a,b){var s
if(b==null)b=A.eb(a)
s=this.a
if(this.b)s.aK(new A.as(a,b))
else s.aH(new A.as(a,b))}}
A.h1.prototype={
$1(a){return this.a.$2(0,a)},
$S:2}
A.h2.prototype={
$2(a,b){this.a.$2(1,new A.bT(a,t.j.a(b)))},
$S:32}
A.he.prototype={
$2(a,b){this.a(A.I(a),b)},
$S:36}
A.aa.prototype={
gq(){var s=this.b
return s==null?this.$ti.c.a(s):s},
d3(a,b){var s,r,q
a=A.I(a)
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
continue}throw A.l(A.aT("sync*"))}return!1},
dV(a){var s,r,q=this
if(a instanceof A.bH){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.b.B(r,q.a)
q.a=s
return 2}else{q.d=J.bp(a)
return 2}},
$iQ:1}
A.bH.prototype={
gt(a){return new A.aa(this.a(),this.$ti.h("aa<1>"))}}
A.as.prototype={
k(a){return A.z(this.a)},
$iJ:1,
ga1(){return this.b}}
A.dW.prototype={
b4(a,b){var s=this.a
if((s.a&30)!==0)throw A.l(A.aT("Future already completed"))
s.aH(A.lq(a,b))},
b3(a){return this.b4(a,null)}}
A.co.prototype={
b2(a){var s,r=this.$ti
r.h("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.l(A.aT("Future already completed"))
s.bt(r.h("1/").a(a))}}
A.bd.prototype={
dK(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.ag(s,t.al.a(this.d),a.a,t.y,t.K)},
dG(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.Q.b(q))p=l.d4(l,q,m,a.b,o,n,t.j)
else p=l.ag(l,t.v.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.eK.b(A.aL(s))){if((r.c&1)!==0)throw A.l(A.cM("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.l(A.cM("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.T.prototype={
cc(a,b,c){var s,r,q,p=this.$ti
p.v(c).h("1/(2)").a(a)
s=$.O
if(s===B.p){if(b!=null&&!t.Q.b(b)&&!t.v.b(b))throw A.l(A.cN(b,"onError",u.c))}else{r=p.c
a=s.aX(s,c.h("@<0/>").v(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.lH(b,s)}q=new A.T(s,c.h("T<0>"))
r=b==null?1:3
this.aG(new A.bd(q,r,a,b,p.h("@<1>").v(c).h("bd<1,2>")))
return q},
bP(a,b,c){var s,r=this.$ti
r.v(c).h("1/(2)").a(a)
s=new A.T($.O,c.h("T<0>"))
this.aG(new A.bd(s,19,a,b,r.h("@<1>").v(c).h("bd<1,2>")))
return s},
d7(a){this.a=this.a&1|16
this.c=a},
ad(a){this.a=a.a&30|this.a&1
this.c=a.c},
aG(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t._.a(r.c)
if((s.a&24)===0){s.aG(a)
return}r.ad(s)}q=r.b
q.a6(q,new A.fH(r,a))}},
bF(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t._.a(m.c)
if((n.a&24)===0){n.bF(a)
return}m.ad(n)}l.a=m.af(a)
s=m.b
s.a6(s,new A.fL(l,m))}},
a5(){var s=t.F.a(this.c)
this.c=null
return this.af(s)},
af(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
bx(a){var s,r=this
r.$ti.c.a(a)
s=r.a5()
r.a=8
r.c=a
A.be(r,s)},
cB(a){var s=this.a5()
this.ad(a)
A.be(this,s)},
aK(a){var s=this.a5()
this.d7(a)
A.be(this,s)},
bt(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("ax<1>").b(a)){this.bw(a)
return}this.cz(a)},
cz(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.a6(s,new A.fJ(r,a))},
bw(a){A.hZ(this.$ti.h("ax<1>").a(a),this,!1)
return},
aH(a){var s
this.a^=2
s=this.b
s.a6(s,new A.fI(this,a))},
$iax:1}
A.fH.prototype={
$0(){A.be(this.a,this.b)},
$S:0}
A.fL.prototype={
$0(){A.be(this.b,this.a.a)},
$S:0}
A.fK.prototype={
$0(){A.hZ(this.a.a,this.b,!0)},
$S:0}
A.fJ.prototype={
$0(){this.a.bx(this.b)},
$S:0}
A.fI.prototype={
$0(){this.a.aK(this.b)},
$S:0}
A.fO.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.bM(p,t.fO.a(q.d),t.z)}catch(o){s=A.aL(o)
r=A.bl(o)
if(k.c&&t.n.a(k.b.a.c).a===s){q=k.a
q.c=t.n.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.eb(q)
n=k.a
n.c=new A.as(q,p)
q=n}q.b=!0
return}if(j instanceof A.T&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.n.a(j.c)
q.b=!0}return}if(j instanceof A.T){m=k.b.a
l=new A.T(m.b,m.$ti)
j.cc(new A.fP(l,m),new A.fQ(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.fP.prototype={
$1(a){this.a.cB(this.b)},
$S:13}
A.fQ.prototype={
$2(a,b){A.ai(a)
t.j.a(b)
this.a.aK(new A.as(a,b))},
$S:15}
A.fN.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.ag(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.aL(k)
r=A.bl(k)
q=s
p=r
if(p==null)p=A.eb(q)
o=this.a
o.c=new A.as(q,p)
o.b=!0}},
$S:0}
A.fM.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.n.a(l.a.a.c)
p=l.b
if(p.a.dK(s)&&p.a.e!=null){p.c=p.a.dG(s)
p.b=!1}}catch(o){r=A.aL(o)
q=A.bl(o)
p=t.n.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.eb(p)
m=l.b
m.c=new A.as(p,n)
p=m}p.b=!0}},
$S:0}
A.dV.prototype={}
A.dE.prototype={
gn(a){var s,r,q=this,p={},o=new A.T($.O,t.fJ)
p.a=0
s=q.$ti
r=s.h("~(1)?").a(new A.fl(p,q))
t.g5.a(new A.fm(p,o))
A.hY(q.a,q.b,r,!1,s.c)
return o}}
A.fl.prototype={
$1(a){this.b.$ti.c.a(a);++this.a.a},
$S(){return this.b.$ti.h("~(1)")}}
A.fm.prototype={
$0(){var s=this.b,r=s.$ti,q=r.h("1/").a(this.a.a),p=s.a5()
r.c.a(q)
s.a=8
s.c=q
A.be(s,p)},
$S:0}
A.e1.prototype={}
A.fw.prototype={
dN(a,b,c){var s,r,q,p,o=this
c.h("~(0)").a(a)
c.a(b)
try{q=o.ag(o,a,b,t.H,c)
return q}catch(p){s=A.aL(p)
r=A.bl(p)
o.aQ(o,s,r)}},
di(a,b){return new A.fx(this,this.bI(this,b.h("0()").a(a),b),b)},
dj(a,b){return new A.fy(this,this.aX(this,b.h("~(0)").a(a),t.H,b),b)},
aQ(a,b,c){var s,r,q,p,o,n,m,l
t.j.a(c)
s=null
if(s==null){A.lI(b,c)
return}r=s.gbj()
q=r.gdU()
p=$.O
try{$.O=q
s.dF(r,r.gaU(),a,b,c)
$.O=p}catch(m){o=A.aL(m)
n=A.bl(m)
$.O=p
l=b===o?c:n
q.aQ(r,o,l)}},
bM(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.O
if(r===a)return b.$0()
s=r
$.O=a
try{r=b.$0()
return r}finally{$.O=s}q=null.gbj()
return null.dX(q,q.gaU(),a,b)},
ag(a,b,c,d,e){var s,r,q
d.h("@<0>").v(e).h("1(2)").a(b)
e.a(c)
r=$.O
if(r===a)return b.$1(c)
s=r
$.O=a
try{r=b.$1(c)
return r}finally{$.O=s}q=null.gbj()
return null.dF(q,q.gaU(),a,b,c)},
d4(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").v(f).v(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.O
if(r===a)return b.$2(c,d)
s=r
$.O=a
try{r=b.$2(c,d)
return r}finally{$.O=s}q=null.gbj()
return null.dY(q,q.gaU(),a,b,c,d)},
bI(a,b,c){c.h("0()").a(b)
return b},
aX(a,b,c,d){c.h("@<0>").v(d).h("1(2)").a(b)
return b},
bH(a,b,c,d,e){c.h("@<0>").v(d).v(e).h("1(2,3)").a(b)
return b},
cJ(a,b,c){return null},
a6(a,b){A.i7(a,t.M.a(b))
return}}
A.fx.prototype={
$0(){var s=this.a
return s.bM(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.fy.prototype={
$1(a){var s=this.c
return this.a.dN(this.b,s.a(a),s)},
$S(){return this.c.h("~(0)")}}
A.h8.prototype={
$0(){A.kc(this.a,this.b)},
$S:0}
A.bg.prototype={
gt(a){var s=this,r=new A.cu(s,s.r,s.$ti.h("cu<1>"))
r.c=s.e
return r},
gn(a){return this.a},
gD(a){return this.a===0},
C(a,b){var s,r
if(typeof b=="string"&&b!=="__proto__"){s=this.b
if(s==null)return!1
return t.e.a(s[b])!=null}else{r=this.cE(b)
return r}},
cE(a){var s=this.d
if(s==null)return!1
return this.aO(s[J.aw(a)&1073741823],a)>=0},
B(a,b){var s,r,q=this
q.$ti.c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.bq(s==null?q.b=A.i_():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.bq(r==null?q.c=A.i_():r,b)}else return q.cp(b)},
cp(a){var s,r,q,p=this
p.$ti.c.a(a)
s=p.d
if(s==null)s=p.d=A.i_()
r=J.aw(a)&1073741823
q=s[r]
if(q==null)s[r]=[p.aT(a)]
else{if(p.aO(q,a)>=0)return!1
q.push(p.aT(a))}return!0},
V(a,b){var s=this.d0(b)
return s},
d0(a){var s,r,q,p,o=this.d
if(o==null)return!1
s=J.aw(a)&1073741823
r=o[s]
q=this.aO(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete o[s]
this.cA(p)
return!0},
bq(a,b){this.$ti.c.a(b)
if(t.e.a(a[b])!=null)return!1
a[b]=this.aT(b)
return!0},
bB(){this.r=this.r+1&1073741823},
aT(a){var s,r=this,q=new A.e0(r.$ti.c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.bB()
return q},
cA(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.bB()},
aO(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.R(a[r].a,b))return r
return-1},
$iiC:1}
A.e0.prototype={}
A.cu.prototype={
gq(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.l(A.af(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iQ:1}
A.A.prototype={
gt(a){return new A.az(a,this.gn(a),A.bm(a).h("az<A.E>"))},
N(a,b){return this.i(a,b)},
gD(a){return this.gn(a)===0},
gc6(a){return this.gn(a)!==0},
ai(a,b){var s,r
A.bm(a).h("P(A.E)").a(b)
s=this.gn(a)
for(r=0;r<s;++r){if(b.$1(this.i(a,r)))return!0
if(s!==this.gn(a))throw A.l(A.af(a))}return!1},
ce(a,b){return new A.bc(a,b.h("bc<0>"))},
X(a,b,c){var s=A.bm(a)
return new A.M(a,s.v(c).h("1(A.E)").a(b),s.h("@<A.E>").v(c).h("M<1,2>"))},
k(a){return A.hL(a,"[","]")},
$io:1,
$id:1,
$iy:1}
A.G.prototype={
b1(a,b,c){var s=A.q(this)
return A.iG(this,s.h("G.K"),s.h("G.V"),b,c)},
P(a,b){var s,r,q,p=A.q(this)
p.h("~(G.K,G.V)").a(b)
for(s=this.gM(),s=s.gt(s),p=p.h("G.V");s.m();){r=s.gq()
q=this.i(0,r)
b.$2(r,q==null?p.a(q):q)}},
gJ(){return this.gM().X(0,new A.eP(this),A.q(this).h("v<G.K,G.V>"))},
be(a,b,c,d){var s,r,q,p,o,n=A.q(this)
n.v(c).v(d).h("v<1,2>(G.K,G.V)").a(b)
s=A.a3(c,d)
for(r=this.gM(),r=r.gt(r),n=n.h("G.V");r.m();){q=r.gq()
p=this.i(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.j(0,o.a,o.b)}return s},
A(a){return this.gM().C(0,a)},
gn(a){var s=this.gM()
return s.gn(s)},
gD(a){var s=this.gM()
return s.gD(s)},
k(a){return A.hQ(this)},
$iS:1}
A.eP.prototype={
$1(a){var s=this.a,r=A.q(s)
r.h("G.K").a(a)
s=s.i(0,a)
if(s==null)s=r.h("G.V").a(s)
return new A.v(a,s,r.h("v<G.K,G.V>"))},
$S(){return A.q(this.a).h("v<G.K,G.V>(G.K)")}}
A.eQ.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.z(a)
r.a=(r.a+=s)+": "
s=A.z(b)
r.a+=s},
$S:10}
A.aR.prototype={
gD(a){return this.gn(this)===0},
X(a,b,c){var s=A.q(this)
return new A.b2(this,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("b2<1,2>"))},
k(a){return A.hL(this,"{","}")},
$io:1,
$id:1,
$icg:1}
A.cA.prototype={}
A.dZ.prototype={
i(a,b){var s,r=this.b
if(r==null)return this.c.i(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.cW(b):s}},
gn(a){return this.b==null?this.c.a:this.a3().length},
gD(a){return this.gn(0)===0},
gM(){if(this.b==null){var s=this.c
return new A.b6(s,A.q(s).h("b6<1>"))}return new A.e_(this)},
j(a,b,c){var s,r,q=this
A.t(b)
if(q.b==null)q.c.j(0,b,c)
else if(q.A(b)){s=q.b
s[b]=c
r=q.a
if(r==null?s!=null:r!==s)r[b]=null}else q.bR().j(0,b,c)},
A(a){if(this.b==null)return this.c.A(a)
return Object.prototype.hasOwnProperty.call(this.a,a)},
V(a,b){if(this.b!=null&&!this.A(b))return null
return this.bR().V(0,b)},
P(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.P(0,b)
s=o.a3()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.h3(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.l(A.af(o))}},
a3(){var s=t.bM.a(this.c)
if(s==null)s=this.c=A.n(Object.keys(this.a),t.s)
return s},
bR(){var s,r,q,p,o,n=this
if(n.b==null)return n.c
s=A.a3(t.N,t.z)
r=n.a3()
for(q=0;p=r.length,q<p;++q){o=r[q]
s.j(0,o,n.i(0,o))}if(p===0)B.b.B(r,"")
else B.b.dl(r)
n.a=n.b=null
return n.c=s},
cW(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.h3(this.a[a])
return this.b[a]=s}}
A.e_.prototype={
gn(a){return this.a.gn(0)},
N(a,b){var s=this.a
if(s.b==null)s=s.gM().N(0,b)
else{s=s.a3()
if(!(b>=0&&b<s.length))return A.D(s,b)
s=s[b]}return s},
gt(a){var s=this.a
if(s.b==null){s=s.gM()
s=s.gt(s)}else{s=s.a3()
s=new J.aY(s,s.length,A.Z(s).h("aY<1>"))}return s},
C(a,b){return this.a.A(b)}}
A.cS.prototype={}
A.cU.prototype={}
A.c1.prototype={
k(a){var s=A.cV(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.dd.prototype={
k(a){return"Cyclic error in JSON stringify"}}
A.eK.prototype={
b6(a,b){var s=A.lF(a,this.gdm().a)
return s},
dn(a,b){var s=A.kL(a,this.gdq().b,null)
return s},
gdq(){return B.cP},
gdm(){return B.cO}}
A.eM.prototype={}
A.eL.prototype={}
A.fT.prototype={
cg(a){var s,r,q,p,o,n,m=a.length
for(s=this.c,r=0,q=0;q<m;++q){p=a.charCodeAt(q)
if(p>92){if(p>=55296){o=p&64512
if(o===55296){n=q+1
n=!(n<m&&(a.charCodeAt(n)&64512)===56320)}else n=!1
if(!n)if(o===56320){o=q-1
o=!(o>=0&&(a.charCodeAt(o)&64512)===55296)}else o=!1
else o=!0
if(o){if(q>r)s.a+=B.c.a_(a,r,q)
r=q+1
o=A.a9(92)
s.a+=o
o=A.a9(117)
s.a+=o
o=A.a9(100)
s.a+=o
o=p>>>8&15
o=A.a9(o<10?48+o:87+o)
s.a+=o
o=p>>>4&15
o=A.a9(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.a9(o<10?48+o:87+o)
s.a+=o}}continue}if(p<32){if(q>r)s.a+=B.c.a_(a,r,q)
r=q+1
o=A.a9(92)
s.a+=o
switch(p){case 8:o=A.a9(98)
s.a+=o
break
case 9:o=A.a9(116)
s.a+=o
break
case 10:o=A.a9(110)
s.a+=o
break
case 12:o=A.a9(102)
s.a+=o
break
case 13:o=A.a9(114)
s.a+=o
break
default:o=A.a9(117)
s.a+=o
o=A.a9(48)
s.a=(s.a+=o)+o
o=p>>>4&15
o=A.a9(o<10?48+o:87+o)
s.a+=o
o=p&15
o=A.a9(o<10?48+o:87+o)
s.a+=o
break}}else if(p===34||p===92){if(q>r)s.a+=B.c.a_(a,r,q)
r=q+1
o=A.a9(92)
s.a+=o
o=A.a9(p)
s.a+=o}}if(r===0)s.a+=a
else if(r<m)s.a+=B.c.a_(a,r,m)},
aI(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.l(new A.dd(a,null))}B.b.B(s,a)},
aE(a){var s,r,q,p,o=this
if(o.cf(a))return
o.aI(a)
try{s=o.b.$1(a)
if(!o.cf(s)){q=A.iA(a,null,o.gbE())
throw A.l(q)}q=o.a
if(0>=q.length)return A.D(q,-1)
q.pop()}catch(p){r=A.aL(p)
q=A.iA(a,r,o.gbE())
throw A.l(q)}},
cf(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.ad.k(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.cg(a)
s.a+='"'
return!0}else if(t.b.b(a)){q.aI(a)
q.dR(a)
s=q.a
if(0>=s.length)return A.D(s,-1)
s.pop()
return!0}else if(t.I.b(a)){q.aI(a)
r=q.dS(a)
s=q.a
if(0>=s.length)return A.D(s,-1)
s.pop()
return r}else return!1},
dR(a){var s,r,q=this.c
q.a+="["
s=J.e6(a)
if(s.gc6(a)){this.aE(s.i(a,0))
for(r=1;r<s.gn(a);++r){q.a+=","
this.aE(s.i(a,r))}}q.a+="]"},
dS(a){var s,r,q,p,o,n,m=this,l={}
if(a.gD(a)){m.c.a+="{}"
return!0}s=a.gn(a)*2
r=A.iE(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.P(0,new A.fU(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.cg(A.t(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.D(r,n)
m.aE(r[n])}p.a+="}"
return!0}}
A.fU.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.b.j(s,r.a++,a)
B.b.j(s,r.a++,b)},
$S:10}
A.fS.prototype={
gbE(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.fD.prototype={
k(a){return this.R()}}
A.J.prototype={
ga1(){return A.kq(this)}}
A.cO.prototype={
k(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.cV(s)
return"Assertion failed"}}
A.aI.prototype={}
A.aE.prototype={
gaN(){return"Invalid argument"+(!this.a?"(s)":"")},
gaM(){return""},
k(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.z(p),n=s.gaN()+q+o
if(!s.a)return n
return n+s.gaM()+": "+A.cV(s.gbd())},
gbd(){return this.b}}
A.cd.prototype={
gbd(){return A.j5(this.b)},
gaN(){return"RangeError"},
gaM(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.z(q):""
else if(q==null)s=": Not greater than or equal to "+A.z(r)
else if(q>r)s=": Not in inclusive range "+A.z(r)+".."+A.z(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.z(r)
return s}}
A.d7.prototype={
gbd(){return A.I(this.b)},
gaN(){return"RangeError"},
gaM(){if(A.I(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gn(a){return this.f}}
A.cl.prototype={
k(a){return"Unsupported operation: "+this.a}}
A.dN.prototype={
k(a){return"UnimplementedError: "+this.a}}
A.ba.prototype={
k(a){return"Bad state: "+this.a}}
A.cT.prototype={
k(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cV(s)+"."}}
A.du.prototype={
k(a){return"Out of Memory"},
ga1(){return null},
$iJ:1}
A.ci.prototype={
k(a){return"Stack Overflow"},
ga1(){return null},
$iJ:1}
A.fG.prototype={
k(a){return"Exception: "+this.a}}
A.eC.prototype={
k(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.b
if(typeof q=="string"){if(q.length>78)q=B.c.a_(q,0,75)+"..."
return r+"\n"+q}else return r}}
A.d.prototype={
X(a,b,c){var s=A.q(this)
return A.di(this,s.v(c).h("1(d.E)").a(b),s.h("d.E"),c)},
bh(a,b){var s=A.q(this)
return new A.ad(this,s.h("P(d.E)").a(b),s.h("ad<d.E>"))},
C(a,b){var s
for(s=this.gt(this);s.m();)if(J.R(s.gq(),b))return!0
return!1},
E(a,b){var s,r,q=this.gt(this)
if(!q.m())return""
s=J.w(q.gq())
if(!q.m())return s
if(b.length===0){r=s
do r+=J.w(q.gq())
while(q.m())}else{r=s
do r=r+b+J.w(q.gq())
while(q.m())}return r.charCodeAt(0)==0?r:r},
cd(a,b){var s=A.q(this).h("d.E")
if(b)s=A.b9(this,s)
else{s=A.b9(this,s)
s.$flags=1
s=s}return s},
gn(a){var s,r=this.gt(this)
for(s=0;r.m();)++s
return s},
gD(a){return!this.gt(this).m()},
N(a,b){var s,r
A.hR(b,"index")
s=this.gt(this)
for(r=b;s.m();){if(r===0)return s.gq();--r}throw A.l(A.hK(b,b-r,this,"index"))},
k(a){return A.kj(this,"(",")")}}
A.v.prototype={
k(a){return"MapEntry("+A.z(this.a)+": "+A.z(this.b)+")"}}
A.a8.prototype={
gG(a){return A.p.prototype.gG.call(this,0)},
k(a){return"null"}}
A.p.prototype={$ip:1,
F(a,b){return this===b},
gG(a){return A.dx(this)},
k(a){return"Instance of '"+A.dy(this)+"'"},
gI(a){return A.bL(this)},
toString(){return this.k(this)}}
A.e4.prototype={
k(a){return""},
$iaS:1}
A.bB.prototype={
gn(a){return this.a.length},
k(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$ikx:1}
A.cW.prototype={
k(a){return"Expando:null"}}
A.ec.prototype={
gbg(){var s=A.av(A.e(A.e(v.G.window).localStorage).getItem("auth.token"))
if(s==null||s.length===0)return null
return s},
gca(){var s=B.F.bf("auth.user").i(0,"role")
return s==null?null:J.w(s)}}
A.ep.prototype={
d6(){if(this.f)return
this.f=!0
A.hz(new A.ez(this))},
cU(){var s,r,q,p,o,n,m,l,k,j=this,i=j.b
if(i==null)return
s=j.a
r=A.iS(s)
q=j.d
p=A.a3(t.N,t.k)
o=j.c
n=A.I(A.e(s.childNodes).length)>0?A.U(A.e(s.childNodes).item(0)):null
if(o!=null&&n!=null&&j.r){j.aW(n,i,p,o,s,"0",q)
while(A.I(A.e(s.childNodes).length)>1){m=A.U(A.e(s.childNodes).item(A.I(A.e(s.childNodes).length)-1))
if(m!=null)A.e(s.removeChild(m))
else break}}else{l=j.W(i,"0",q,p)
if(n!=null){A.e(s.replaceChild(l,n))
while(A.I(A.e(s.childNodes).length)>1){m=A.U(A.e(s.childNodes).item(A.I(A.e(s.childNodes).length)-1))
if(m!=null)A.e(s.removeChild(m))
else break}}else A.e(s.appendChild(l))}j.c=i
j.bK(r,s)
for(s=new A.H(q,A.q(q).h("H<1,2>")).gt(0);s.m();){k=s.d
if(!p.A(k.a))j.ah(k.b)}j.d=p
j.r=!0},
W(a,b,c,d){var s=this,r=t.A
r.a(c)
r.a(d)
A:{if(a instanceof A.aN){r=A.e(A.e(v.G.document).createTextNode(a.a))
break A}if(a instanceof A.b4){r=s.cH(a.a,b,c,d)
break A}if(a instanceof A.a1){r=s.cG(a.a,a.b,a.c,b,c,d)
break A}if(a instanceof A.V){r=s.ae(a,b,c,d)
break A}if(a instanceof A.b3){r=s.ae(a.a,b,c,d)
break A}r=A.aX(A.dP("Unsupported FlintNode type: "+A.bL(a).k(0)))}return r},
cH(a,b,c,d){var s,r,q
t.U.a(a)
s=t.A
s.a(c)
s.a(d)
r=A.e(A.e(v.G.document).createElement("flint-fragment"))
r.setAttribute("style","display: contents;")
for(s=b+".",q=0;q<a.length;++q)A.e(r.appendChild(this.W(a[q],s+q,c,d)))
return r},
cG(a,b,c,d,e,f){var s,r,q,p
t.G.a(b)
t.U.a(c)
s=t.A
s.a(e)
s.a(f)
r=this.cF(a)
if(a==="select"){s=b.i(0,"value")
q=s==null?null:J.w(s)}else q=null
this.cv(r,b)
for(s=d+".",p=0;p<c.length;++p)A.e(r.appendChild(this.W(c[p],s+p,e,f)))
if(q!=null)r.value=q
return r},
cF(a){if(B.fK.C(0,a))return A.e(A.e(v.G.document).createElementNS("http://www.w3.org/2000/svg",a))
return A.e(A.e(v.G.document).createElement(a))},
cC(a,b){return b},
ae(a,b,c,d){var s,r,q,p,o,n,m=this
t.dH.a(a)
s=t.A
s.a(c)
s.a(d)
r=m.cC(a,b)
q=c.i(0,r)
s=q!=null
if(s){p=q.a
if(p instanceof A.X)if(a instanceof A.X)if(A.bL(p)===A.bL(a))t.eh.a(q.a).ga0()}o=s&&A.bL(q.a)===A.bL(a)&&q.a.gaC()&&a.gaC()
n=o?q:new A.cp(a,A.e(A.e(v.G.document).createElement("flint-component")),A.a3(t.N,t.k))
if(s&&!o)m.ah(q)
d.j(0,r,n)
if(o)n.a.aD(a)
n.a.b0(new A.et(m,n))
m.bJ(n)
s=m.r&&o
p=n.a
if(s)p.ak()
else A.hz(p.gb7())
return n.b},
d5(a){if(a.e)return
a.e=!0
A.hz(new A.ey(this,a))},
bJ(a){var s,r,q,p,o,n=this,m=a.d,l=A.a3(t.N,t.k),k=a.b,j=A.iS(k)
a.a.b9()
k.setAttribute("style","display: contents;")
s=n.bD(a.a.U())
r=a.c
q=A.I(A.e(k.childNodes).length)>0?A.U(A.e(k.childNodes).item(0)):null
if(r!=null&&q!=null&&a.f){n.aW(q,s,l,r,k,"c",m)
while(A.I(A.e(k.childNodes).length)>1){p=A.U(A.e(k.childNodes).item(A.I(A.e(k.childNodes).length)-1))
if(p!=null)A.e(k.removeChild(p))
else break}}else{k.textContent=""
A.e(k.appendChild(n.W(s,"c",m,l)))}a.c=s
n.bK(j,k)
for(k=new A.H(m,A.q(m).h("H<1,2>")).gt(0);k.m();){o=k.d
if(!l.A(o.a))n.ah(o.b)}a.sdk(l)
a.f=!0},
aW(a,b,c,d,e,f,g){var s,r,q,p,o,n,m=this,l=t.A
l.a(g)
l.a(c)
if(d instanceof A.aN&&b instanceof A.aN){l=b.a
if(d.a!==l)a.textContent=l
return a}if(d instanceof A.b4&&b instanceof A.b4){l=A.t(a.tagName)
if(l.toLowerCase()==="flint-fragment"){m.bG(a,d.a,b.a,f,g,c)
return a}}if(d instanceof A.a1&&b instanceof A.a1){l=A.t(a.tagName)
s=b.a
if(l.toLowerCase()===s.toLowerCase()){l=b.b
m.cV(a,d.b,l)
m.bG(a,d.c,b.c,f,g,c)
if(s==="select"){l=l.i(0,"value")
r=l==null?null:J.w(l)
if(r!=null&&A.t(a.value)!==r)a.value=r}return a}}q=m.a4(d)
p=m.a4(b)
if(q!=null&&p!=null){o=m.ae(p,f,g,c)
if(o!==a)A.e(e.replaceChild(o,a))
return o}n=m.W(b,f,g,c)
A.e(e.replaceChild(n,a))
return n},
a4(a){if(a instanceof A.V)return a
if(a instanceof A.b3)return a.a
return null},
bG(a,b,c,d,e,f){var s,r,q,p,o,n,m,l=this,k=t.U
k.a(b)
k.a(c)
k=t.A
k.a(e)
k.a(f)
if(B.b.ai(b,new A.ev(l))||B.b.ai(c,new A.ew(l))){l.cZ(a,b,c,d,e,f)
return}s=Math.min(b.length,c.length)
r=A.I(A.e(a.childNodes).length)
for(k=d+".",q=0;q<s;++q){p=k+q
if(q<r){o=A.U(A.e(a.childNodes).item(q))
if(o!=null){if(!(q<b.length))return A.D(b,q)
n=b[q]
if(!(q<c.length))return A.D(c,q)
l.aW(o,c[q],f,n,a,p,e)}}else{if(!(q<c.length))return A.D(c,q)
A.e(a.appendChild(l.W(c[q],p,e,f)))}}n=c.length
q=b.length
if(n>q)for(;q<c.length;++q)A.e(a.appendChild(l.W(c[q],k+q,e,f)))
else if(q>n)while(A.I(A.e(a.childNodes).length)>c.length){m=A.U(A.e(a.childNodes).item(A.I(A.e(a.childNodes).length)-1))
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
if(o!=null)B.b.B(s,this.ae(o,q,e,f))
else B.b.B(s,this.W(p,q,e,f))}for(r=0;r<s.length;++r){n=s[r]
m=r<A.I(A.e(a.childNodes).length)?A.U(A.e(a.childNodes).item(r)):null
if(m!==n)if(m!=null)A.e(a.insertBefore(n,m))
else A.e(a.appendChild(n))}while(A.I(A.e(a.childNodes).length)>s.length){l=A.U(A.e(a.childNodes).item(A.I(A.e(a.childNodes).length)-1))
if(l!=null)A.e(a.removeChild(l))
else break}},
cV(a,b,c){var s,r,q,p,o=t.G
o.a(b)
o.a(c)
for(o=b.gJ(),o=o.gt(o);o.m();){s=o.gq()
r=s.a
q=s.b
if(q==null||J.R(q,!1))continue
if(!c.A(r)||c.i(0,r)==null||J.R(c.i(0,r),!1))this.d2(a,r,q)}for(o=c.gJ(),o=o.gt(o);o.m();){s=o.gq()
r=s.a
p=s.b
if(p==null||J.R(p,!1))continue
if(!J.R(b.i(0,r),p))this.bs(a,r,p)}},
d2(a,b,c){var s
if(b==="_flintStyleCss"||b==="_flintMediaController"||b==="_flintCanvasController"||b==="_flintThreeSceneController")return
if(b==="className"){a.className=""
return}if(b==="style"){a.removeAttribute("style")
return}if(B.c.L(b,"on")){s=$.hD()
A.hJ(a)
s=s.a.get(a)
if(s!=null)J.k_(s,B.c.bm(b,2).toLowerCase())
return}if(b==="value"){a.value=""
a.value=""
a.value=""
return}if(b==="checked"){a.checked=!1
a.removeAttribute("checked")
return}a.removeAttribute(b)},
bs(a,b,c){var s,r=this
if(b==="_flintStyleCss"){r.d_(J.w(c))
return}if(b==="_flintMediaController")return
if(b==="_flintCanvasController")return
if(b==="_flintThreeSceneController")return
if(b==="className"){a.className=J.w(c)
return}if(b==="style"){r.cw(a,c)
return}if(r.ct(a,b,c))return
if(r.cu(a,b,c))return
if(B.c.L(b,"on")&&t.Z.b(c)){r.cR(a,B.c.bm(b,2).toLowerCase(),c)
return}s=J.aj(c)
if(s.F(c,!0)){a.setAttribute(b,"")
return}a.setAttribute(b,s.k(c))},
cv(a,b){t.G.a(b).P(0,new A.eq(this,a))},
bK(a,b){if(a==null)return
if(!a.c9(b))A.hz(new A.ex(a,b))},
ah(a){var s
for(s=a.d,s=new A.b7(s,s.r,s.e,A.q(s).h("b7<2>"));s.m();)this.ah(s.d)
a.a.bi()},
ct(a,b,c){var s,r
if(b==="value"){s=J.w(c)
if(A.t(a.value)!==s)a.value=s
return!0}if(b==="checked"){r=J.aj(c)
a.checked=r.F(c,!0)
if(r.F(c,!0))a.setAttribute(b,"")
return!0}return!1},
cu(a,b,c){var s
if(b==="muted"){s=J.aj(c)
a.muted=s.F(c,!0)
if(s.F(c,!0))a.setAttribute(b,"")
return!0}if(b==="controls"){s=J.aj(c)
a.controls=s.F(c,!0)
if(s.F(c,!0))a.setAttribute(b,"")
return!0}if(b==="autoplay"){s=J.aj(c)
a.autoplay=s.F(c,!0)
if(s.F(c,!0))a.setAttribute(b,"")
return!0}if(b==="loop"){s=J.aj(c)
a.loop=s.F(c,!0)
if(s.F(c,!0))a.setAttribute(b,"")
return!0}if(b==="playsinline"){s=J.aj(c)
a.playsInline=s.F(c,!0)
if(s.F(c,!0))a.setAttribute(b,"")
return!0}return!1},
d_(a){var s,r,q,p
if(B.c.K(a).length===0)return
s="flint-style-"+B.c.gG(a)
r=this.e
if(r.C(0,s))return
r.B(0,s)
r=v.G
q=A.U(A.e(r.document).querySelector("head"))
if(q==null)return
p=A.e(A.e(r.document).createElement("style"))
p.setAttribute("data-flint-style-id",s)
p.textContent=a
A.e(q.appendChild(p))},
cw(a,b){var s,r
if(typeof b=="string"){a.setAttribute("style",b)
return}if(t.G.b(b)){s=b.gJ().bh(0,new A.er())
r=s.$ti
a.setAttribute("style",new A.a4(s,r.h("c(1)").a(new A.es()),r.h("a4<1,c>")).E(0,"; "))}},
cR(a,b,c){var s,r,q,p=$.hD()
A.hJ(a)
s=p.a
r=s.get(a)
if(r==null){r=A.a3(t.N,t.Z)
p.$ti.h("1?").a(r)
s.set(a,r)}q=r.A(b)
r.j(0,b,c)
if(!q)a.addEventListener(b,A.h7(new A.eu(a,b)))},
bD(a){var s
if(a instanceof A.x)return a
if(a instanceof A.V)return new A.b3(a)
s=a==null?null:J.w(a)
return new A.aN(s==null?"":s)}}
A.ez.prototype={
$0(){var s=this.a
s.f=!1
s.cU()},
$S:0}
A.et.prototype={
$0(){return this.a.d5(this.b)},
$S:0}
A.ey.prototype={
$0(){var s=this.b
s.e=!1
this.a.bJ(s)
if(s.f)s.a.ak()},
$S:0}
A.ev.prototype={
$1(a){this.a.a4(t.w.a(a))
return!1},
$S:11}
A.ew.prototype={
$1(a){this.a.a4(t.w.a(a))
return!1},
$S:11}
A.eq.prototype={
$2(a,b){A.t(a)
if(b==null||J.R(b,!1))return
this.a.bs(this.b,a,b)},
$S:19}
A.ex.prototype={
$0(){return this.a.c9(this.b)},
$S:0}
A.er.prototype={
$1(a){return t.d.a(a).b!=null},
$S:3}
A.es.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.z(a.b)},
$S:4}
A.eu.prototype={
$1(a){var s,r,q
A.e(a)
s=$.hD()
r=this.a
A.hJ(r)
r=s.a.get(r)
q=r==null?null:J.jV(r,this.b)
if(q!=null)if(t.M.b(q))q.$0()
else q.$1(a)},
$S:7}
A.cp.prototype={
sdk(a){this.d=t.A.a(a)}}
A.dR.prototype={
c9(a){var s,r,q=this,p=q.cM(a)
if(p==null)return!1
s=A.t(p.tagName).toLowerCase()
if(s==="input"){r=q.b
if(A.t(p.value)!==r)p.value=r
p.focus()
q.bL(p)
return!0}if(s==="textarea"){r=q.b
if(A.t(p.value)!==r)p.value=r
p.focus()
q.bL(p)
return!0}return!1},
cM(a){var s,r,q,p,o,n=this,m=n.cN(a)
if(m!=null)return m
s=n.c
if(s!=null){r=A.U(A.e(v.G.document).getElementById(s))
if(r!=null&&A.e5(a.contains(r))&&n.bz(r))return r}q=A.e(a.querySelectorAll(n.a))
for(s=t.m,p=0;p<A.I(q.length);++p){o=A.U(q.item(p))
if(s.b(o)&&n.bz(o))return o}return null},
cN(a){var s,r,q,p,o,n,m=null,l=this.f
if(l==null||l.length===0)return m
for(s=l.length,r=a,q=0;q<l.length;l.length===s||(0,A.cK)(l),++q,r=n){p=l[q]
o=A.e(r.childNodes)
if(p<0||p>=A.I(o.length))return m
n=A.U(o.item(p))
if(n==null)return m}s=this.bA(r,!0)
if(s)return r
return m},
bA(a,b){var s,r,q,p=this,o=A.t(a.tagName).toLowerCase()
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
bz(a){return this.bA(a,!1)},
bL(a){var s,r,q=this.r,p=this.w
if(q==null||p==null)return
try{s=A.t(a.tagName).toLowerCase()
if(J.R(s,"input"))a.setSelectionRange(q,p)
else if(J.R(s,"textarea"))a.setSelectionRange(q,p)}catch(r){}}}
A.V.prototype={
gaC(){return!1},
O(a){var s
t.M.a(a).$0()
s=this.b
if(s!=null)s.$0()},
b9(){if(this.c)return
this.c=!0},
a7(){},
ak(){},
aD(a){},
bi(){},
b0(a){this.b=t.M.a(a)}}
A.X.prototype={
ga0(){if(!this.f)this.f=!0
return this.e},
gaC(){return!0},
b0(a){this.cl(t.M.a(a))
this.ga0()},
b9(){this.ga0()
this.cm()},
U(){this.ga0()
throw A.l(A.hX(A.bL(this).k(0)+" must override either build() or createState()."))},
a7(){this.ga0()},
ak(){this.ga0()},
bi(){},
aD(a){this.d=A.q(this).h("X<X.0>").a(a).d}}
A.hw.prototype={
$1(a){return B.c.K(A.t(a)).length!==0},
$S:5}
A.hs.prototype={
$1(a){A.av(a)
return a!=null&&B.c.K(a).length!==0},
$S:18}
A.ht.prototype={
$1(a){A.av(a)
a.toString
return B.c.K(a)},
$S:39}
A.hB.prototype={
$1(a){t.d.a(a)
return a.b!=null&&a.a!=="_cssText"},
$S:3}
A.hC.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.z(a.b)},
$S:4}
A.h9.prototype={
$1(a){t.dv.a(a)
return a.a+":"+A.hA(a.b.T())},
$S:20}
A.ha.prototype={
$1(a){t.ce.a(a)
return a.a.c+":"+A.hA(a.b.T())},
$S:21}
A.hb.prototype={
$1(a){t.ah.a(a)
return a.a.b+":"+A.hA(a.b.T())},
$S:22}
A.hc.prototype={
$1(a){t.d.a(a)
return a.b!=null&&a.a!=="_cssText"},
$S:3}
A.hd.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.z(a.b)+" !important"},
$S:4}
A.x.prototype={}
A.aN.prototype={}
A.b4.prototype={}
A.a1.prototype={}
A.b3.prototype={}
A.bU.prototype={}
A.cZ.prototype={}
A.hk.prototype={
$2(a,b){var s=0,r=A.jg(t.H),q,p=this,o,n,m,l,k,j
var $async$$2=A.jl(function(c,d){if(c===1)return A.j6(d,r)
for(;;)switch(s){case 0:j=new A.cZ()
for(o=p.c,n=0;!1;++n)o[n].$1(j)
o=p.a
m=o.a
m=m==null?null:m.dZ(a.a,m.gdW())
if(m==null){m=p.d.i(0,a.a)
l=m}else l=m
s=l==null?3:4
break
case 3:m=new A.T($.O,t.fl)
m.a=8
s=5
return A.i3(m,$async$$2)
case 5:l=d
case 4:if(b!==o.b){s=1
break}if(l==null)throw A.l(A.aT('Flint page "'+a.a+'" was not registered.'))
k=l.$1(a.b)
if(k==null)k=p.f.$1(a.a)
o=p.r
o.b=o.bD(k)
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
return A.i3(A.le(n.b),$async$$0)
case 7:m=b
if(!J.R(i,j.b)){s=1
break}n.c.setAttribute("data-flint-page",B.E.dn(m.a,null))
if(m.b!=null&&m.b.length!==0){j=A.e(v.G.document)
l=m.b
l.toString
j.title=l}s=8
return A.i3(n.d.$2(A.iv(m.a),i),$async$$0)
case 8:p=2
s=6
break
case 4:p=3
h=o.pop()
j=v.G
A.e(A.e(j.window).location).assign(A.t(A.e(A.e(j.window).location).pathname)+A.t(A.e(A.e(j.window).location).search))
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
$S:7}
A.hi.prototype={
$1(a){A.e(a)
this.a.$0()},
$S:7}
A.h0.prototype={
$2(a,b){return new A.v(J.w(a),b,t.t)},
$S:9}
A.h5.prototype={
$1(a){var s,r,q,p,o,n,m,l=this,k=l.a
if(A.I(k.status)<200||A.I(k.status)>=300){l.b.b3(new A.ba("HTTP "+A.I(k.status)))
return}try{r=A.t(k.responseText)
q=A.e(A.e(v.G.document).createElement("div"))
q.innerHTML=r
p=A.U(q.querySelector(l.c))
if(p==null)p=A.U(q.querySelector("[data-flint-page]"))
o=p==null?null:A.av(p.getAttribute("data-flint-page"))
if(o==null||B.c.K(o).length===0)A.aX(A.aT("Missing data-flint-page payload in fetched page."))
n=B.E.b6(o,null)
if(!t.P.b(n))A.aX(A.aT("Invalid fetched Flint page payload."))
l.b.b2(new A.cs(n,A.lW(r)))}catch(m){s=A.aL(m)
l.b.b3(s)}},
$S:8}
A.h6.prototype={
$1(a){this.a.b3(new A.ba("Navigation request failed."))},
$S:8}
A.cs.prototype={}
A.dC.prototype={
dJ(a){this.$ti.h("~(1)").a(a)
this.b.B(0,a)
return new A.fk(this,a)},
c8(){var s,r,q
for(s=A.iF(this.b,!0,this.$ti.h("~(1)")),r=s.length,q=0;q<r;++q)s[q].$1(this.a)}}
A.fk.prototype={
$0(){return this.a.b.V(0,this.b)},
$S:0}
A.bA.prototype={
gaC(){return!0},
U(){var s=this.y.a
return this.z.$1(s)},
a7(){this.bu()},
ak(){this.bu()},
aD(a){var s=this.$ti
s.a(a)
this.y=a.y
this.z=s.h("p?(1)").a(a.z)},
bi(){var s=this.as
if(s!=null)s.$0()
this.Q=this.as=null},
bu(){var s,r=this
if(r.Q===r.y)return
s=r.as
if(s!=null)s.$0()
s=r.y
r.Q=s
r.as=s.dJ(new A.fj(r))}}
A.fj.prototype={
$1(a){var s=this.a
s.$ti.c.a(a)
s.O(new A.fi())},
$S(){return this.a.$ti.h("~(1)")}}
A.fi.prototype={
$0(){},
$S:0}
A.bN.prototype={
dM(a){var s=A.av(A.e(A.e(v.G.window).localStorage).getItem(a))
if(s==null||s.length===0)return null
return B.E.b6(s,null)},
bf(a){var s=this.dM(a)
if(t.P.b(s))return s
if(t.I.b(s))return s.be(0,new A.eg(),t.N,t.z)
return B.ah}}
A.eg.prototype={
$2(a,b){return new A.v(J.w(a),b,t.t)},
$S:9}
A.dh.prototype={}
A.dQ.prototype={}
A.f.prototype={
k(a){return this.a}}
A.k.prototype={
T(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5=this,e6=null,e7=e5.a
e7=e7==null?e6:e7.p()
s=e5.b
s=s==null?e6:s.p()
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
c7=A.i(e5.bU,!0)
c8=A.i(e5.bV,!0)
c9=A.i(e5.bW,!0)
d0=A.i(e5.bX,!0)
d1=A.i(e5.al,!0)
d2=A.i(e5.bY,!0)
d3=A.i(e5.am,!1)
d4=A.i(e5.c_,!0)
d5=A.i(e5.c0,!0)
d6=A.i(e5.an,!1)
d7=e5.ao
if(d7!=null)d7=d7.p()
else d7=e6
d8=e5.ba
d8=d8==null?e6:d8.p()
if(d8==null)d8=e6
d9=e5.bb
d9=d9==null?e6:d9.p()
if(d9==null)d9=e6
e0=A.i(e5.bZ,!0)
e1=A.i(e5.bc,!0)
e2=e5.ap
e2=e2 instanceof A.a7?e2.p():A.i(e2,!1)
e3=t.N
e4=t.X
e4=A.b8(A.lZ(A.aG(["padding",e7,"margin",s,"width",r,"height",q,"min-width",p,"max-width",o,"min-height",n,"max-height",m,"display",l,"gap",k,"align-items",j,"justify-items",i,"justify-content",h,"flex",g,"flex-direction",f,"flex-wrap",e,"flex-grow",d,"flex-shrink",c,"flex-basis",b,"grid-template-columns",a,"grid-template-rows",a0,"position",a1,"top",a2,"right",a3,"bottom",a4,"left",a5,"z-index",e5.go,"overflow",a6,"overflow-x",a7,"overflow-y",a8,"box-sizing",a9,"scroll-behavior",b0,"scrollbar-display",b2,"scrollbar-width",b3,"-ms-overflow-style",b1,"aspect-ratio",b4,"object-fit",b5,"transform",b6,"backdrop-filter",b7,"mask-image",b8,"font-family",b9,"font-size",c0,"font-weight",c1,"line-height",c2,"letter-spacing",c3,"color",c4,"text-align",null,"text-transform",c5,"text-decoration",c6,"text-overflow",c7,"white-space",c8,"word-break",c9,"overflow-wrap",d0,"cursor",d1,"resize",d2,"background",d3,"background-clip",d4,"-webkit-background-clip",d5,"border-radius",d6,"border",d7,"border-top",d8,"border-right",null,"border-bottom",d9,"border-left",null,"border-collapse",e0,"outline",e1,"box-shadow",e2,"opacity",e5.aq,"transition",A.i(e5.ar,!0),"animation",A.i(e5.c1,!0),"will-change",A.i(e5.c2,!0)],e3,e4)),e3,e4)
e3=e5.aB
if(e3!=null)e4.H(0,e3)
return e4},
gbT(){var s=this,r=A.a3(t.E,t.x),q=s.a9
if(q!=null)r.j(0,B.au,q)
q=s.aa
if(q!=null)r.j(0,B.av,q)
q=s.ab
if(q!=null)r.j(0,B.as,q)
q=s.ac
if(q!=null)r.j(0,B.at,q)
return r},
gbl(){var s=this,r=A.a3(t.N,t.x),q=s.a8
if(q!=null)r.j(0,":hover",q)
q=s.au
if(q!=null)r.j(0,":focus",q)
q=s.av
if(q!=null)r.j(0,":focus-visible",q)
q=s.aw
if(q!=null)r.j(0,":active",q)
return r},
gcb(){var s=A.a3(t.W,t.x),r=this.az
if(r!=null)s.j(0,B.D,r)
r=this.aA
if(r!=null)s.j(0,B.q,r)
return s},
Z(d9){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8=this
if(d9==null)return d8
s=d9.a
if(s==null)s=d8.a
r=d9.b
if(r==null)r=d8.b
q=d9.c
if(q==null)q=d8.c
p=d9.d
if(p==null)p=d8.d
o=d9.e
if(o==null)o=d8.e
n=d9.f
if(n==null)n=d8.f
m=d9.r
if(m==null)m=d8.r
l=d9.w
if(l==null)l=d8.w
k=d9.x
if(k==null)k=d8.x
j=d9.y
if(j==null)j=d8.y
i=d9.z
if(i==null)i=d8.z
h=d9.as
if(h==null)h=d8.as
g=d9.at
if(g==null)g=d8.at
f=d9.ax
if(f==null)f=d8.ax
e=d9.ay
if(e==null)e=d8.ay
d=d9.dx
if(d==null)d=d8.dx
c=d9.dy
if(c==null)c=d8.dy
b=d9.fr
if(b==null)b=d8.fr
a=d9.fx
if(a==null)a=d8.fx
a0=d9.fy
if(a0==null)a0=d8.fy
a1=d9.go
if(a1==null)a1=d8.go
a2=d9.id
if(a2==null)a2=d8.id
a3=d9.k3
if(a3==null)a3=d8.k3
a4=d9.k4
if(a4==null)a4=d8.k4
a5=d9.p2
if(a5==null)a5=d8.p2
a6=d9.p3
if(a6==null)a6=d8.p3
a7=d9.p4
if(a7==null)a7=d8.p4
a8=d9.RG
if(a8==null)a8=d8.RG
a9=d9.rx
if(a9==null)a9=d8.rx
b0=d9.ry
if(b0==null)b0=d8.ry
b1=d9.to
if(b1==null)b1=d8.to
b2=d9.x1
if(b2==null)b2=d8.x1
b3=d9.x2
if(b3==null)b3=d8.x2
b4=d9.y2
if(b4==null)b4=d8.y2
b5=d9.al
if(b5==null)b5=d8.al
b6=d9.am
if(b6==null)b6=d8.am
b7=d9.an
if(b7==null)b7=d8.an
b8=d9.ao
if(b8==null)b8=d8.ao
b9=d9.ba
if(b9==null)b9=d8.ba
c0=d9.bb
if(c0==null)c0=d8.bb
c1=d9.bc
if(c1==null)c1=d8.bc
c2=d9.ap
if(c2==null)c2=d8.ap
c3=d9.aq
if(c3==null)c3=d8.aq
c4=d9.ar
if(c4==null)c4=d8.ar
c5=d9.a8
if(c5!=null){c6=d8.a8
if(c6!=null)c5=c6.Z(c5)}else c5=d8.a8
c6=d9.au
if(c6==null)c6=d8.au
c7=d9.av
if(c7==null)c7=d8.av
c8=d9.aw
if(c8==null)c8=d8.aw
c9=d9.az
if(c9==null)c9=d8.az
d0=d9.aA
if(d0==null)d0=d8.aA
d1=d9.a9
if(d1==null)d1=d8.a9
d2=d9.aa
if(d2==null)d2=d8.aa
d3=d9.ab
if(d3==null)d3=d8.ab
d4=d9.ac
if(d4==null)d4=d8.ac
d5=d8.aB
d6=d5==null
if(d6&&d9.aB==null)d5=null
else{d7=t.N
d7=A.a3(d7,d7)
if(!d6)d7.H(0,d5)
d5=d9.aB
if(d5!=null)d7.H(0,d5)
d5=d7}return A.a(c8,i,d8.c1,d8.p1,a7,b6,d8.c_,b8,c0,d8.bZ,d8.dv,d8.dt,d8.du,b9,a,a3,d8.dA,b3,b5,d5,d0,d8.dz,k,d8.dC,g,d8.cx,f,d8.ch,d8.CW,e,c6,c7,a8,a9,b0,j,d8.dw,d8.cy,d8.db,p,c5,d8.dD,h,d8.Q,a0,b2,d3,c9,b1,r,d8.R8,l,n,d2,m,o,a5,c3,c1,a2,d8.bX,d8.k1,d8.k2,s,d,b7,d8.bY,b,a4,d8.ok,d8.dB,c2,d1,d8.xr,b4,d8.bU,d8.y1,c,a6,c4,d8.c0,d8.bV,q,d8.c2,d8.bW,d4,a1)}}
A.d2.prototype={
k(a){return this.a}}
A.ed.prototype={
k(a){return this.a}}
A.d3.prototype={
k(a){return this.a}}
A.ac.prototype={
p(){var s=A.i(this.a,!1),r=this.b
if(r==null)return s
return s+" "+A.lj(r)}}
A.aD.prototype={
R(){return"Breakpoint."+this.b}}
A.dL.prototype={
gb5(){var s,r,q,p,o,n=A.a3(t.N,t.X)
for(s=this.a.gJ(),s=s.gt(s);s.m();){r=s.gq()
q=r.a
q=B.c.K(A.cJ(q,".","-"))
p=A.dz("[^a-zA-Z0-9_-]+",!0,!1)
q=A.cJ(q,p,"-")
p=A.dz("^-+|-+$",!0,!1)
o=A.cJ(q,p,"")
q=o.length===0?"style":o
n.j(0,"--"+q,r.b)}return n}}
A.al.prototype={
R(){return"FlintThemeMode."+this.b}}
A.b.prototype={
p(){var s="var(--"+A.lJ(A.cJ(this.a,".","-")),r=this.b
if(r==null)return s+")"
return s+", "+A.i(r,!1)+")"},
k(a){return this.p()}}
A.d_.prototype={
gb_(){var s,r,q,p,o,n=this,m="surface",l="flint-color.surface",k="surfaceMuted",j="flint-color.surfaceMuted",i="surfaceBorder",h="flint-color.surfaceBorder",g="text",f="flint-color.text",e="muted",d="color.mutedText",c="color.navText",b="color.docsText",a="color.surfaceInverse",a0="color.textInverse",a1=t.N,a2=t.X,a3=A.a3(a1,a2)
for(s=n.b,r=s.gJ(),q=r.$ti,r=new A.aa(r.a(),q.h("aa<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.j(0,"color."+p.a,p.b)}for(r=n.c.gJ(),q=r.$ti,r=new A.aa(r.a(),q.h("aa<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.j(0,"space."+p.a,p.b)}for(r=n.d.gJ(),q=r.$ti,r=new A.aa(r.a(),q.h("aa<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.j(0,"radius."+p.a,p.b)}for(r=n.e.gJ(),q=r.$ti,r=new A.aa(r.a(),q.h("aa<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.j(0,"shadow."+p.a,p.b)}for(r=B.du.gJ(),q=r.$ti,r=new A.aa(r.a(),q.h("aa<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.j(0,"font."+p.a,p.b)}a3.H(0,B.a)
o=A.a3(a1,a2)
if(s.A(m)&&!a3.A(l)){o.j(0,l,s.i(0,m))
o.j(0,"flint-color.panel",s.i(0,m))}if(s.A(k)&&!a3.A(j)){o.j(0,j,s.i(0,k))
o.j(0,"flint-color.panelMuted",s.i(0,k))}if(s.A(i)&&!a3.A(h)){o.j(0,h,s.i(0,i))
o.j(0,"flint-color.line",s.i(0,i))}if(s.A(g)&&!a3.A(f)){o.j(0,f,s.i(0,g))
o.j(0,"flint-color.ink",s.i(0,g))}if(s.A(e)){if(!a3.A(d))o.j(0,d,s.i(0,e))
if(!a3.A(c))o.j(0,c,s.i(0,e))}if(s.A(g)&&!a3.A(b))o.j(0,b,s.i(0,g))
if(s.A(g)&&!a3.A(a)){o.j(0,a,s.i(0,g))
o.j(0,"color.tooltipBackground",s.i(0,g))}if(s.A(m)&&!a3.A(a0)){o.j(0,a0,s.i(0,m))
o.j(0,"color.tooltipText",s.i(0,m))}a1=A.b8(a3,a1,a2)
a1.H(0,o)
return new A.dL(a1)}}
A.eB.prototype={}
A.a2.prototype={
gck(){var s=this.a
if(typeof s=="number")return A.z(s)+"%"
return J.w(s)}}
A.aH.prototype={
gaj(){var s=this.b,r=A.Z(s),q=r.h("M<1,c>"),p=new A.M(s,r.h("c(1)").a(new A.fo()),q).bn(0,q.h("P(Y.E)").a(new A.fp())).E(0,"\n")
if(p.length===0)return""
return"@keyframes "+this.a+" {\n"+p+"\n}"}}
A.fo.prototype={
$1(a){var s
t.fo.a(a)
s=A.ii(a.b.T())
if(s.length===0)return""
return"  "+a.gck()+" { "+s+"; }"},
$S:27}
A.fp.prototype={
$1(a){return A.t(a).length!==0},
$S:5}
A.fd.prototype={
gaj(){var s,r,q,p,o=this,n=o.b,m=o.c
if(m==null)n=null
else{s=m.c===B.q?m.b:m.a
n=s}s=A.n([],t.s)
if(n!=null)s.push(o.aJ(":root",n.gb_().gb5()))
r=m!=null
if(r)s.push(o.aJ(':root[data-theme="light"], [data-theme="light"]',m.a.gb_().gb5()))
if(r)s.push(o.aJ(':root[data-theme="dark"], [data-theme="dark"]',m.b.gb_().gb5()))
m=o.r
if(m!=null)s.push(o.a2("*",m))
m=o.e
if(m!=null)s.push(o.a2("html",m))
m=o.f
if(m!=null)s.push(o.a2("body",m))
m=o.w
if(m!=null)s.push(o.a2("a",m))
for(m=B.dT.gJ(),r=m.$ti,m=new A.aa(m.a(),r.h("aa<1>")),r=r.c;m.m();){q=m.b
if(q==null)q=r.a(q)
s.push(o.a2(q.a,q.b))}for(m=o.y,r=m.length,p=0;p<m.length;m.length===r||(0,A.cK)(m),++p)s.push(m[p].gaj())
return new A.ad(s,t.h.a(new A.fe()),t.B).E(0,"\n")},
a2(a,b){var s,r=b.T(),q=A.ii(t.G.a(r)),p=A.lN(a,r.i(0,"scrollbar-display"))
if(B.c.K(q).length===0)return p
s=A.n([a+" { "+q+"; }"],t.s)
if(p.length!==0)s.push(p)
return B.b.E(s,"\n")},
aJ(a,b){var s=A.ii(t.G.a(b))
if(B.c.K(s).length===0)return""
return a+" { "+s+"; }"}}
A.fe.prototype={
$1(a){return B.c.K(A.t(a)).length!==0},
$S:5}
A.hx.prototype={
$1(a){var s
t.d.a(a)
if(a.b!=null){s=a.a
s=s!=="_cssText"&&s!=="scrollbar-display"}else s=!1
return s},
$S:3}
A.hy.prototype={
$1(a){var s
t.d.a(a)
s=a.a
return s+": "+A.i(a.b,B.fJ.C(0,s))},
$S:4}
A.m.prototype={
p(){var s,r,q,p,o=this,n=o.a
n=A.i(n==null?0:n,!1)
s=o.b
s=A.i(s==null?0:s,!1)
r=o.c
r=A.i(r==null?0:r,!1)
q=o.d
p=A.n([n,s,r,A.i(q==null?0:q,!1)],t.s)
if(B.b.ds(p,new A.en(p)))return B.b.gc3(p)
n=p[0]
s=p[2]
if(n===s&&p[1]===p[3])return n+" "+p[1]
r=p[1]
if(r===p[3])return n+" "+r+" "+s
return B.b.E(p," ")}}
A.en.prototype={
$1(a){return A.t(a)===B.b.gc3(this.a)},
$S:5}
A.W.prototype={
k(a){return this.a}}
A.ak.prototype={
p(){var s=this.c
if(s==="none")return"none"
return A.i(this.a,!1)+" "+s+" "+A.i(this.b,!1)},
k(a){return this.p()}}
A.a7.prototype={
p(){var s,r=this
if(r===B.fL)return"none"
s=A.n([],t.s)
s.push(A.i(0,!1))
s.push(A.i(r.b,!1))
s.push(A.i(r.c,!1))
s.push(A.i(r.d,!1))
s.push(A.i(r.e,!1))
return B.b.E(s," ")}}
A.ao.prototype={
k(a){return this.a}}
A.fq.prototype={
$1(a){return t.dl.a(a).a},
$S:28}
A.fn.prototype={
k(a){return this.a}}
A.d0.prototype={
k(a){return this.a}}
A.ef.prototype={
k(a){return"border-box"}}
A.ff.prototype={
k(a){return"smooth"}}
A.em.prototype={
k(a){return this.a}}
A.dv.prototype={
k(a){return this.a}}
A.fs.prototype={
k(a){return"none"}}
A.eo.prototype={
k(a){return"wrap"}}
A.ft.prototype={
k(a){return this.a}}
A.aB.prototype={
k(a){return this.a}}
A.fr.prototype={
$1(a){return t.bc.a(a).a},
$S:29}
A.hT.prototype={
k(a){return this.a}}
A.b1.prototype={
R(){return"Display."+this.b}}
A.cY.prototype={
R(){return"FlexDirection."+this.b}}
A.ea.prototype={
R(){return"AlignItems."+this.b}}
A.c2.prototype={
R(){return"JustifyContent."+this.b}}
A.cc.prototype={
R(){return"Position."+this.b}}
A.bs.prototype={}
A.fh.prototype={}
A.at.prototype={}
A.K.prototype={}
A.d5.prototype={}
A.eH.prototype={
$1(a){return new A.a1("path",t.fd.a(a).b,B.ae)},
$S:30}
A.bu.prototype={}
A.d6.prototype={}
A.df.prototype={}
A.dA.prototype={}
A.dM.prototype={
R(){return"Tone."+this.b}}
A.ek.prototype={
R(){return"ComponentSize."+this.b}}
A.bO.prototype={
R(){return"ButtonVariant."+this.b}}
A.eA.prototype={
dc(){var s=this.c
if(this.b==null||s==null||s.length===0)return null
return A.lV(A.av(A.e(A.e(v.G.window).localStorage).getItem(s)))},
dd(){var s,r
try{s=A.e5(A.e(A.e(v.G.window).matchMedia("(prefers-color-scheme: dark)")).matches)?B.q:B.D
return s}catch(r){return null}},
br(a){var s,r=A.U(A.e(v.G.document).documentElement)
if(r!=null)r.setAttribute("data-theme",a.c)
s=this.d
if(s!=null)s.setAttribute("data-theme",a.c)}}
A.cL.prototype={
U(){var s,r,q,p,o,n,m,l=null,k="color.muted",j=[]
for(s=this.y,r=l,q=0;q<20;++q){p=B.d5[q]
o=p.a
n=p.c
if(n!==r){j.push(new A.a1("p",A.ah(B.a,l,new A.k(B.a6,B.bH,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,10,700,l,l,new A.b(k,l),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),B.a,B.a),A.ar(n,B.f)))
r=n}m=o===s?new A.k(new A.m(8,12,8,12),l,l,l,l,l,l,l,B.j,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,13,600,l,l,new A.b("color.primary",l),l,l,l,l,l,l,l,l,l,new A.f("rgba(5, 150, 105, 0.08)"),8,l,new A.ak(1,new A.f("rgba(5, 150, 105, 0.2)"),"solid"),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.a5,l,l,l,l,l):new A.k(B.B,l,l,l,l,l,l,l,B.j,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,13,l,l,l,new A.b(k,l),l,l,l,l,l,l,l,l,l,l,8,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
j.push(A.an(p.b,B.f,m,"/fullstack/api/"+o,l))}s=A.a(l,l,l,l,l,new A.b("color.panel",l),l,A.ab(new A.b("color.line",l),"solid",1),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,2,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,0,l,l,l,l,l,l,l,B.a7,l,12,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.W("100%"),l,l,l,l)
p=A.a(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.i,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
return A.r(j,s.Z(p))}}
A.d4.prototype={
U(){var s,r=null,q=A.a(r,r,r,r,r,new A.b("color.panel",r),r,A.ab(new A.b("color.line",r),"solid",1),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,2,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,0,r,r,r,r,r,r,r,B.a7,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new A.W("100%"),r,r,r,r),p=A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.i,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
q=q.Z(p)
p=[]
for(s=0;s<10;++s)p.push(this.d9(B.cT[s]))
return A.r(p,q)},
d9(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="/fullstack/guides/",b="color.primary",a="rgba(5, 150, 105, 0.08)",a0="color.muted"
t.g4.a(a1)
s=a1.a
r=a1.b
q=a1.c
if(q==null){p=s===e.y?A.a(d,d,d,d,d,new A.f(a),d,A.ab(new A.f("rgba(5, 150, 105, 0.2)"),"solid",1),d,d,d,d,d,d,d,d,d,new A.b(b,d),d,d,B.a5,d,B.j,d,d,d,d,d,d,d,d,d,d,13,600,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.m(8,12,8,12),d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d):A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.b(a0,d),d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,13,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.B,d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
return A.an(r,B.f,p,c+s,d)}o=e.Q.i(0,s)===!0
p=J.e7(q)
n=p.ai(q,new A.eF(e))
m=A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.i,d,d,d,d,d,d,d,d,d,d,d,d,2,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
l=n?600:500
k=n?new A.b(b,d):new A.b(a0,d)
l=A.a(d,B.d,d,d,d,new A.f("rgba(0, 0, 0, 0)"),d,B.ao,d,d,d,d,d,d,d,d,d,k,d,d,d,d,B.e,d,d,d,d,d,d,d,d,d,d,13,l,6,d,d,d,d,d,d,B.cQ,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.B,d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.W("100%"),d,d,d,d)
k=A.N(r,A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d))
l=[A.aZ(d,[k,A.ay(B.co,n?new A.b(b,d):new A.b(a0,d),14)],l,new A.eG(e,o,s),B.a,B.v,B.aw)]
if(o){k=A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.i,d,d,d,d,d,d,d,d,d,d,d,d,1,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.m(d,d,d,12),d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
j=[]
for(p=p.gt(q),i=e.y;p.m();){h=p.gq()
g=h.a
f=g===i?new A.k(new A.m(6,12,6,12),d,d,d,d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,12,600,d,d,new A.b(b,d),d,d,d,d,d,d,d,d,d,new A.f(a),6,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.bt,d,d,d,d,d):new A.k(B.bS,d,d,d,d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,12,d,d,d,new A.b(a0,d),d,d,d,d,d,d,d,d,d,d,6,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
j.push(A.an(h.b,B.f,f,c+g,d))}l.push(A.r(j,k))}return A.r(l,m)}}
A.eF.prototype={
$1(a){return t.fz.a(a).a===this.a.y},
$S:31}
A.eG.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.O(new A.eE(s,this.b,this.c))},
$S:1}
A.eE.prototype={
$0(){var s=!this.b
this.a.Q.j(0,this.c,s)
return s},
$S:0}
A.by.prototype={
gcY(){var s,r,q=this.y.i(0,"questions")
if(t.b.b(q)){s=J.k0(q,t.I)
r=s.$ti
r=A.di(s,r.h("S<c,@>(d.E)").a(new A.fc()),r.h("d.E"),t.P)
s=A.b9(r,A.q(r).h("d.E"))
return s}return B.da},
U(){var s,r,q,p=this,o=null,n="solid",m="/questions/ask",l="isAuthenticated",k="Ask a Question",j="color.line",i="color.panel",h="color.text",g="color.muted",f="rgba(52, 211, 153, 0.4)",e="rgba(52, 211, 153, 0.12)",d=p.gcY(),c=p.df(d),b=p.y,a=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.i,o,o,o,o,o,o,o,o,o,o,o,o,28,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.m(o,B.y,o,B.y),o,o,1152,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.m(48,16,48,16),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,B.e5,o,o,o,new A.m(34,16,34,16),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.W("100%"),o,o,o,o),a0=d.length,a1=c.length,a2=A.a(o,o,o,o,o,new A.b(i,o),o,A.ab(new A.b(j,o),n,1),o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.i,o,o,o,o,o,o,o,o,o,o,o,o,24,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.m(40,40,40,40),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,new A.m(24,24,24,24),o,24,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),a3=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,B.l,o,o,o,o,o,18,o,o,o,o,o,o,B.t,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),a4=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.i,o,o,o,o,o,o,o,o,o,o,o,o,12,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,720,o,o,0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),a5=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,B.l,o,o,o,o,o,10,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
a4=A.r([A.a5([p.aV("Community"),p.aV("Q&A")],a5),A.h4("h1","Flint Questions",o,B.a,B.a,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b(h,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,32,750,o,o,o,o,o,o,o,o,o,o,o,o,o,1.1,new A.m(0,0,0,0),o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,40,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),A.bC("Ask practical Flint Dart questions, share solutions, and keep answers easy to find for the next developer.",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b(g,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,16,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1.7,new A.m(0,0,0,0),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))],a4)
a5=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,B.l,o,o,o,o,o,10,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.y,o,o,o,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.W("100%"),o,o,o,o)
s=A.a(o,B.d,o,o,o,new A.f(e),o,A.ab(new A.f(f),n,1),o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.k,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.m(10,16,10,16),o,10,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
r=A.ay(B.cj,o,16)
q=J.R(b.i(0,l),!0)||B.z.gbg()!=null?k:"Sign in to Ask"
s=[A.an(o,[r,A.N(q,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b("color.primary",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,13,700,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))],s,m,o)]
if(!(J.R(b.i(0,l),!0)||B.z.gbg()!=null)){r=A.a(o,B.d,o,o,o,new A.f("rgba(14, 165, 233, 0.1)"),o,A.ab(new A.f("rgba(125, 211, 252, 0.34)"),n,1),o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.k,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.m(10,16,10,16),o,10,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
s.push(A.an(o,[A.ay(B.ck,o,16),A.N("Create account",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b("color.accent",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,13,700,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))],r,"/questions/ask?mode=register",o))}a3=A.a5([a4,A.a5(s,a5)],a3)
a4=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,B.l,o,o,o,o,o,12,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
a0=p.aY(""+a0,"Questions")
a1=p.aY(""+a1,"Topics")
a0=[A.r([a3,A.a5([a0,a1,p.aY(J.R(b.i(0,"canAnswer"),!0)||A.iD(["admin","contributor","dev"],t.N).C(0,B.z.gca())?"Open":"Read","Participation")],a4)],a2),p.de(c)]
if(d.length===0){a1=A.a(o,o,o,o,o,new A.b(i,o),o,A.ab(new A.b(j,o),n,1),o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.i,o,o,o,o,o,o,o,o,o,o,o,o,14,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.m(28,28,28,28),o,16,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
a0.push(A.r([A.kA("No questions yet",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b(h,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,22,700,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.m(0,0,0,0),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),A.bC("Start the first thread and help shape the Flint knowledge base.",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b(g,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.m(0,0,0,0),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),A.an(k,B.f,A.a(o,o,o,o,o,new A.f(e),o,A.ab(new A.f(f),n,1),o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.k,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.m(9,14,9,14),o,10,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.W("max-content"),o,o,o,o),m,o)],a1))}else a0.push(p.cX(d))
return new A.ch(b,A.r(a0,a),o)},
de(a){var s,r,q,p,o,n,m=null
t.dy.a(a)
if(a.length===0)return A.e8("span",[],A.a3(t.N,t.X))
s=A.a(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,B.e,m,m,m,m,m,m,B.l,m,m,m,m,m,10,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m)
r=[]
for(q=A.kz(a,0,A.hf(10,"count",t.S),A.Z(a).c),p=q.$ti,q=new A.az(q,q.gn(0),p.h("az<Y.E>")),p=p.h("Y.E");q.m();){o=q.d
if(o==null)o=p.a(o)
n=A.ah(B.a,m,new A.k(m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,12,700,m,m,new A.b("color.muted",m),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),B.a,B.a)
o=A.ar(o,B.f)
r.push(new A.bu("div",A.ah(B.a,m,new A.k(new A.m(7,12,7,12),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,new A.b("color.panel",m),999,m,new A.ak(1,new A.b("color.line",m),"solid"),m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m,m),B.a,B.a),A.ar(m,[new A.a1("span",n,o)])))}return A.r(r,s)},
cX(a){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="span",d="color.muted"
t.p.a(a)
s=A.a(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,B.i,f,f,f,f,f,f,f,f,f,f,f,f,14,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)
r=[]
for(q=a.length,p=t.P,o=0;o<a.length;a.length===q||(0,A.cK)(a),++o){n=p.a(a[o])
m=n.i(0,"title")
l=m==null?f:J.w(m)
if(l==null)l="Untitled question"
m=n.i(0,"href")
k=m==null?f:J.w(m)
if(k==null)k="/questions"
m=n.i(0,"tag")
j=m==null?f:J.w(m)
if(j==null)j="General"
m=n.i(0,"excerpt")
i=m==null?f:J.w(m)
if(i==null)i=""
m=n.i(0,"author")
h=m==null?f:J.w(m)
if(h==null)h="Community"
n=n.i(0,"date")
g=n==null?f:J.w(n)
if(g==null)g=""
n=this.aV(j)
m=g.length===0?"Recently asked":g
m=[A.a5([n,new A.a1(e,A.ah(B.a,f,new A.k(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,12,f,f,f,new A.b(d,f),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),B.a,B.a),A.ar(m,B.f))],new A.k(f,f,f,f,f,f,f,f,B.e,10,B.d,f,f,f,f,B.l,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)),new A.a1("h2",A.ah(B.a,f,new A.k(f,new A.m(0,0,0,0),f,f,f,new A.W("100%"),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,20,700,1.35,f,new A.b("color.text",f),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),B.a,B.a),A.ar(l,B.f))]
if(i.length!==0)m.push(new A.a1("p",A.ah(B.a,f,new A.k(f,new A.m(0,0,0,0),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,14,f,1.65,f,new A.b(d,f),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),B.a,B.a),A.ar(i,B.f)))
m.push(A.a5([new A.a1(e,A.ah(B.a,f,new A.k(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,12,f,f,f,new A.b(d,f),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),B.a,B.a),A.ar("By "+h,B.f)),A.a5([new A.a1(e,A.ah(B.a,f,new A.k(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,12,700,f,f,new A.b("color.primary",f),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),B.a,B.a),A.ar("Open thread",B.f)),A.ay(B.cm,f,14)],new A.k(f,f,f,f,f,f,f,f,B.e,6,B.d,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f))],new A.k(f,f,f,f,f,f,f,f,B.e,12,B.d,f,B.t,f,f,B.l,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f)))
r.push(A.an(f,[new A.bu("div",A.ah(B.a,f,new A.k(f,f,f,f,f,f,f,f,B.i,12,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),B.a,B.a),A.ar(f,m))],new A.k(new A.m(20,20,20,20),f,new A.W("100%"),f,0,f,f,f,B.j,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.b("color.panel",f),16,f,new A.ak(1,new A.b("color.line",f),"solid"),f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f),k,f))}return A.r(r,s)},
aV(a){var s=null,r=A.a(s,s,s,s,s,new A.f("rgba(5, 150, 105, 0.08)"),s,A.ab(new A.f("rgba(5, 150, 105, 0.24)"),"solid",1),s,s,s,s,s,s,s,s,s,s,s,s,B.bk,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.m(5,10,5,10),s,999,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return A.r([A.N(a,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.primary",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,11,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],r)},
aY(a,b){var s=null,r=A.a(s,s,s,s,s,new A.b("color.panelStrong",s),s,A.ab(new A.b("color.line",s),"solid",1),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"1 1 132px",s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,132,s,s,s,s,s,s,s,new A.m(14,14,14,14),s,14,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return A.r([A.bC(a,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,22,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.m(0,0,0,0),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.bC(b,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.m(2,s,0,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],r)},
df(a){var s,r,q,p,o,n
t.p.a(a)
s=A.dg(t.N)
r=A.n([],t.s)
for(q=a.length,p=0;p<a.length;a.length===q||(0,A.cK)(a),++p){o=a[p].i(0,"tag")
n=o==null?null:B.c.K(J.w(o))
if(n==null||n.length===0)continue
if(s.B(0,n.toLowerCase()))B.b.B(r,n)}return r}}
A.fc.prototype={
$1(a){return t.I.a(a).b1(0,t.N,t.z)},
$S:33}
A.cX.prototype={
gaZ(){var s=this.d.i(0,"flashSuccess")
s=s==null?null:J.w(s)
return s==null?"":s},
gaL(){var s=this.d.i(0,"flashError")
s=s==null?null:J.w(s)
return s==null?"":s},
U(){var s,r,q,p=this
if(p.gaZ().length===0&&p.gaL().length===0)return A.e8("span",[],A.a3(t.N,t.X))
s=$.jS()
r=[]
if(p.gaZ().length!==0){q=$.jR()
r.push(A.r([A.bC(p.gaZ(),$.im())],q))}if(p.gaL().length!==0){q=$.jO()
r.push(A.r([A.bC(p.gaL(),$.im())],q))}return A.r(r,s)}}
A.d1.prototype={
U(){var s=null,r="100%",q="color.line",p="color.muted",o=A.a(s,s,s,s,s,new A.b("color.panel",s),s,s,s,s,s,s,s,A.ab(new A.b(q,s),"solid",1),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.bQ,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.W(r),s,s,s,s),n=A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.e,s,s,s,B.O,s,s,s,s,s,s,s,s,36,s,s,s,s,s,s,s,s,s,s,s,s,s,B.bV,s,s,1152,s,s,s,s,s,s,s,s,s,s,B.bZ,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.W(r),s,s,s,s),m=A.a(s,B.d,s,s,s,new A.f("rgba(16, 185, 129, 0.12)"),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.e,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.u,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,8,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s),l=t.L
l=A.a5([A.r([A.a5([A.r([A.jo(26)],m),A.r([A.N("Flint Dart",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,16,900,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.N("Full-Stack Dart Framework & Ecosystem",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,11,700,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],B.bF)],B.bm),A.bC("Build production backends, reactive Web UI, typed Dart/Flutter clients, AI agents, and native MCP servers in one unified Dart stack.",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,13,s,s,s,s,s,s,s,s,s,s,s,s,s,s,1.6,B.o,s,s,380,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],B.bE),this.aR("Flint Packages",A.n([B.eh,B.eu,B.ec,B.eg,B.ex,B.eB,B.eU],l)),this.aR("Updates & Resources",A.n([B.ej,B.et,B.fb,B.eL,B.f4],l)),this.aR("Community",A.n([B.eJ,B.f9,B.eA,B.ep,B.eC],l))],B.bu)
m=A.a(s,B.d,s,s,s,s,s,s,s,s,s,s,s,A.ab(new A.b(q,s),"solid",1),s,s,s,s,s,s,s,s,B.e,s,s,s,s,s,s,B.l,s,s,s,s,s,14,s,s,s,s,s,s,B.t,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.bP,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.W(r),s,s,s,s)
return A.r([A.r([l,A.r([A.N("Copyright 2026 Flint Dart. Maintained by Eulogia Technologies.",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.a5([A.N("v1.6.8",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,600,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.N("\u2022",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,10,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.N("MIT License",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,600,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.N("\u2022",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,10,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.N("Built with Dart",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,600,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],B.br)],m)],n)],o)},
aR(a,b){var s,r,q,p,o=null
t.gk.a(b)
s=[A.N(a,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b("color.text",o),o,o,o,o,B.j,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.x,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))]
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.cK)(b),++q){p=b[q]
s.push(A.an(p.b,B.f,new A.k(o,o,o,o,o,o,o,o,B.j,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,13,o,o,o,new A.b("color.muted",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),p.a,o))}return A.r(s,B.bg)}}
A.dt.prototype={
gbv(){var s,r
if(!J.R(this.d.i(0,"canWriteBlog"),!0)){s=t.cq.a(A.iD(["admin","contributor"],t.N))
r=B.z.gca()
s=r!=null&&s.C(0,r)}else s=!0
return s},
U(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="/",c="flintDartVersion",b="Fullstack",a="/fullstack",a0="/mcp",a1="/client",a2="/hardware",a3="Overview",a4="Features",a5="pub.dev \u2197",a6="Flint Dart \u2197",a7="color.line",a8="color.panel",a9="color.text",b0="color.muted",b1=A.ab(new A.b(a7,e),"solid",1),b2=A.i(18,!1),b3=A.a(e,e,e,e,e,new A.f("rgba(255, 255, 255, 0.9)"),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),b4=t.f
b3=A.a(e,e,e,e,new A.fn("blur("+b2+")"),new A.b(a8,e),e,e,b1,e,e,e,e,e,e,e,e,e,e,e,A.a(e,e,e,e,e,A.ee(A.n([A.ix(90,B.d2),B.Y],b4)),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,b3,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.e6,e,e,e,e,e,e,e,e,e,e,e,e,0,e,e,e,e,e,e,e,e,50)
s=f.gY()
r=s!=="ecosystem"
b1=f.d
b2=b1.i(0,c)
q="v"+A.z(b2==null?"1.6.8":b2)
if(s==="fullstack"){b2=b1.i(0,c)
q="v"+A.z(b2==null?"1.6.8":b2)
p=a
o=b
n=B.A}else if(s==="mcp"){b2=b1.i(0,"flintMcpVersion")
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
n=B.A}}b2=A.a(e,B.d,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.e,e,e,e,e,e,e,e,e,e,e,e,e,10,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,0,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)
l=A.a(e,B.d,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.e,e,e,e,e,e,e,e,e,e,e,e,e,12,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)
k=A.a0(new A.f("rgba(56, 189, 248, 0.34)"))
k=A.a(e,B.d,e,e,e,A.ee(A.n([A.ix(135,B.dj),new A.b(a8,e)],b4)),e,k,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,38,e,e,B.u,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new A.b("radius.md",e),e,e,e,e,e,new A.b("shadow.glow",e),e,e,e,e,e,e,e,e,e,e,38,e,e,e,e)
k=A.r([A.jo(30)],k)
b4=A.a(e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.i,e,e,e,e,e,e,e,e,e,e,e,e,2,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)
j=A.a(e,B.d,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.e,e,e,e,e,e,e,e,e,e,e,e,e,6,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)
i=A.N("Flint",A.a(e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new A.b(a9,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,15,800,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e))
h=A.a(e,e,e,e,e,new A.f("rgba(52, 211, 153, 0.12)"),e,A.a0(new A.f("rgba(52, 211, 153, 0.3)")),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.bO,e,999,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)
j=A.a5([i,A.r([A.N(q,B.bq)],h)],j)
b4=[A.an(e,[k,A.r([j,A.N(o,A.a(e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,r?n:new A.b(b0,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,11,800,e,e,e,e,e,e,e,e,e,e,0.3,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e))],b4)],l,p,e)]
if(r){l=A.a(e,B.d,e,e,e,new A.f("rgba(255, 255, 255, 0.05)"),e,A.a0(new A.b(a7,e)),e,e,e,e,e,e,e,e,e,new A.b(b0,e),e,e,e,e,B.n,e,e,e,e,e,e,e,e,e,e,11,700,4,e,e,e,e,A.a(e,e,e,e,e,new A.f("rgba(255, 255, 255, 0.1)"),e,e,e,e,e,e,e,e,e,e,e,new A.b(a9,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.bR,e,999,e,e,e,e,e,e,A.a(e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.k,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e)
b4.push(A.an(e,[A.ay(B.cp,e,12),A.N("Flint Dart",e)],l,d,e))}if(J.R(b1.i(0,"showGuideMenu"),!0))b4.push(f.cQ())
if(J.R(b1.i(0,"showApiMenu"),!0))b4.push(f.cs())
b1=A.a5(b4,b2)
s=f.gY()
if(s==="fullstack")g=A.n([f.u(a,a3),f.u("/fullstack#features",a4),f.u("/fullstack/guides","Guides"),f.u("/fullstack/api","API"),f.u("/fullstack/whats-new","What's New"),f.u("/fullstack/changelog","Changelog"),f.u(a0,"Flint MCP"),f.u(d,"Home \u2197")],t.Y)
else if(s==="mcp")g=A.n([f.u(a0,a3),f.u("/mcp#quickstart","Quick Start"),f.u("/mcp#oauth","OAuth 2.1"),f.u("/mcp#tools","Tools & OpenAPI"),f.u("https://pub.dev/packages/flint_mcp",a5),f.u(d,a6)],t.Y)
else if(s==="client")g=A.n([f.u(a1,a3),f.u("/client#features",a4),f.u("/client#caching","Caching"),f.u("/client#channels","Real-Time"),f.u("https://pub.dev/packages/flint_client",a5),f.u(d,a6)],t.Y)
else if(s==="ai")g=A.n([f.u("/ai",a3),f.u("/ai#agents","Agents"),f.u("/ai#tools","Tool Policies"),f.u("/ai#chat","Streaming"),f.u("https://pub.dev/packages/flint_ai",a5),f.u(d,a6)],t.Y)
else{b2=t.Y
g=s==="hardware"?A.n([f.u(a2,a3),f.u("/hardware#sensors","Sensors"),f.u("/hardware#statemachine","State Machine"),f.u("/hardware#wokwi","Wokwi Simulator"),f.u("https://pub.dev/packages/flint_hardware",a5),f.u(d,a6)],b2):A.n([f.u(a,b),f.u("/guides","Guides"),f.u("/api","API"),f.u(a0,"MCP"),f.u(a1,"Client"),f.u("/ai","AI"),f.u("/examples","Examples"),f.u("/blog","Blog")],b2)}b1=[A.r([b1,A.a5(g,A.a(e,B.d,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.n,e,e,e,e,e,e,e,e,e,e,e,e,6,e,e,e,e,e,e,e,e,e,e,A.a(e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)),f.cS()],B.ba)]
if(f.e)b1.push(f.cT())
if(f.f)b1.push(f.cP())
if(f.r)b1.push(f.cr())
return A.r(b1,b3)},
gY(){var s,r="ecosystem",q=this.d,p=q.i(0,"activePillar"),o=p==null?null:J.w(p)
if(o!=null&&o.length!==0)return o
q=q.i(0,"currentPath")
s=q==null?null:J.w(q)
if(s==null)s=""
if(s==="/examples"||B.c.L(s,"/examples/"))return r
if(B.c.L(s,"/fullstack")||B.c.L(s,"/guides")||B.c.L(s,"/api")||B.c.L(s,"/whats-new")||B.c.L(s,"/changelog")||B.c.L(s,"/ui"))return"fullstack"
if(B.c.L(s,"/client"))return"client"
if(B.c.L(s,"/mcp"))return"mcp"
if(B.c.L(s,"/ai"))return"ai"
if(B.c.L(s,"/hardware"))return"hardware"
return r},
cQ(){var s=null,r=A.aG(["aria-label",this.f?"Close guide navigation":"Open guide navigation"],t.N,t.X),q=A.a0(new A.f("rgba(52, 211, 153, 0.34)")),p=this.f,o=p?new A.f("rgba(52, 211, 153, 0.16)"):new A.b("color.panel",s)
q=A.a(s,B.d,s,s,s,o,s,q,s,s,s,s,s,s,s,s,s,new A.b("color.primary",s),s,s,B.bA,s,B.k,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.u,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.n,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,B.o,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s)
return A.aZ(A.ay(p?B.I:B.ac,s,17),B.f,q,new A.f1(this),r,B.v,B.w)},
cs(){var s=null,r=A.aG(["aria-label",this.r?"Close API navigation":"Open API navigation"],t.N,t.X),q=A.a0(new A.f("rgba(56, 189, 248, 0.34)")),p=this.r,o=p?new A.f("rgba(14, 165, 233, 0.18)"):new A.b("color.panel",s)
q=A.a(s,B.d,s,s,s,o,s,q,s,s,s,s,s,s,s,s,s,new A.b("color.accent",s),s,s,B.bx,s,B.k,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.u,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.n,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,B.o,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s)
return A.aZ(A.ay(p?B.I:B.ab,s,17),B.f,q,new A.eW(this),r,B.v,B.w)},
u(a,b){var s=null,r=A.a(s,s,s,s,s,new A.f("rgba(255, 255, 255, 0.06)"),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return A.an(b,B.f,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.a7(0,0,3,new A.f("rgba(56, 189, 248, 0.28)")),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,13,700,s,s,s,s,s,r,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.bU,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,new A.aB("all 160ms ease"),s,s,s,s,s,s,s),a,s)},
cS(){var s,r,q,p=this,o=null,n="radius.md",m="rgba(52, 211, 153, 0.34)",l="rgba(52, 211, 153, 0.1)",k="color.primary",j="auth.user",i=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,o,o,o,o,o,o,10,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),h=[]
if(p.gbv())h.push(A.an("Write",B.f,A.a(o,o,o,o,o,new A.f(l),o,A.a0(new A.f(m)),o,o,o,o,o,o,o,o,o,new A.b(k,o),o,o,o,o,B.n,o,o,o,o,o,o,o,o,o,o,13,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.k,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,B.B,o,new A.b(n,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),"/blog/write",o))
h.push(p.dg())
s=p.d
if(J.R(s.i(0,"isAuthenticated"),!0)||B.z.gbg()!=null){r=A.a(o,B.d,o,o,o,new A.f(l),o,A.a0(new A.f(m)),o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.n,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,B.a8,o,new A.b("radius.pill",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
q=A.r(B.f,A.a(o,o,o,o,o,new A.f("#6ee7b7"),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,9999,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o))
s=s.i(0,"currentUserLabel")
s=s==null?o:J.w(s)
if(s==null){s=B.F.bf(j).i(0,"name")
s=s==null?o:J.w(s)}if(s==null){s=B.F.bf(j).i(0,"email")
s=s==null?o:J.w(s)}if(s==null)s="Signed in"
h.push(A.r([q,A.N(s,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b(k,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))],r))}h.push(A.an("GitHub",B.f,A.a(o,o,o,o,o,new A.f("rgba(2, 132, 199, 0.08)"),o,A.a0(new A.f("rgba(2, 132, 199, 0.28)")),o,o,o,o,o,o,o,o,o,new A.b("color.accent",o),o,o,B.by,o,o,o,o,o,o,o,o,o,o,o,o,13,800,o,o,o,o,o,A.a(o,o,o,o,o,new A.f("rgba(2, 132, 199, 0.14)"),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.B,o,new A.b(n,o),o,o,o,o,o,o,o,o,o,o,o,o,o,new A.aB("all 160ms ease"),o,o,o,o,o,o,o),"https://github.com/flint-dart/flint_dart","_blank"))
h.push(A.aZ("Menu",B.f,A.a(o,o,o,o,o,new A.b("color.panel",o),o,A.a0(new A.f("rgba(51, 65, 85, 0.95)")),o,o,o,o,o,o,o,o,o,new A.b("color.muted",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.n,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,56,o,o,o,o,o,o,o,B.a8,o,new A.b(n,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),new A.f3(p),B.a,B.v,B.w))
return A.a5(h,i)},
bO(a){return new A.bA($.hF().a,new A.f9(a),null,t.ch)},
dg(){return this.bO(!1)},
cT(){var s,r,q,p=this,o=null,n="/fullstack",m="Overview",l="Features",k="Examples",j="/",i="Flint Dart Home",h="/mcp",g="Flint MCP",f="/client",e="Client SDK",d="/ai",c="AI Engine",b="/questions",a="Questions",a0="pub.dev Package",a1="Fullstack Framework",a2="radius.md",a3="color.panel",a4="color.muted",a5="color.line",a6=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.S,o,o,0,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,100),a7=A.e8("button",B.f,A.aG(["type","button","aria-label","Close navigation","onClick",new A.f6(p),"style",B.P],t.N,t.X)),a8=A.a0(new A.f("rgba(71, 85, 105, 0.8)")),a9=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.a7(18,44,-28,new A.f("rgba(15, 23, 42, 0.22)")),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
a9=A.a(o,o,o,o,o,new A.b(a3,o),o,a8,o,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.a7(18,54,-24,new A.f("rgba(0, 0, 0, 0.58)")),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,a9,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bM,B.R,new A.b(a2,o),o,12,o,o,o,o,o,o,o,o,o,12,o,o,o,o,new A.W("min(360px, calc(100% - 24px))"),o,o,o,o)
a8=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,o,o,o,o,o,o,12,o,o,o,o,o,o,B.t,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
s=A.N("Navigation",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b("color.text",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,14,900,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))
r=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
a8=A.a5([s,A.a5([p.bO(!0),A.aZ("Close",B.f,A.a(o,o,o,o,o,new A.b(a3,o),o,A.a0(new A.f("rgba(51, 65, 85, 0.95)")),o,o,o,o,o,o,o,o,o,new A.b(a4,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,58,o,o,o,o,o,o,o,B.bT,o,new A.b(a2,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),new A.f7(p),B.a,B.v,B.w)],r)],a8)
r=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.i,o,o,o,o,o,o,o,o,o,o,o,o,6,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bN,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
s=[]
if(p.gY()==="fullstack")B.b.H(s,[A.N("FLINT FULLSTACK",B.bl),p.l(n,m),p.l("/fullstack#features",l),p.l("/fullstack/guides","Guides"),p.l("/fullstack/api","API Reference"),p.l("/fullstack/whats-new","What's New"),p.l("/fullstack/changelog","Changelog"),p.l("/fullstack/examples",k),A.r(B.f,A.a(o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.C,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),A.N("PACKAGES",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b(a4,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,11,800,o,o,o,o,o,o,o,o,o,o,0.5,o,o,o,B.x,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(j,i),p.l(h,g),p.l(f,e),p.l(d,c),p.l("/blog","Blog"),p.l(b,a)])
else if(p.gY()==="mcp")B.b.H(s,[A.N("FLINT MCP SERVER",B.bs),p.l(h,m),p.l("/mcp#quickstart","Quick Start"),p.l("/mcp#oauth","OAuth 2.1 & PKCE"),p.l("/mcp#tools","Tools & OpenAPI Actions"),p.l("https://pub.dev/packages/flint_mcp",a0),A.r(B.f,A.a(o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.C,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(j,i),p.l(n,a1),p.l(f,e),p.l(d,c)])
else if(p.gY()==="client")B.b.H(s,[A.N("FLINT CLIENT SDK",B.be),p.l(f,m),p.l("/client#features",l),p.l("/client#caching","Caching"),p.l("/client#channels","Real-Time Channels"),p.l("https://pub.dev/packages/flint_client",a0),A.r(B.f,A.a(o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.C,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(j,i),p.l(n,a1),p.l(h,g),p.l(d,c)])
else if(p.gY()==="ai")B.b.H(s,[A.N("FLINT AI ENGINE",B.bj),p.l(d,m),p.l("/ai#agents","Agents & Workflows"),p.l("/ai#tools","Tool Policies"),p.l("/ai#chat","Streaming Chat"),p.l("https://pub.dev/packages/flint_ai",a0),A.r(B.f,A.a(o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.C,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(j,i),p.l(n,a1),p.l(h,g),p.l(f,e)])
else if(p.gY()==="hardware")B.b.H(s,[A.N("FLINT HARDWARE (R&D)",B.bi),p.l("/hardware",m),p.l("/hardware#sensors","Sensors & IMU"),p.l("/hardware#statemachine","State Machine"),p.l("/hardware#wokwi","Wokwi Simulator"),p.l("https://pub.dev/packages/flint_hardware",a0),A.r(B.f,A.a(o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.C,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(j,i),p.l(n,a1),p.l(h,g),p.l(f,e),p.l(d,c)])
else{q=[p.l(j,"Flint Dart"),p.l(n,"Fullstack"),p.l("/guides","Guides"),p.l("/api","API"),p.l(h,"MCP"),p.l(f,"Client"),p.l(d,"AI"),p.l("/examples",k),p.l("/blog","Blog"),p.l(b,a)]
if(p.gbv())q.push(p.l("/blog/write","Write Blog Post"))
B.b.H(s,q)}return A.r([a7,A.r([a8,A.r(s,r)],a9)],a6)},
cP(){var s,r,q=null,p="radius.md",o="color.panel",n=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.n,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,B.S,q,q,0,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,100),m=t.N,l=A.e8("button",B.f,A.aG(["type","button","aria-label","Close guide navigation","onClick",new A.eZ(this),"style",B.P],m,t.X)),k=A.a0(new A.f("rgba(71, 85, 105, 0.8)")),j=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a7(18,44,-28,new A.f("rgba(15, 23, 42, 0.22)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
j=A.a(q,q,q,q,q,new A.b(o,q),q,k,q,q,q,q,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a7(18,54,-24,new A.f("rgba(0, 0, 0, 0.58)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,q,q,j,q,q,q,new A.W("calc(100vh - 104px)"),q,q,q,q,q,q,q,B.al,q,q,q,B.o,B.R,new A.b(p,q),q,16,q,q,q,q,q,q,q,q,q,82,q,q,q,q,q,q,q,q,q)
k=A.a(q,B.d,q,q,q,q,q,q,A.ab(new A.f("rgba(30, 41, 59, 1)"),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,B.t,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.m(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a(q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a5([A.ay(B.ac,B.H,16),A.N("Guides",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,14,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],s)
r=A.a(q,B.d,q,q,q,new A.b(o,q),q,A.a0(new A.f("rgba(51, 65, 85, 0.95)")),q,q,q,q,q,q,q,q,q,new A.b("color.muted",q),q,q,q,q,B.k,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,B.u,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.o,q,new A.b(p,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,q,q)
k=A.a5([s,A.aZ(A.ay(B.I,q,16),B.f,r,new A.f_(this),B.dX,B.v,B.w)],k)
r=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.m(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=this.d.i(0,"initialSection")
s=s==null?q:J.w(s)
if(s==null)s="introduction"
m=A.a3(m,t.y)
if(B.b.C(B.de,s))m.j(0,"start",!0)
if(B.b.C(B.dm,s))m.j(0,"routing",!0)
if(B.b.C(B.di,s))m.j(0,"middleware",!0)
if(B.b.C(B.d3,s))m.j(0,"auth",!0)
if(B.b.C(B.cR,s))m.j(0,"data",!0)
if(B.b.C(B.d4,s))m.j(0,"ui",!0)
if(B.b.C(B.cS,s))m.j(0,"background",!0)
if(B.b.C(B.cY,s))m.j(0,"reference",!0)
return A.r([l,A.r([k,A.r([new A.d4(s,!0,m,q)],r)],j)],n)},
cr(){var s,r,q=null,p="radius.md",o="color.panel",n=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.n,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,B.S,q,q,0,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,100),m=A.e8("button",B.f,A.aG(["type","button","aria-label","Close API navigation","onClick",new A.eT(this),"style",B.P],t.N,t.X)),l=A.a0(new A.f("rgba(71, 85, 105, 0.8)")),k=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a7(18,44,-28,new A.f("rgba(15, 23, 42, 0.22)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
k=A.a(q,q,q,q,q,new A.b(o,q),q,l,q,q,q,q,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a7(18,54,-24,new A.f("rgba(0, 0, 0, 0.58)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,q,q,k,q,q,q,new A.W("calc(100vh - 104px)"),q,q,q,q,q,q,q,B.al,q,q,q,B.o,B.R,new A.b(p,q),q,16,q,q,q,q,q,q,q,q,q,82,q,q,q,q,q,q,q,q,q)
l=A.a(q,B.d,q,q,q,q,q,q,A.ab(new A.f("rgba(30, 41, 59, 1)"),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,B.t,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.m(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a(q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a5([A.ay(B.ab,B.L,16),A.N("API",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,14,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],s)
r=A.a(q,B.d,q,q,q,new A.b(o,q),q,A.a0(new A.f("rgba(51, 65, 85, 0.95)")),q,q,q,q,q,q,q,q,q,new A.b("color.muted",q),q,q,q,q,B.k,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,B.u,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.o,q,new A.b(p,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,q,q)
l=A.a5([s,A.aZ(A.ay(B.I,q,16),B.f,r,new A.eU(this),B.dW,B.v,B.w)],l)
r=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.m(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=this.d.i(0,"initialSection")
s=s==null?q:J.w(s)
return A.r([m,A.r([l,A.r([new A.cL(s==null?"flint-class":s,!0,q)],r)],k)],n)},
l(a,b){var s=null
return A.an(b,B.f,A.a(s,s,s,s,s,new A.b("color.panel",s),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,B.j,s,s,s,s,s,s,s,s,s,s,14,800,s,s,s,s,s,A.a(s,s,s,s,s,new A.f("rgba(255, 255, 255, 0.07)"),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.bG,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),a,s)}}
A.f1.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.O(new A.f0(s))},
$S:1}
A.f0.prototype={
$0(){var s=this.a
s.e=!1
s.f=!s.f},
$S:0}
A.eW.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.O(new A.eV(s))},
$S:1}
A.eV.prototype={
$0(){var s=this.a
s.f=s.e=!1
s.r=!s.r},
$S:0}
A.f3.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.O(new A.f2(s))},
$S:1}
A.f2.prototype={
$0(){var s=this.a
s.r=s.f=!1
s.e=!0},
$S:0}
A.f9.prototype={
$1(a){var s=null,r=t.W.a(a)===B.q,q=r?"Switch to light mode":"Switch to dark mode",p=A.aG(["aria-label",q,"title",q],t.N,t.X),o=this.a,n=o?B.y:38,m=o?B.a6:B.o,l=A.a0(new A.b("color.line",s)),k=o?8:s
n=A.a(s,B.d,s,s,s,new A.b("color.panel",s),s,l,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,B.k,s,s,s,s,s,s,s,s,s,s,s,s,k,s,s,s,38,A.a(s,s,s,s,s,new A.b("color.panelStrong",s),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.primary",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,B.u,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,m,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,new A.aB("all 160ms ease"),s,s,n,s,s,s,s)
m=[A.ay(r?B.cl:B.cn,s,17)]
if(o){o=r?"Light mode":"Dark mode"
m.push(A.N(o,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)))}return A.aZ(s,m,n,new A.f8(),p,B.v,B.w)},
$S:34}
A.f8.prototype={
$1(a){var s,r,q,p
A.ai(a)
s=$.hF()
r=s.a
q=r.a===B.q?B.D:B.q
r.a=r.$ti.c.a(q)
r.c8()
p=s.c
if(s.b!=null&&p!=null&&p.length!==0)A.e(A.e(v.G.window).localStorage).setItem(p,q.c)
s.br(q)
return q},
$S:1}
A.f6.prototype={
$1(a){var s=this.a
return s.O(new A.f5(s))},
$S:2}
A.f5.prototype={
$0(){return this.a.e=!1},
$S:0}
A.f7.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.O(new A.f4(s))},
$S:1}
A.f4.prototype={
$0(){return this.a.e=!1},
$S:0}
A.eZ.prototype={
$1(a){var s=this.a
return s.O(new A.eY(s))},
$S:2}
A.eY.prototype={
$0(){return this.a.f=!1},
$S:0}
A.f_.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.O(new A.eX(s))},
$S:1}
A.eX.prototype={
$0(){return this.a.f=!1},
$S:0}
A.eT.prototype={
$1(a){var s=this.a
return s.O(new A.eS(s))},
$S:2}
A.eS.prototype={
$0(){return this.a.r=!1},
$S:0}
A.eU.prototype={
$1(a){var s
A.ai(a)
s=this.a
return s.O(new A.eR(s))},
$S:1}
A.eR.prototype={
$0(){return this.a.r=!1},
$S:0}
A.ch.prototype={
aD(a){t.D.a(a)
this.sdL(a.y)
this.z=a.z},
U(){var s=$.jQ(),r=this.y
return A.r([new A.dt(r,null),new A.cX(r,null),A.r([this.z],B.bc),new A.d1(null)],s)},
sdL(a){this.y=t.P.a(a)}}
A.hI.prototype={}
A.fE.prototype={}
A.cr.prototype={$ikw:1}
A.fF.prototype={
$1(a){return this.a.$1(A.e(a))},
$S:8}
A.hu.prototype={
$1(a){return new A.by(t.P.a(a),null)},
$S:35};(function aliases(){var s=J.aQ.prototype
s.cn=s.k
s=A.d.prototype
s.bn=s.bh
s=A.V.prototype
s.cm=s.b9
s.cl=s.b0})();(function installTearOffs(){var s=hunkHelpers._static_1,r=hunkHelpers._static_0,q=hunkHelpers._instance_0u,p=hunkHelpers.installStaticTearOff
s(A,"m0","kH",6)
s(A,"m1","kI",6)
s(A,"m2","kJ",6)
r(A,"jn","lS",0)
s(A,"m7","lc",12)
q(A.V.prototype,"gb7","a7",0)
q(A.X.prototype,"gb7","a7",0)
s(A,"ib","mv",37)
q(A.bA.prototype,"gb7","a7",0)
s(A,"jx","lk",38)
p(A,"mt",1,null,["$2$unitlessNumber","$1"],["i",function(a){return A.i(a,!1)}],25,0)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.p,null)
q(A.p,[A.hM,J.d8,A.cf,J.aY,A.d,A.bP,A.G,A.aM,A.J,A.A,A.fg,A.az,A.c6,A.cm,A.cn,A.ag,A.ck,A.aK,A.bR,A.bf,A.aR,A.fu,A.fa,A.bT,A.cB,A.eN,A.c5,A.b7,A.c4,A.bY,A.cv,A.dT,A.dF,A.e3,A.aA,A.dY,A.fY,A.fW,A.dU,A.aa,A.as,A.dW,A.bd,A.T,A.dV,A.dE,A.e1,A.fw,A.e0,A.cu,A.cS,A.cU,A.fT,A.fD,A.du,A.ci,A.fG,A.eC,A.v,A.a8,A.e4,A.bB,A.cW,A.ec,A.ep,A.cp,A.dR,A.x,A.bU,A.cZ,A.cs,A.dC,A.bN,A.f,A.k,A.d2,A.ed,A.d3,A.ac,A.dL,A.b,A.d_,A.eB,A.a2,A.aH,A.fd,A.m,A.W,A.ak,A.a7,A.ao,A.fn,A.d0,A.ef,A.ff,A.em,A.dv,A.fs,A.eo,A.ft,A.aB,A.hT,A.at,A.K,A.eA,A.hI,A.cr])
q(J.d8,[J.da,J.bW,J.c_,J.bZ,J.c0,J.bX,J.b5])
q(J.c_,[J.aQ,J.B,A.bw,A.c9])
q(J.aQ,[J.dw,J.bb,J.aP])
r(J.d9,A.cf)
r(J.eI,J.B)
q(J.bX,[J.bV,J.db])
q(A.d,[A.bE,A.o,A.a4,A.ad,A.bc,A.ct,A.dS,A.e2,A.bH])
r(A.b_,A.bE)
r(A.cq,A.b_)
q(A.G,[A.b0,A.aF,A.dZ])
q(A.aM,[A.cR,A.eh,A.cQ,A.dJ,A.ho,A.hq,A.fA,A.fz,A.h1,A.fP,A.fl,A.fy,A.eP,A.ev,A.ew,A.er,A.es,A.eu,A.hw,A.hs,A.ht,A.hB,A.hC,A.h9,A.ha,A.hb,A.hc,A.hd,A.hh,A.hi,A.h5,A.h6,A.fj,A.fo,A.fp,A.fe,A.hx,A.hy,A.en,A.fq,A.fr,A.eH,A.eF,A.eG,A.fc,A.f1,A.eW,A.f3,A.f9,A.f8,A.f6,A.f7,A.eZ,A.f_,A.eT,A.eU,A.fF,A.hu])
q(A.cR,[A.ei,A.el,A.eJ,A.hp,A.h2,A.he,A.fQ,A.eQ,A.fU,A.eq,A.hk,A.h0,A.eg])
q(A.J,[A.de,A.aI,A.dc,A.dO,A.dB,A.dX,A.c1,A.cO,A.aE,A.cl,A.dN,A.ba,A.cT])
r(A.bD,A.A)
r(A.bQ,A.bD)
q(A.o,[A.Y,A.b6,A.eO,A.H])
q(A.Y,[A.cj,A.M,A.e_])
r(A.b2,A.a4)
q(A.aK,[A.bF,A.bG])
r(A.j,A.bF)
r(A.C,A.bG)
r(A.u,A.bR)
q(A.aR,[A.bS,A.cA])
r(A.bt,A.bS)
r(A.cb,A.aI)
q(A.dJ,[A.dD,A.br])
q(A.c9,[A.dj,A.bx])
q(A.bx,[A.cw,A.cy])
r(A.cx,A.cw)
r(A.c7,A.cx)
r(A.cz,A.cy)
r(A.c8,A.cz)
q(A.c7,[A.dk,A.dl])
q(A.c8,[A.dm,A.dn,A.dp,A.dq,A.dr,A.ca,A.ds])
r(A.cC,A.dX)
q(A.cQ,[A.fB,A.fC,A.fX,A.fH,A.fL,A.fK,A.fJ,A.fI,A.fO,A.fN,A.fM,A.fm,A.fx,A.h8,A.ez,A.et,A.ey,A.ex,A.hj,A.fk,A.fi,A.eE,A.f0,A.eV,A.f2,A.f5,A.f4,A.eY,A.eX,A.eS,A.eR])
r(A.co,A.dW)
r(A.bg,A.cA)
r(A.dd,A.c1)
r(A.eK,A.cS)
q(A.cU,[A.eM,A.eL])
r(A.fS,A.fT)
q(A.aE,[A.cd,A.d7])
q(A.x,[A.V,A.aN,A.b4,A.a1,A.b3])
q(A.V,[A.X,A.cX,A.dt])
q(A.X,[A.bA,A.cL,A.d4,A.by,A.d1,A.ch])
r(A.dQ,A.bN)
r(A.dh,A.dQ)
q(A.fD,[A.aD,A.al,A.b1,A.cY,A.ea,A.c2,A.cc,A.dM,A.ek,A.bO])
q(A.a1,[A.bs,A.fh,A.d5,A.bu,A.d6,A.df,A.dA])
r(A.fE,A.dE)
s(A.bD,A.ck)
s(A.cw,A.A)
s(A.cx,A.ag)
s(A.cy,A.A)
s(A.cz,A.ag)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{h:"int",E:"double",bo:"num",c:"String",P:"bool",a8:"Null",y:"List",p:"Object",S:"Map",L:"JSObject"},mangledNames:{},types:["~()","~(p)","~(@)","P(v<c,p?>)","c(v<c,p?>)","P(c)","~(~())","a8(L)","~(L)","v<c,@>(@,@)","~(p?,p?)","P(x)","@(@)","a8(@)","a8()","a8(p,aS)","a8(~())","@(@,c)","P(c?)","~(c,p?)","c(v<c,k>)","c(v<al,k>)","c(v<aD,k>)","ax<~>(bU,h)","ax<~>()","c(p?{unitlessNumber:P})","@(c)","c(a2)","c(ao)","c(aB)","a1(K)","P(+(c,c))","a8(@,aS)","S<c,@>(S<@,@>)","bs(al)","by(S<c,@>)","~(h,@)","x(p?)","c(p)","c(c?)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.j&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.C&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.l0(v.typeUniverse,JSON.parse('{"dw":"aQ","bb":"aQ","aP":"aQ","mD":"bw","da":{"P":[],"F":[]},"bW":{"F":[]},"c_":{"L":[]},"aQ":{"L":[]},"B":{"y":["1"],"o":["1"],"L":[],"d":["1"]},"d9":{"cf":[]},"eI":{"B":["1"],"y":["1"],"o":["1"],"L":[],"d":["1"]},"aY":{"Q":["1"]},"bX":{"E":[],"bo":[]},"bV":{"E":[],"h":[],"bo":[],"F":[]},"db":{"E":[],"bo":[],"F":[]},"b5":{"c":[],"fb":[],"F":[]},"bE":{"d":["2"]},"bP":{"Q":["2"]},"b_":{"bE":["1","2"],"d":["2"],"d.E":"2"},"cq":{"b_":["1","2"],"bE":["1","2"],"o":["2"],"d":["2"],"d.E":"2"},"b0":{"G":["3","4"],"S":["3","4"],"G.K":"3","G.V":"4"},"de":{"J":[]},"bQ":{"A":["h"],"ck":["h"],"y":["h"],"o":["h"],"d":["h"],"A.E":"h"},"o":{"d":["1"]},"Y":{"o":["1"],"d":["1"]},"cj":{"Y":["1"],"o":["1"],"d":["1"],"d.E":"1","Y.E":"1"},"az":{"Q":["1"]},"a4":{"d":["2"],"d.E":"2"},"b2":{"a4":["1","2"],"o":["2"],"d":["2"],"d.E":"2"},"c6":{"Q":["2"]},"M":{"Y":["2"],"o":["2"],"d":["2"],"d.E":"2","Y.E":"2"},"ad":{"d":["1"],"d.E":"1"},"cm":{"Q":["1"]},"bc":{"d":["1"],"d.E":"1"},"cn":{"Q":["1"]},"bD":{"A":["1"],"ck":["1"],"y":["1"],"o":["1"],"d":["1"]},"j":{"bF":[],"aK":[]},"C":{"bG":[],"aK":[]},"bR":{"S":["1","2"]},"u":{"bR":["1","2"],"S":["1","2"]},"ct":{"d":["1"],"d.E":"1"},"bf":{"Q":["1"]},"bS":{"aR":["1"],"cg":["1"],"o":["1"],"d":["1"]},"bt":{"bS":["1"],"aR":["1"],"cg":["1"],"o":["1"],"d":["1"]},"cb":{"aI":[],"J":[]},"dc":{"J":[]},"dO":{"J":[]},"cB":{"aS":[]},"aM":{"aO":[]},"cQ":{"aO":[]},"cR":{"aO":[]},"dJ":{"aO":[]},"dD":{"aO":[]},"br":{"aO":[]},"dB":{"J":[]},"aF":{"G":["1","2"],"iB":["1","2"],"S":["1","2"],"G.K":"1","G.V":"2"},"b6":{"o":["1"],"d":["1"],"d.E":"1"},"c5":{"Q":["1"]},"eO":{"o":["1"],"d":["1"],"d.E":"1"},"b7":{"Q":["1"]},"H":{"o":["v<1,2>"],"d":["v<1,2>"],"d.E":"v<1,2>"},"c4":{"Q":["v<1,2>"]},"bF":{"aK":[]},"bG":{"aK":[]},"bY":{"kt":[],"fb":[]},"cv":{"ce":[],"bv":[]},"dS":{"d":["ce"],"d.E":"ce"},"dT":{"Q":["ce"]},"dF":{"bv":[]},"e2":{"d":["bv"],"d.E":"bv"},"e3":{"Q":["bv"]},"bw":{"L":[],"F":[]},"c9":{"L":[]},"dj":{"L":[],"F":[]},"bx":{"am":["1"],"L":[]},"c7":{"A":["E"],"y":["E"],"am":["E"],"o":["E"],"L":[],"d":["E"],"ag":["E"]},"c8":{"A":["h"],"y":["h"],"am":["h"],"o":["h"],"L":[],"d":["h"],"ag":["h"]},"dk":{"A":["E"],"y":["E"],"am":["E"],"o":["E"],"L":[],"d":["E"],"ag":["E"],"F":[],"A.E":"E"},"dl":{"A":["E"],"y":["E"],"am":["E"],"o":["E"],"L":[],"d":["E"],"ag":["E"],"F":[],"A.E":"E"},"dm":{"A":["h"],"y":["h"],"am":["h"],"o":["h"],"L":[],"d":["h"],"ag":["h"],"F":[],"A.E":"h"},"dn":{"A":["h"],"y":["h"],"am":["h"],"o":["h"],"L":[],"d":["h"],"ag":["h"],"F":[],"A.E":"h"},"dp":{"A":["h"],"y":["h"],"am":["h"],"o":["h"],"L":[],"d":["h"],"ag":["h"],"F":[],"A.E":"h"},"dq":{"A":["h"],"y":["h"],"am":["h"],"o":["h"],"L":[],"d":["h"],"ag":["h"],"F":[],"A.E":"h"},"dr":{"A":["h"],"y":["h"],"am":["h"],"o":["h"],"L":[],"d":["h"],"ag":["h"],"F":[],"A.E":"h"},"ca":{"A":["h"],"y":["h"],"am":["h"],"o":["h"],"L":[],"d":["h"],"ag":["h"],"F":[],"A.E":"h"},"ds":{"A":["h"],"y":["h"],"am":["h"],"o":["h"],"L":[],"d":["h"],"ag":["h"],"F":[],"A.E":"h"},"dX":{"J":[]},"cC":{"aI":[],"J":[]},"aa":{"Q":["1"]},"bH":{"d":["1"],"d.E":"1"},"as":{"J":[]},"co":{"dW":["1"]},"T":{"ax":["1"]},"bg":{"aR":["1"],"iC":["1"],"cg":["1"],"o":["1"],"d":["1"]},"cu":{"Q":["1"]},"A":{"y":["1"],"o":["1"],"d":["1"]},"G":{"S":["1","2"]},"aR":{"cg":["1"],"o":["1"],"d":["1"]},"cA":{"aR":["1"],"cg":["1"],"o":["1"],"d":["1"]},"dZ":{"G":["c","@"],"S":["c","@"],"G.K":"c","G.V":"@"},"e_":{"Y":["c"],"o":["c"],"d":["c"],"d.E":"c","Y.E":"c"},"c1":{"J":[]},"dd":{"J":[]},"E":{"bo":[]},"h":{"bo":[]},"y":{"o":["1"],"d":["1"]},"ce":{"bv":[]},"c":{"fb":[]},"cO":{"J":[]},"aI":{"J":[]},"aE":{"J":[]},"cd":{"J":[]},"d7":{"J":[]},"cl":{"J":[]},"dN":{"J":[]},"ba":{"J":[]},"cT":{"J":[]},"du":{"J":[]},"ci":{"J":[]},"e4":{"aS":[]},"bB":{"kx":[]},"V":{"x":[]},"X":{"V":[],"x":[]},"a1":{"x":[]},"aN":{"x":[]},"b4":{"x":[]},"b3":{"x":[]},"bA":{"X":["@"],"V":[],"x":[],"X.0":"@"},"dh":{"bN":[]},"dQ":{"bN":[]},"bs":{"x":[]},"fh":{"x":[]},"d5":{"x":[]},"bu":{"x":[]},"d6":{"x":[]},"df":{"x":[]},"dA":{"x":[]},"cL":{"X":["@"],"V":[],"x":[],"X.0":"@"},"d4":{"X":["@"],"V":[],"x":[],"X.0":"@"},"by":{"X":["@"],"V":[],"x":[],"X.0":"@"},"cX":{"V":[],"x":[]},"d1":{"X":["@"],"V":[],"x":[],"X.0":"@"},"dt":{"V":[],"x":[]},"ch":{"X":["@"],"V":[],"x":[],"X.0":"@"},"fE":{"dE":["1"]},"cr":{"kw":["1"]},"kh":{"y":["h"],"o":["h"],"d":["h"]},"kF":{"y":["h"],"o":["h"],"d":["h"]},"kE":{"y":["h"],"o":["h"],"d":["h"]},"kf":{"y":["h"],"o":["h"],"d":["h"]},"kC":{"y":["h"],"o":["h"],"d":["h"]},"kg":{"y":["h"],"o":["h"],"d":["h"]},"kD":{"y":["h"],"o":["h"],"d":["h"]},"kd":{"y":["E"],"o":["E"],"d":["E"]},"ke":{"y":["E"],"o":["E"],"d":["E"]}}'))
A.l_(v.typeUniverse,JSON.parse('{"bD":1,"bx":1,"cA":1,"cS":2,"cU":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.ae
return{n:s("as"),E:s("aD"),e8:s("bQ"),J:s("u<c,p?>"),R:s("bt<c>"),x:s("k"),V:s("o<@>"),C:s("J"),dH:s("V"),ex:s("V(S<c,@>)"),w:s("x"),W:s("al"),Z:s("aO"),fd:s("K"),c:s("d<@>"),Y:s("B<x>"),l:s("B<K>"),eO:s("B<L>"),q:s("B<a2>"),f:s("B<p>"),L:s("B<+(c,c)>"),s:s("B<c>"),O:s("B<aH>"),r:s("B<@>"),dC:s("B<h>"),d4:s("B<c?>"),T:s("bW"),m:s("L"),g:s("aP"),aU:s("am<@>"),fo:s("a2"),U:s("y<x>"),p:s("y<S<c,@>>"),gk:s("y<+(c,c)>"),dy:s("y<c>"),b:s("y<@>"),ah:s("v<aD,k>"),ce:s("v<al,k>"),dv:s("v<c,k>"),t:s("v<c,@>"),d:s("v<c,p?>"),A:s("S<c,cp>"),P:s("S<c,@>"),I:s("S<@,@>"),G:s("S<c,p?>"),a:s("a8"),K:s("p"),gT:s("mE"),bQ:s("+()"),fz:s("+(c,c)"),g4:s("+(c,c,y<+(c,c)>?)"),cz:s("ce"),cq:s("cg<c>"),D:s("ch"),j:s("aS"),ch:s("bA<al>"),eh:s("X<@>"),N:s("c"),dl:s("ao"),bc:s("aB"),dm:s("F"),eK:s("aI"),ak:s("bb"),B:s("ad<c>"),cp:s("co<cs>"),k:s("cp"),bJ:s("T<cs>"),_:s("T<@>"),fJ:s("T<h>"),fl:s("T<V(S<c,@>)?>"),y:s("P"),al:s("P(p)"),h:s("P(c)"),i:s("E"),z:s("@"),fO:s("@()"),v:s("@(p)"),Q:s("@(p,aS)"),S:s("h"),eH:s("ax<a8>?"),an:s("L?"),bM:s("y<@>?"),X:s("p?"),dk:s("c?"),F:s("bd<@,@>?"),e:s("e0?"),u:s("P?"),cD:s("E?"),h6:s("h?"),cg:s("bo?"),g5:s("~()?"),bX:s("~(L)?"),o:s("bo"),H:s("~"),M:s("~()"),cA:s("~(c,@)"),as:s("~(h,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.cL=J.d8.prototype
B.b=J.B.prototype
B.r=J.bV.prototype
B.ad=J.bX.prototype
B.c=J.b5.prototype
B.cM=J.aP.prototype
B.cN=J.c_.prototype
B.am=J.dw.prototype
B.U=J.bb.prototype
B.d=new A.ea(2,"center")
B.m=new A.f("transparent")
B.an=new A.ak(1,B.m,"solid")
B.aH=new A.f("rgba(0, 0, 0, 0)")
B.ao=new A.ak(0,B.aH,"solid")
B.as=new A.aD(1024,2,"lg")
B.at=new A.aD(1280,3,"xl")
B.au=new A.aD(640,0,"sm")
B.av=new A.aD(768,1,"md")
B.h3=new A.bO(0,"solid")
B.w=new A.bO(2,"outline")
B.aw=new A.bO(3,"ghost")
B.F=new A.dh()
B.z=new A.ec()
B.ax=new A.ef()
B.l=new A.eo()
B.V=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.ay=function() {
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
B.aD=function(getTagFallback) {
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
B.az=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.aC=function(hooks) {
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
B.aB=function(hooks) {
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
B.aA=function(hooks) {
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

B.E=new A.eK()
B.aE=new A.du()
B.aF=new A.ff()
B.K=new A.fg()
B.X=new A.fs()
B.p=new A.fw()
B.G=new A.e4()
B.A=new A.f("#34d399")
B.Y=new A.f("rgba(5, 7, 13, 0.94)")
B.Z=new A.f("#f97316")
B.H=new A.f("#a7f3d0")
B.L=new A.f("#bae6fd")
B.a2=new A.f("#a78bfa")
B.M=new A.f("#38bdf8")
B.a3=new A.f("#10b981")
B.b8=new A.ek(2,"md")
B.b9=new A.em("pointer")
B.bI=new A.m(14,20,14,20)
B.J=new A.W("100%")
B.e=new A.b1("flex",3,"flex")
B.t=new A.c2("space-between",5,"between")
B.bJ=new A.m(14,36,14,36)
B.bw=new A.k(B.bJ,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bK=new A.m(14,56,14,56)
B.bf=new A.k(B.bK,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bL=new A.m(14,80,14,80)
B.bd=new A.k(B.bL,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.ba=new A.k(B.bI,null,B.J,null,null,B.J,null,null,B.e,16,B.d,null,B.t,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.bw,B.bf,B.bd,null)
B.bb=new A.k(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.O=new A.cY("column",2,"column")
B.bc=new A.k(null,null,B.J,null,null,null,null,null,B.e,null,B.d,null,null,null,B.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.x=new A.m(null,null,4,null)
B.be=new A.k(null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.M,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.i=new A.b1("grid",5,"grid")
B.bg=new A.k(null,null,null,null,150,null,null,null,B.i,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bh=new A.k(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"scale(1)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bi=new A.k(null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.Z,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bj=new A.k(null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.a2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.N=new A.f("rgba(52, 211, 153, 0.08)")
B.b5=new A.f("rgba(52, 211, 153, 0.24)")
B.ar=new A.ak(1,B.b5,"solid")
B.bk=new A.k(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.N,null,null,B.ar,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bl=new A.k(null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.A,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bm=new A.k(null,null,null,null,null,null,null,null,B.e,12,B.d,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bW=new A.m(null,12,null,12)
B.bn=new A.k(B.bW,null,null,null,null,null,34,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bo=new A.k(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(16px)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bp=new A.k(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bq=new A.k(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,10,800,null,null,B.A,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.br=new A.k(null,null,null,null,null,null,null,null,B.e,12,B.d,null,null,null,null,B.l,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bs=new A.k(null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.a3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bt=new A.k(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.H,null,null,null,null,null,null,null,null,null,B.N,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bu=new A.k(null,null,null,null,null,null,null,null,B.e,36,null,null,B.t,null,null,B.l,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.c_=new A.m(null,8,null,8)
B.bv=new A.k(B.c_,null,null,null,null,null,28,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.a4=new A.k(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(0)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.a_=new A.f("rgba(15, 23, 42, 0.72)")
B.bx=new A.k(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.L,null,null,null,null,null,null,null,null,null,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aO=new A.f("rgba(52, 211, 153, 0.1)")
B.aP=new A.f("rgba(52, 211, 153, 0.2)")
B.aq=new A.ak(1,B.aP,"solid")
B.a5=new A.k(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.H,null,null,null,null,null,null,null,null,null,B.aO,null,null,B.aq,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aS=new A.f("rgba(14, 165, 233, 0.1)")
B.aX=new A.f("rgba(56, 189, 248, 0.32)")
B.ap=new A.ak(1,B.aX,"solid")
B.by=new A.k(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.L,null,null,null,null,null,null,null,null,null,B.aS,null,null,B.ap,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bz=new A.k(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"scale(0.95)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bA=new A.k(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.H,null,null,null,null,null,null,null,null,null,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bY=new A.m(null,18,null,18)
B.bB=new A.k(B.bY,null,null,null,null,null,46,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bX=new A.m(null,14,null,14)
B.bC=new A.k(B.bX,null,null,null,null,null,40,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bD=new A.k(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(-16px)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bE=new A.k(null,null,null,null,260,380,null,null,B.i,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bF=new A.k(null,null,null,null,null,null,null,null,B.i,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.j=new A.b1("block",0,"block")
B.k=new A.b1("inline-flex",4,"inlineFlex")
B.n=new A.b1("none",6,"none")
B.o=new A.m(0,0,0,0)
B.a6=new A.m(0,12,0,12)
B.bG=new A.m(11,12,11,12)
B.bH=new A.m(12,null,4,null)
B.a7=new A.m(16,16,16,16)
B.bM=new A.m(18,18,18,18)
B.bN=new A.m(18,null,null,null)
B.bO=new A.m(1,5,1,5)
B.bP=new A.m(20,null,20,null)
B.bQ=new A.m(48,null,0,null)
B.bR=new A.m(4,8,4,8)
B.bS=new A.m(6,12,6,12)
B.bT=new A.m(6,8,6,8)
B.a8=new A.m(7,10,7,10)
B.bU=new A.m(8,10,8,10)
B.B=new A.m(8,12,8,12)
B.C=new A.m(8,null,8,null)
B.y=new A.W("auto")
B.bV=new A.m(null,B.y,null,B.y)
B.bZ=new A.m(null,20,null,20)
B.c0=new A.cY("row",0,"row")
B.q=new A.al("dark",1,"dark")
B.D=new A.al("light",0,"light")
B.ai={bg:0,text:1,muted:2,panel:3,panelStrong:4,line:5,primary:6,accent:7,warning:8}
B.b1=new A.f("#f8fafc")
B.a0=new A.f("#0f172a")
B.aR=new A.f("#475569")
B.a1=new A.f("#ffffff")
B.aV=new A.f("#f1f5f9")
B.aW=new A.f("rgba(148, 163, 184, 0.42)")
B.aK=new A.f("#059669")
B.b3=new A.f("#0284c7")
B.aG=new A.f("#b45309")
B.dV=new A.u(B.ai,[B.b1,B.a0,B.aR,B.a1,B.aV,B.aW,B.aK,B.b3,B.aG],t.J)
B.e1={pageX:0,sectionY:1}
B.fR=new A.W("min(1152px, calc(100% - 32px))")
B.ag=new A.u(B.e1,[B.fR,64],t.J)
B.e0={md:0,pill:1}
B.af=new A.u(B.e0,[8,9999],t.J)
B.ak={sm:0,glow:1}
B.aJ=new A.f("rgba(15, 23, 42, 0.18)")
B.fP=new A.a7(14,34,-24,B.aJ)
B.aU=new A.f("rgba(2, 132, 199, 0.2)")
B.fN=new A.a7(18,54,-30,B.aU)
B.dw=new A.u(B.ak,[B.fP,B.fN],t.J)
B.e3={sans:0,mono:1}
B.c4=new A.d0('Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif')
B.c5=new A.d0('ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace')
B.du=new A.u(B.e3,[B.c4,B.c5],t.J)
B.Q={}
B.a=new A.u(B.Q,[],t.J)
B.h5=new A.dL(B.a)
B.c3=new A.d_(B.dV,B.ag,B.af,B.dw)
B.aQ=new A.f("#05070d")
B.b2=new A.f("#a8b3c5")
B.b4=new A.f("#111827")
B.aI=new A.f("rgba(51, 65, 85, 0.82)")
B.aM=new A.f("#f59e0b")
B.dU=new A.u(B.ai,[B.aQ,B.a1,B.b2,B.a0,B.b4,B.aI,B.A,B.M,B.aM],t.J)
B.aL=new A.f("rgba(2, 6, 23, 0.42)")
B.fM=new A.a7(14,34,-24,B.aL)
B.aY=new A.f("rgba(56, 189, 248, 0.42)")
B.fO=new A.a7(18,54,-30,B.aY)
B.dv=new A.u(B.ak,[B.fM,B.fO],t.J)
B.c2=new A.d_(B.dU,B.ag,B.af,B.dv)
B.c1=new A.eB(B.c3,B.c2,B.q)
B.a9=new A.d3("88% 8%")
B.aa=new A.d3("18% 0%")
B.h={d:0}
B.dy=new A.u(B.h,["M8.5 14.5H15.5M8.5 9.5H12"],t.J)
B.cq=new A.K(B.dy)
B.dB=new A.u(B.h,["M14.1706 20.8905C18.3536 20.6125 21.6856 17.2332 21.9598 12.9909C22.0134 12.1607 22.0134 11.3009 21.9598 10.4707C21.6856 6.22838 18.3536 2.84913 14.1706 2.57107C12.7435 2.47621 11.2536 2.47641 9.8294 2.57107C5.64639 2.84913 2.31441 6.22838 2.04024 10.4707C1.98659 11.3009 1.98659 12.1607 2.04024 12.9909C2.1401 14.536 2.82343 15.9666 3.62791 17.1746C4.09501 18.0203 3.78674 19.0758 3.30021 19.9978C2.94941 20.6626 2.77401 20.995 2.91484 21.2351C3.05568 21.4752 3.37026 21.4829 3.99943 21.4982C5.24367 21.5285 6.08268 21.1757 6.74868 20.6846C7.1264 20.4061 7.31527 20.2668 7.44544 20.2508C7.5756 20.2348 7.83177 20.3403 8.34401 20.5513C8.8044 20.7409 9.33896 20.8579 9.8294 20.8905C11.2536 20.9852 12.7435 20.9854 14.1706 20.8905Z"],t.J)
B.ct=new A.K(B.dB)
B.db=s([B.cq,B.ct],t.l)
B.cj=new A.at("message01",B.db)
B.dM=new A.u(B.h,["M11.9922 4.00012V20.0001M19.9922 12.0001H3.99222"],t.J)
B.cE=new A.K(B.dM)
B.cX=s([B.cE],t.l)
B.ck=new A.at("plus",B.cX)
B.dI=new A.u(B.h,["M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z"],t.J)
B.cA=new A.K(B.dI)
B.dO=new A.u(B.h,["M12 2V3.5M12 20.5V22M19.0708 19.0713L18.0101 18.0106M5.98926 5.98926L4.9286 4.9286M22 12H20.5M3.5 12H2M19.0713 4.92871L18.0106 5.98937M5.98975 18.0107L4.92909 19.0714"],t.J)
B.cG=new A.K(B.dO)
B.dk=s([B.cA,B.cG],t.l)
B.cl=new A.at("sun03",B.dk)
B.dP=new A.u(B.h,["M18.5 12L4.99997 12"],t.J)
B.cH=new A.K(B.dP)
B.dL=new A.u(B.h,["M13 18C13 18 19 13.5811 19 12C19 10.4188 13 6 13 6"],t.J)
B.cD=new A.K(B.dL)
B.df=s([B.cH,B.cD],t.l)
B.cm=new A.at("arrowRight02",B.df)
B.dE=new A.u(B.h,["M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"],t.J)
B.cw=new A.K(B.dE)
B.dG=new A.u(B.h,["M12 22C15.3137 22 18 17.5228 18 12C18 6.47715 15.3137 2 12 2"],t.J)
B.cy=new A.K(B.dG)
B.dN=new A.u(B.h,["M10 14.5C10 15.3284 9.32843 16 8.5 16C7.67157 16 7 15.3284 7 14.5C7 13.6716 7.67157 13 8.5 13C9.32843 13 10 13.6716 10 14.5Z"],t.J)
B.cF=new A.K(B.dN)
B.dQ=new A.u(B.h,["M11.125 7H11M11.25 7C11.25 7.13807 11.1381 7.25 11 7.25C10.8619 7.25 10.75 7.13807 10.75 7C10.75 6.86193 10.8619 6.75 11 6.75C11.1381 6.75 11.25 6.86193 11.25 7Z"],t.J)
B.cI=new A.K(B.dQ)
B.dn=s([B.cw,B.cy,B.cF,B.cI],t.l)
B.cn=new A.at("moon",B.dn)
B.dJ=new A.u(B.h,["M8 17H16"],t.J)
B.cB=new A.K(B.dJ)
B.dR=new A.u(B.h,["M8 13H12"],t.J)
B.cJ=new A.K(B.dR)
B.dK=new A.u(B.h,["M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z"],t.J)
B.cC=new A.K(B.dK)
B.dd=s([B.cB,B.cJ,B.cC],t.l)
B.ab=new A.at("file02",B.dd)
B.dS=new A.u(B.h,["M15.5 7H8.5M12.499 11H8.49902"],t.J)
B.cK=new A.K(B.dS)
B.dF=new A.u(B.h,["M20 22H6C4.89543 22 4 21.1046 4 20M4 20C4 18.8954 4.89543 18 6 18H20V6C20 4.11438 20 3.17157 19.4142 2.58579C18.8284 2 17.8856 2 16 2H10C7.17157 2 5.75736 2 4.87868 2.87868C4 3.75736 4 5.17157 4 8V20Z"],t.J)
B.cx=new A.K(B.dF)
B.dH=new A.u(B.h,["M19.5 18C19.5 18 18.5 18.7628 18.5 20C18.5 21.2372 19.5 22 19.5 22"],t.J)
B.cz=new A.K(B.dH)
B.cZ=s([B.cK,B.cx,B.cz],t.l)
B.ac=new A.at("book02",B.cZ)
B.dD=new A.u(B.h,["M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9"],t.J)
B.cv=new A.K(B.dD)
B.cW=s([B.cv],t.l)
B.co=new A.at("chevronDown",B.cW)
B.dz=new A.u(B.h,["M18 6L12 12M12 12L6 18M12 12L18 18M12 12L6 6"],t.J)
B.cr=new A.K(B.dz)
B.cV=s([B.cr],t.l)
B.I=new A.at("x",B.cV)
B.dA=new A.u(B.h,["M5.5 12.002H19"],t.J)
B.cs=new A.K(B.dA)
B.dC=new A.u(B.h,["M10.9999 18.002C10.9999 18.002 4.99998 13.583 4.99997 12.0019C4.99996 10.4208 11 6.00195 11 6.00195"],t.J)
B.cu=new A.K(B.dC)
B.ds=s([B.cs,B.cu],t.l)
B.cp=new A.at("arrowLeft02",B.ds)
B.cO=new A.eL(null)
B.cP=new A.eM(null)
B.cQ=new A.c2("flex-start",0,"start")
B.u=new A.c2("center",2,"center")
B.cR=s(["models","models-and-database","database","database-api","orm","orm-query","orm-relations","table-sync","seeders","cache","storage"],t.s)
B.cS=s(["websockets","jobs-and-workers","isolate","isolate-tasks","logging"],t.s)
B.fg=new A.C("flint-story","Flint Story",null)
B.eq=new A.j("flint-vs-jaspr","Flint vs Jaspr")
B.dl=s([B.eq],t.L)
B.fw=new A.C("comparisons","Comparisons",B.dl)
B.eN=new A.j("introduction","Introduction")
B.eo=new A.j("getting-started","Getting Started")
B.eM=new A.j("installation","Install")
B.eW=new A.j("create-run","Create & Run")
B.eE=new A.j("cli","CLI")
B.e7=new A.j("project-structure","Project Structure")
B.eI=new A.j("building-a-feature","Building A Feature")
B.ei=new A.j("common-patterns","Common Patterns")
B.f5=new A.j("testing","Testing")
B.dp=s([B.eN,B.eo,B.eM,B.eW,B.eE,B.e7,B.eI,B.ei,B.f5],t.L)
B.fI=new A.C("start","Start",B.dp)
B.eZ=new A.j("routing","Overview")
B.fe=new A.j("route-params","Route Params")
B.eO=new A.j("query-params","Query Params")
B.f7=new A.j("request-response","Request & Response")
B.ew=new A.j("request-body","Request Body")
B.eQ=new A.j("file-uploads","File Uploads")
B.f_=new A.j("route-groups","Route Groups")
B.dc=s([B.eZ,B.fe,B.eO,B.f7,B.ew,B.eQ,B.f_],t.L)
B.fn=new A.C("routing","Routing",B.dc)
B.eS=new A.j("middleware","Overview")
B.e9=new A.j("validation","Input Validation")
B.dq=s([B.eS,B.e9],t.L)
B.fu=new A.C("middleware","Middleware",B.dq)
B.ez=new A.j("authentication","Overview")
B.ev=new A.j("sessions","Sessions & Cookies")
B.eb=new A.j("sessions-and-cookies","Session Details")
B.f1=new A.j("security","Security")
B.eX=new A.j("security-and-utilities","Security Utilities")
B.fc=new A.j("errors","Errors & Exceptions")
B.em=new A.j("helpers","Helpers & Utils")
B.d6=s([B.ez,B.ev,B.eb,B.f1,B.eX,B.fc,B.em],t.L)
B.fm=new A.C("authentication","Auth & Security",B.d6)
B.eT=new A.j("models","Overview")
B.ek=new A.j("models-and-database","Models And Database")
B.eG=new A.j("database","Database")
B.f0=new A.j("database-api","Database API")
B.eV=new A.j("orm","ORM")
B.ef=new A.j("orm-query","Query")
B.e8=new A.j("orm-relations","Relations")
B.eF=new A.j("table-sync","Table Sync")
B.f2=new A.j("seeders","Seeders")
B.eD=new A.j("cache","Caching")
B.f3=new A.j("storage","Storage")
B.dg=s([B.eT,B.ek,B.eG,B.f0,B.eV,B.ef,B.e8,B.eF,B.f2,B.eD,B.f3],t.L)
B.fk=new A.C("data","Data",B.dg)
B.ed=new A.j("build-and-rendering","Build & Rendering")
B.er=new A.j("frontend-ui","Frontend UI")
B.eY=new A.j("ui-widgets","UI Widgets & State")
B.f8=new A.j("views","Views")
B.ee=new A.j("templates","Template Engine")
B.es=new A.j("theme-mode","Light & Dark Mode")
B.cU=s([B.ed,B.er,B.eY,B.f8,B.ee,B.es],t.L)
B.fj=new A.C("ui","Web UI",B.cU)
B.fa=new A.j("websockets","WebSockets")
B.f6=new A.j("jobs-and-workers","Jobs & Workers")
B.ea=new A.j("isolate","Isolate Tasks")
B.en=new A.j("isolate-tasks","Isolate Details")
B.eP=new A.j("logging","Logging")
B.d7=s([B.fa,B.f6,B.ea,B.en,B.eP],t.L)
B.fF=new A.C("background","Realtime & Workers",B.d7)
B.ey=new A.j("architecture","Architecture")
B.eR=new A.j("mail","Mail")
B.fd=new A.j("ai","AI Runtime")
B.el=new A.j("swagger-docs","Swagger Docs")
B.eK=new A.j("swagger-and-api-docs","Swagger Details")
B.eH=new A.j("deployment","Deployment")
B.d1=s([B.ey,B.eR,B.fd,B.el,B.eK,B.eH],t.L)
B.fA=new A.C("reference","Reference",B.d1)
B.cT=s([B.fg,B.fw,B.fI,B.fn,B.fu,B.fm,B.fk,B.fj,B.fF,B.fA],A.ae("B<+(c,c,y<+(c,c)>?)>"))
B.cY=s(["mail","ai","swagger-docs","swagger-and-api-docs","deployment"],t.s)
B.aN=new A.f("rgba(16, 185, 129, 0.12)")
B.c6=new A.ac(B.aN,null)
B.c9=new A.ac(B.m,30)
B.d_=s([B.c6,B.c9],t.f)
B.aT=new A.f("rgba(14, 165, 233, 0.14)")
B.cf=new A.ac(B.aT,null)
B.cb=new A.ac(B.m,34)
B.d0=s([B.cf,B.cb],t.f)
B.aZ=new A.f("rgba(56, 189, 248, 0.08)")
B.cc=new A.ac(B.aZ,null)
B.cg=new A.ac(B.N,null)
B.c7=new A.ac(B.Y,null)
B.d2=s([B.cc,B.cg,B.c7],t.f)
B.d3=s(["authentication","sessions","sessions-and-cookies","security","security-and-utilities","errors","helpers"],t.s)
B.d4=s(["build-and-rendering","frontend-ui","ui-widgets","views","templates","theme-mode"],t.s)
B.fo=new A.C("flint-class","Flint Class","Core Framework")
B.fp=new A.C("request","Request","Core Framework")
B.fC=new A.C("response","Response","Core Framework")
B.ff=new A.C("router","Router","Core Framework")
B.fv=new A.C("middleware","Middleware","Core Framework")
B.fz=new A.C("model","Model","Database")
B.fh=new A.C("query-builder","Query Builder","Database")
B.fy=new A.C("migration","Migration","Database")
B.fD=new A.C("schema","Schema","Database")
B.fs=new A.C("auth","Auth Manager","Authentication")
B.fr=new A.C("guards","Auth Guards","Authentication")
B.fl=new A.C("providers","Auth Providers","Authentication")
B.fB=new A.C("components","Components","Flint UI")
B.fi=new A.C("layout","Layout","Flint UI")
B.ft=new A.C("forms","Forms","Flint UI")
B.fq=new A.C("cache","Cache","Utilities")
B.fE=new A.C("session","Session","Utilities")
B.fG=new A.C("storage","Storage","Utilities")
B.fx=new A.C("mail","Mail","Utilities")
B.fH=new A.C("validation","Validation","Utilities")
B.d5=s([B.fo,B.fp,B.fC,B.ff,B.fv,B.fz,B.fh,B.fy,B.fD,B.fs,B.fr,B.fl,B.fB,B.fi,B.ft,B.fq,B.fE,B.fG,B.fx,B.fH],A.ae("B<+(c,c,c)>"))
B.d9=s([],A.ae("B<~(cZ)>"))
B.ae=s([],t.Y)
B.da=s([],A.ae("B<S<c,@>>"))
B.h4=s([],t.O)
B.d8=s([],A.ae("B<mG>"))
B.f=s([],A.ae("B<p?>"))
B.de=s(["introduction","getting-started","installation","create-run","cli","project-structure","building-a-feature","common-patterns","testing"],t.s)
B.b_=new A.f("rgba(56, 189, 248, 0.16)")
B.cd=new A.ac(B.b_,null)
B.ca=new A.ac(B.m,32)
B.dh=s([B.cd,B.ca],t.f)
B.di=s(["middleware","validation"],t.s)
B.b0=new A.f("rgba(56, 189, 248, 0.24)")
B.ce=new A.ac(B.b0,null)
B.b6=new A.f("rgba(52, 211, 153, 0.18)")
B.ch=new A.ac(B.b6,null)
B.dj=s([B.ce,B.ch],t.f)
B.dm=s(["routing","route-params","query-params","request-response","request-body","file-uploads","route-groups"],t.s)
B.b7=new A.f("rgba(52, 211, 153, 0.12)")
B.ci=new A.ac(B.b7,null)
B.c8=new A.ac(B.m,28)
B.dr=s([B.ci,B.c8],t.f)
B.e2={display:0,"max-width":1}
B.dt=new A.u(B.e2,["block","100%"],t.J)
B.dZ={display:0,"flex-direction":1}
B.dx=new A.u(B.dZ,["flex","row"],t.J)
B.dT=new A.u(B.Q,[],A.ae("u<c,k>"))
B.ah=new A.u(B.Q,[],A.ae("u<c,@>"))
B.dY={position:0,inset:1,display:2,width:3,height:4,padding:5,margin:6,border:7,"border-radius":8,background:9,appearance:10,cursor:11}
B.P=new A.u(B.dY,["absolute","0","block","100%","100%","0","0","0","0","rgba(2, 6, 23, 0.78)","none","pointer"],A.ae("u<c,c>"))
B.aj={"aria-label":0}
B.dW=new A.u(B.aj,["Close API navigation"],t.J)
B.dX=new A.u(B.aj,["Close guide navigation"],t.J)
B.al=new A.dv("auto")
B.e5=new A.dv("hidden")
B.R=new A.cc("absolute",2,"absolute")
B.S=new A.cc("fixed",3,"fixed")
B.e6=new A.cc("sticky",4,"sticky")
B.ec=new A.j("/client","Flint Client SDK")
B.eg=new A.j("/ai","Flint AI Engine")
B.eh=new A.j("/fullstack","Flint Dart (Fullstack)")
B.ej=new A.j("/fullstack/whats-new","What's New")
B.ep=new A.j("https://github.com/flint-dart/flint_dart/discussions","Discussions")
B.et=new A.j("/fullstack/changelog","Fullstack Changelog")
B.eu=new A.j("/mcp","Flint MCP Server")
B.ex=new A.j("/examples","Examples")
B.eA=new A.j("https://github.com/flint-dart/flint_dart/issues","Issues")
B.eB=new A.j("/fullstack/guides","Guides")
B.eC=new A.j("https://github.com/flint-dart/flint_dart/pulls","Pull requests")
B.eJ=new A.j("/showcase","Built with Flint")
B.eL=new A.j("/blog","Blog")
B.eU=new A.j("/fullstack/api","API Reference")
B.f4=new A.j("/dart","Dart Lessons")
B.f9=new A.j("/showcase/submit","Submit a build")
B.fb=new A.j("/questions","Questions")
B.e4={flex:0,"flex-grow":1,"flex-shrink":2,"font-weight":3,"line-height":4,opacity:5,"z-index":6}
B.fJ=new A.bt(B.e4,7,t.R)
B.e_={svg:0,path:1,line:2,polyline:3,polygon:4,circle:5,rect:6,ellipse:7,title:8,g:9}
B.fK=new A.bt(B.e_,10,t.R)
B.fL=new A.a7(1,0,0,B.m)
B.fQ=new A.W("100vh")
B.v=new A.dM(0,"neutral")
B.h6=new A.dM(1,"primary")
B.T=new A.ft("ease")
B.fS=A.aC("mz")
B.fT=A.aC("mA")
B.fU=A.aC("kd")
B.fV=A.aC("ke")
B.fW=A.aC("kf")
B.fX=A.aC("kg")
B.fY=A.aC("kh")
B.fZ=A.aC("p")
B.h_=A.aC("kC")
B.h0=A.aC("kD")
B.h1=A.aC("kE")
B.h2=A.aC("kF")})();(function staticFields(){$.fR=null
$.aq=A.n([],t.f)
$.iI=null
$.ir=null
$.iq=null
$.jr=null
$.jm=null
$.jv=null
$.hm=null
$.hr=null
$.id=null
$.fV=A.n([],A.ae("B<y<p>?>"))
$.bI=null
$.cH=null
$.cI=null
$.i6=!1
$.O=B.p
$.ji=A.dg(t.N)
$.jh=A.dg(t.N)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"mC","jD",()=>A.hn("_$dart_dartClosure"))
s($,"mB","ik",()=>A.hn("_$dart_dartClosure_dartJSInterop"))
s($,"mW","jP",()=>A.n([new J.d9()],A.ae("B<cf>")))
s($,"mH","jE",()=>A.aJ(A.fv({
toString:function(){return"$receiver$"}})))
s($,"mI","jF",()=>A.aJ(A.fv({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"mJ","jG",()=>A.aJ(A.fv(null)))
s($,"mK","jH",()=>A.aJ(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"mN","jK",()=>A.aJ(A.fv(void 0)))
s($,"mO","jL",()=>A.aJ(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"mM","jJ",()=>A.aJ(A.iQ(null)))
s($,"mL","jI",()=>A.aJ(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"mQ","jN",()=>A.aJ(A.iQ(void 0)))
s($,"mP","jM",()=>A.aJ(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"mR","il",()=>A.kG())
s($,"mV","hE",()=>A.jt(B.fZ))
s($,"mT","hD",()=>new A.cW(new WeakMap(),A.ae("cW<S<c,aO>>")))
s($,"n_","jT",()=>{var r=null
return A.a(r,B.d,r,r,r,r,r,A.a0(B.m),r,r,r,r,r,r,r,r,r,r,B.b9,r,r,r,B.k,r,r,r,r,r,r,r,r,r,r,r,600,8,r,r,r,r,r,r,B.u,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"none",r,r,r,r,r,r,8,r,r,r,r,r,r,r,r,B.X,r,r,r,r,A.ky(A.n([A.hV("color",120,B.T),A.hV("background",120,B.T),A.hV("border-color",120,B.T)],A.ae("B<aB>"))),r,r,r,r,r,r,r)})
s($,"n1","hF",()=>new A.eA(new A.dC(B.D,A.dg(A.ae("~(al)")),A.ae("dC<al>"))))
s($,"n0","jU",()=>{var r,q=null,p=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.ax,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),o=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.aF,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),n=A.dK("bg",q),m=t.f,l=A.a(q,q,q,q,q,A.ee(A.n([A.eD(B.aa,B.d0),A.eD(B.a9,B.d_),A.hG("#f8fafc")],m)),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
m=A.a(q,q,q,q,q,A.ee(A.n([A.eD(B.aa,B.dh),A.eD(B.a9,B.dr),A.hG("#05070d")],m)),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
l=A.a(q,q,q,q,q,n,q,q,q,q,q,q,q,q,q,q,q,A.dK("text",q),q,q,m,q,q,q,q,q,q,q,q,q,q,q,A.kB("font.sans",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,l,q,B.o,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
m=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hG("inherit"),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.X,q,q,q,q,q,q,q,q,q,q,q,q)
n=t.q
r=A.ae("B<ao>")
return A.iL(p,l,o,A.n([A.dG("flint-docs-rise",A.n([A.hO(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dI(22),q,q,q,q,q,q,q,q)),A.hP(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dI(0),q,q,q,q,q,q,q,q))],n)),A.dG("flint-docs-float",A.n([A.c3(0,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hU(A.n([A.dI(0),A.dH(0)],r)),q,q,q,q,q,q,q,q)),A.c3(50,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hU(A.n([A.dI(-16),A.dH("3deg")],r)),q,q,q,q,q,q,q,q)),A.c3(100,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hU(A.n([A.dI(0),A.dH(0)],r)),q,q,q,q,q,q,q,q))],n)),A.dG("flint-docs-orbit",A.n([A.hO(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dH(0),q,q,q,q,q,q,q,q)),A.hP(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dH("360deg"),q,q,q,q,q,q,q,q))],n)),A.dG("flint-docs-scan",A.n([A.hO(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.iP(A.iN(-120)),q,q,q,q,q,q,q,q)),A.hP(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.iP(A.iN(120)),q,q,q,q,q,q,q,q))],n)),A.dG("flint-docs-pulse",A.n([A.c3(0,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.42,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.c3(50,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.86,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.c3(100,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.42,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],n))],t.O),m,"flint-docs-root",q,B.c1)})
s($,"mZ","jS",()=>{var r=null,q=A.hH(16,0)
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.i,r,r,r,r,r,r,r,r,r,r,r,r,8,r,r,r,r,r,r,r,r,r,r,r,r,r,A.ka(0,r,16),r,r,1152,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mY","jR",()=>{var r=null,q=A.hH(16,12),p=A.ab(A.ej(52,211,153,0.4),"solid",1)
return A.a(r,r,r,r,r,A.ej(52,211,153,0.1),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mU","jO",()=>{var r=null,q=A.hH(16,12),p=A.ab(A.ej(248,113,113,0.4),"solid",1)
return A.a(r,r,r,r,r,A.ej(248,113,113,0.1),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mS","im",()=>{var r=null
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.dK("text",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,14,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.k9(0),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mX","jQ",()=>{var r=null
return A.a(r,r,r,r,r,A.dK("bg",r),r,r,r,r,r,r,r,r,r,r,r,A.dK("text",r),r,r,r,r,B.e,r,r,r,B.O,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.fQ,0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.J,r,r,r,r)})})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bw,SharedArrayBuffer:A.bw,ArrayBufferView:A.c9,DataView:A.dj,Float32Array:A.dk,Float64Array:A.dl,Int16Array:A.dm,Int32Array:A.dn,Int8Array:A.dp,Uint16Array:A.dq,Uint32Array:A.dr,Uint8ClampedArray:A.ca,CanvasPixelArray:A.ca,Uint8Array:A.ds})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.bx.$nativeSuperclassTag="ArrayBufferView"
A.cw.$nativeSuperclassTag="ArrayBufferView"
A.cx.$nativeSuperclassTag="ArrayBufferView"
A.c7.$nativeSuperclassTag="ArrayBufferView"
A.cy.$nativeSuperclassTag="ArrayBufferView"
A.cz.$nativeSuperclassTag="ArrayBufferView"
A.c8.$nativeSuperclassTag="ArrayBufferView"})()
Function.prototype.$1=function(a){return this(a)}
Function.prototype.$2=function(a,b){return this(a,b)}
Function.prototype.$0=function(){return this()}
Function.prototype.$3=function(a,b,c){return this(a,b,c)}
Function.prototype.$4=function(a,b,c,d){return this(a,b,c,d)}
Function.prototype.$5=function(a,b,c,d,e){return this(a,b,c,d,e)}
Function.prototype.$6=function(a,b,c,d,e,f){return this(a,b,c,d,e,f)}
Function.prototype.$1$1=function(a){return this(a)}
Function.prototype.$2$1=function(a){return this(a)}
Function.prototype.$1$0=function(){return this()}
Function.prototype.$2$0=function(){return this()}
convertAllToFastObject(w)
convertToFastObject($);(function(a){if(typeof document==="undefined"){a(null)
return}if(typeof document.currentScript!="undefined"){a(document.currentScript)
return}var s=document.scripts
function onLoad(b){for(var q=0;q<s.length;++q){s[q].removeEventListener("load",onLoad,false)}a(b.target)}for(var r=0;r<s.length;++r){s[r].addEventListener("load",onLoad,false)}})(function(a){v.currentScript=a
var s=A.mo
if(typeof dartMainRunner==="function"){dartMainRunner(s,[])}else{s([])}})})()
//# sourceMappingURL=questions.caaabbccf037.dart.js.map
