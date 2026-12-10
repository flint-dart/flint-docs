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
return a?function(c){if(s===null)s=A.i9(b)
return new s(c,this)}:function(){if(s===null)s=A.i9(b)
return new s(this,null)}}function staticTearOffGetter(a){var s=null
return function(){if(s===null)s=A.i9(a).prototype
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
if(m.e===r)throw A.k(A.hV("Return interceptor for "+A.z(s(a,m))))}q=a.constructor
if(q==null)p=null
else{o=$.fS
if(o==null)o=$.fS=A.hn(n)
p=q[o]}if(p!=null)return p
p=A.mn(a)
if(p!=null)return p
if(typeof a=="function")return B.cX
s=Object.getPrototypeOf(a)
if(s==null)return B.ao
if(s===Object.prototype)return B.ao
if(typeof q=="function"){o=$.fS
if(o==null)o=$.fS=A.hn(n)
Object.defineProperty(q,o,{value:B.U,enumerable:false,writable:true,configurable:true})
return B.U}return B.U},
kj(a,b){if(a<0||a>4294967295)throw A.k(A.cd(a,0,4294967295,"length",null))
return J.kl(new Array(a),b)},
kk(a,b){if(a<0)throw A.k(A.cK("Length must be a non-negative integer: "+a,null))
return A.n(new Array(a),b.h("C<0>"))},
kl(a,b){var s=A.n(a,b.h("C<0>"))
s.$flags=1
return s},
iz(a){if(a<256)switch(a){case 9:case 10:case 11:case 12:case 13:case 32:case 133:case 160:return!0
default:return!1}switch(a){case 5760:case 8192:case 8193:case 8194:case 8195:case 8196:case 8197:case 8198:case 8199:case 8200:case 8201:case 8202:case 8232:case 8233:case 8239:case 8287:case 12288:case 65279:return!0
default:return!1}},
km(a,b){var s,r
for(s=a.length;b<s;){r=a.charCodeAt(b)
if(r!==32&&r!==13&&!J.iz(r))break;++b}return b},
kn(a,b){var s,r,q
for(s=a.length;b>0;b=r){r=b-1
if(!(r<s))return A.E(a,r)
q=a.charCodeAt(r)
if(q!==32&&q!==13&&!J.iz(q))break}return b},
ai(a){if(typeof a=="number"){if(Math.floor(a)==a)return J.bT.prototype
return J.d9.prototype}if(typeof a=="string")return J.b5.prototype
if(a==null)return J.bU.prototype
if(typeof a=="boolean")return J.d8.prototype
if(Array.isArray(a))return J.C.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aQ.prototype
if(typeof a=="symbol")return J.bZ.prototype
if(typeof a=="bigint")return J.bX.prototype
return a}if(a instanceof A.r)return a
return J.ib(a)},
e2(a){if(typeof a=="string")return J.b5.prototype
if(a==null)return a
if(Array.isArray(a))return J.C.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aQ.prototype
if(typeof a=="symbol")return J.bZ.prototype
if(typeof a=="bigint")return J.bX.prototype
return a}if(a instanceof A.r)return a
return J.ib(a)},
e3(a){if(a==null)return a
if(Array.isArray(a))return J.C.prototype
if(typeof a!="object"){if(typeof a=="function")return J.aQ.prototype
if(typeof a=="symbol")return J.bZ.prototype
if(typeof a=="bigint")return J.bX.prototype
return a}if(a instanceof A.r)return a
return J.ib(a)},
md(a){if(typeof a=="string")return J.b5.prototype
if(a==null)return a
if(!(a instanceof A.r))return J.ba.prototype
return a},
me(a){if(a==null)return a
if(!(a instanceof A.r))return J.ba.prototype
return a},
S(a,b){if(a==null)return b==null
if(typeof a!="object")return b!=null&&a===b
return J.ai(a).G(a,b)},
jV(a,b){if(typeof b==="number")if(Array.isArray(a)||typeof a=="string"||A.mk(a,a[v.dispatchPropertyName]))if(b>>>0===b&&b<a.length)return a[b]
return J.e2(a).i(a,b)},
jW(a,b){return J.md(a).bT(a,b)},
jX(a,b){return J.e3(a).O(a,b)},
aA(a){return J.ai(a).gF(a)},
jY(a){return J.e2(a).gD(a)},
bp(a){return J.e3(a).gt(a)},
e7(a){return J.e2(a).gn(a)},
jZ(a){return J.ai(a).gI(a)},
im(a,b,c){return J.e3(a).X(a,b,c)},
k_(a,b){return J.me(a).V(a,b)},
w(a){return J.ai(a).k(a)},
io(a,b){return J.e3(a).cd(a,b)},
d6:function d6(){},
d8:function d8(){},
bU:function bU(){},
bY:function bY(){},
aR:function aR(){},
ds:function ds(){},
ba:function ba(){},
aQ:function aQ(){},
bX:function bX(){},
bZ:function bZ(){},
C:function C(a){this.$ti=a},
d7:function d7(){},
eG:function eG(a){this.$ti=a},
aY:function aY(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bV:function bV(){},
bT:function bT(){},
d9:function d9(){},
b5:function b5(){}},A={hL:function hL(){},
k2(a,b,c){if(t.V.b(a))return new A.cp(a,b.h("@<0>").v(c).h("cp<1,2>"))
return new A.b_(a,b.h("@<0>").v(c).h("b_<1,2>"))},
aV(a,b){a=a+b&536870911
a=a+((a&524287)<<10)&536870911
return a^a>>>6},
hU(a){a=a+((a&67108863)<<3)&536870911
a^=a>>>11
return a+((a&16383)<<15)&536870911},
i8(a,b,c){return a},
id(a){var s,r
for(s=$.ao.length,r=0;r<s;++r)if(a===$.ao[r])return!0
return!1},
c4(a,b,c,d){if(t.V.b(a))return new A.b2(a,b,c.h("@<0>").v(d).h("b2<1,2>"))
return new A.a_(a,b,c.h("@<0>").v(d).h("a_<1,2>"))},
kh(){return new A.b9("No element")},
bB:function bB(){},
bM:function bM(a,b){this.a=a
this.$ti=b},
b_:function b_(a,b){this.a=a
this.$ti=b},
cp:function cp(a,b){this.a=a
this.$ti=b},
b0:function b0(a,b){this.a=a
this.$ti=b},
eg:function eg(a,b){this.a=a
this.b=b},
ef:function ef(a){this.a=a},
dc:function dc(a){this.a=a},
bN:function bN(a){this.a=a},
fe:function fe(){},
p:function p(){},
a7:function a7(){},
aG:function aG(a,b,c){var _=this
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
c5:function c5(a,b,c){var _=this
_.a=null
_.b=a
_.c=b
_.$ti=c},
M:function M(a,b,c){this.a=a
this.b=b
this.$ti=c},
ac:function ac(a,b,c){this.a=a
this.b=b
this.$ti=c},
cl:function cl(a,b,c){this.a=a
this.b=b
this.$ti=c},
bb:function bb(a,b){this.a=a
this.$ti=b},
cm:function cm(a,b){this.a=a
this.$ti=b},
af:function af(){},
cj:function cj(){},
bA:function bA(){},
iu(){throw A.k(A.dL("Cannot modify unmodifiable Map"))},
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
dt(a){var s,r=$.iI
if(r==null)r=$.iI=Symbol("identityHashCode")
s=a[r]
if(s==null){s=Math.random()*0x3fffffff|0
a[r]=s}return s},
du(a){var s,r,q,p
if(a instanceof A.r)return A.an(A.bl(a),null)
s=J.ai(a)
if(s===B.cW||s===B.cY||t.ak.b(a)){r=B.V(a)
if(r!=="Object"&&r!=="")return r
q=a.constructor
if(typeof q=="function"){p=q.name
if(typeof p=="string"&&p!=="Object"&&p!=="")return p}}return A.an(A.bl(a),null)},
iJ(a){var s,r,q
if(a==null||typeof a=="number"||A.i3(a))return J.w(a)
if(typeof a=="string")return JSON.stringify(a)
if(a instanceof A.aN)return a.k(0)
if(a instanceof A.aL)return a.bR(!0)
s=$.jP()
for(r=0;r<1;++r){q=s[r].dO(a)
if(q!=null)return q}return"Instance of '"+A.du(a)+"'"},
a9(a){var s
if(a<=65535)return String.fromCharCode(a)
if(a<=1114111){s=a-65536
return String.fromCharCode((B.t.bO(s,10)|55296)>>>0,s&1023|56320)}throw A.k(A.cd(a,0,1114111,null,null))},
kq(a){var s=a.$thrownJsError
if(s==null)return null
return A.bk(s)},
iK(a,b){var s
if(a.$thrownJsError==null){s=new Error()
A.a2(a,s)
a.$thrownJsError=s
s.stack=b.k(0)}},
E(a,b){if(a==null)J.e7(a)
throw A.k(A.hl(a,b))},
hl(a,b){var s,r="index"
if(!A.jd(b))return new A.aE(!0,b,r,null)
s=A.J(J.e7(a))
if(b<0||b>=s)return A.iy(b,s,a,r)
return A.kr(b,r)},
k(a){return A.a2(a,new Error())},
a2(a,b){var s
if(a==null)a=new A.aJ()
b.dartException=a
s=A.mw
if("defineProperty" in Object){Object.defineProperty(b,"message",{get:s})
b.name=""}else b.toString=s
return b},
mw(){return J.w(this.dartException)},
bo(a,b){throw A.a2(a,b==null?new Error():b)},
e6(a,b,c){var s
if(b==null)b=0
if(c==null)c=0
s=Error()
A.bo(A.ld(a,b,c),s)},
ld(a,b,c){var s,r,q,p,o,n,m,l,k
if(typeof b=="string")s=b
else{r="[]=;add;removeWhere;retainWhere;removeRange;setRange;setInt8;setInt16;setInt32;setUint8;setUint16;setUint32;setFloat32;setFloat64".split(";")
q=r.length
p=b
if(p>q){c=p/q|0
p%=q}s=r[p]}o=typeof c=="string"?c:"modify;remove from;add to".split(";")[c]
n=t._.b(a)?"list":"ByteData"
m=a.$flags|0
l="a "
if((m&4)!==0)k="constant "
else if((m&2)!==0){k="unmodifiable "
l="an "}else k=(m&1)!==0?"fixed-length ":""
return new A.ck("'"+s+"': Cannot "+o+" "+l+k+n)},
e5(a){throw A.k(A.ae(a))},
aK(a){var s,r,q,p,o,n
a=A.jw(a.replace(String({}),"$receiver$"))
s=a.match(/\\\$[a-zA-Z]+\\\$/g)
if(s==null)s=A.n([],t.s)
r=s.indexOf("\\$arguments\\$")
q=s.indexOf("\\$argumentsExpr\\$")
p=s.indexOf("\\$expr\\$")
o=s.indexOf("\\$method\\$")
n=s.indexOf("\\$receiver\\$")
return new A.fv(a.replace(new RegExp("\\\\\\$arguments\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$argumentsExpr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$expr\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$method\\\\\\$","g"),"((?:x|[^x])*)").replace(new RegExp("\\\\\\$receiver\\\\\\$","g"),"((?:x|[^x])*)"),r,q,p,o,n)},
fw(a){return function($expr$){var $argumentsExpr$="$arguments$"
try{$expr$.$method$($argumentsExpr$)}catch(s){return s.message}}(a)},
iQ(a){return function($expr$){try{$expr$.$method$}catch(s){return s.message}}(a)},
hM(a,b){var s=b==null,r=s?null:b.method
return new A.da(a,r,s?null:b.receiver)},
aM(a){var s
if(a==null)return new A.f9(a)
if(a instanceof A.bR){s=a.a
return A.aX(a,s==null?A.ah(s):s)}if(typeof a!=="object")return a
if("dartException" in a)return A.aX(a,a.dartException)
return A.lY(a)},
aX(a,b){if(t.C.b(b))if(b.$thrownJsError==null)b.$thrownJsError=a
return b},
lY(a){var s,r,q,p,o,n,m,l,k,j,i,h,g
if(!("message" in a))return a
s=a.message
if("number" in a&&typeof a.number=="number"){r=a.number
q=r&65535
if((B.t.bO(r,16)&8191)===10)switch(q){case 438:return A.aX(a,A.hM(A.z(s)+" (Error "+q+")",null))
case 445:case 5007:A.z(s)
return A.aX(a,new A.ca())}}if(a instanceof TypeError){p=$.jE()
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
if(g!=null)return A.aX(a,A.hM(A.u(s),g))
else{g=o.S(s)
if(g!=null){g.method="call"
return A.aX(a,A.hM(A.u(s),g))}else if(n.S(s)!=null||m.S(s)!=null||l.S(s)!=null||k.S(s)!=null||j.S(s)!=null||m.S(s)!=null||i.S(s)!=null||h.S(s)!=null){A.u(s)
return A.aX(a,new A.ca())}}return A.aX(a,new A.dK(typeof s=="string"?s:""))}if(a instanceof RangeError){if(typeof s=="string"&&s.indexOf("call stack")!==-1)return new A.ci()
s=function(b){try{return String(b)}catch(f){}return null}(a)
return A.aX(a,new A.aE(!1,null,null,typeof s=="string"?s.replace(/^RangeError:\s*/,""):s))}if(typeof InternalError=="function"&&a instanceof InternalError)if(typeof s=="string"&&s==="too much recursion")return new A.ci()
return a},
bk(a){var s
if(a instanceof A.bR)return a.b
if(a==null)return new A.cA(a)
s=a.$cachedTrace
if(s!=null)return s
s=new A.cA(a)
if(typeof a==="object")a.$cachedTrace=s
return s},
jt(a){if(a==null)return J.aA(a)
if(typeof a=="object")return A.dt(a)
return J.aA(a)},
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
case 4:return a.$4(c,d,e,f)}throw A.k(new A.fH("Unsupported number of arguments for wrapped closure"))},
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
k7(a2){var s,r,q,p,o,n,m,l,k,j,i=a2.co,h=a2.iS,g=a2.iI,f=a2.nDA,e=a2.aI,d=a2.fs,c=a2.cs,b=d[0],a=c[0],a0=i[b],a1=a2.fT
a1.toString
s=h?Object.create(new A.dz().constructor.prototype):Object.create(new A.bq(null,null).constructor.prototype)
s.$initialize=s.constructor
r=h?function static_tear_off(){this.$initialize()}:function tear_off(a3,a4){this.$initialize(a3,a4)}
s.constructor=r
r.prototype=s
s.$_name=b
s.$_target=a0
q=!h
if(q)p=A.it(b,a0,g,f)
else{s.$static_name=b
p=a0}s.$S=A.k3(a1,h,g)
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
k3(a,b,c){if(typeof a=="number")return a
if(typeof a=="string"){if(b)throw A.k("Cannot compute signature for static tearoff.")
return function(d,e){return function(){return e(this,d)}}(a,A.k0)}throw A.k("Error in functionType of tearoff")},
k4(a,b,c,d){var s=A.is
switch(b?-1:a){case 0:return function(e,f){return function(){return f(this)[e]()}}(c,s)
case 1:return function(e,f){return function(g){return f(this)[e](g)}}(c,s)
case 2:return function(e,f){return function(g,h){return f(this)[e](g,h)}}(c,s)
case 3:return function(e,f){return function(g,h,i){return f(this)[e](g,h,i)}}(c,s)
case 4:return function(e,f){return function(g,h,i,j){return f(this)[e](g,h,i,j)}}(c,s)
case 5:return function(e,f){return function(g,h,i,j,k){return f(this)[e](g,h,i,j,k)}}(c,s)
default:return function(e,f){return function(){return e.apply(f(this),arguments)}}(d,s)}},
it(a,b,c,d){if(c)return A.k6(a,b,d)
return A.k4(b.length,d,a,b)},
k5(a,b,c,d){var s=A.is,r=A.k1
switch(b?-1:a){case 0:throw A.k(new A.dx("Intercepted function with no arguments."))
case 1:return function(e,f,g){return function(){return f(this)[e](g(this))}}(c,r,s)
case 2:return function(e,f,g){return function(h){return f(this)[e](g(this),h)}}(c,r,s)
case 3:return function(e,f,g){return function(h,i){return f(this)[e](g(this),h,i)}}(c,r,s)
case 4:return function(e,f,g){return function(h,i,j){return f(this)[e](g(this),h,i,j)}}(c,r,s)
case 5:return function(e,f,g){return function(h,i,j,k){return f(this)[e](g(this),h,i,j,k)}}(c,r,s)
case 6:return function(e,f,g){return function(h,i,j,k,l){return f(this)[e](g(this),h,i,j,k,l)}}(c,r,s)
default:return function(e,f,g){return function(){var q=[g(this)]
Array.prototype.push.apply(q,arguments)
return e.apply(f(this),q)}}(d,r,s)}},
k6(a,b,c){var s,r
if($.iq==null)$.iq=A.ip("interceptor")
if($.ir==null)$.ir=A.ip("receiver")
s=b.length
r=A.k5(s,c,a,b)
return r},
i9(a){return A.k7(a)},
k0(a,b){return A.cF(v.typeUniverse,A.bl(a.a),b)},
is(a){return a.a},
k1(a){return a.b},
ip(a){var s,r,q,p=new A.bq("receiver","interceptor"),o=Object.getOwnPropertyNames(p)
o.$flags=1
s=o
for(o=s.length,r=0;r<o;++r){q=s[r]
if(p[q]===a)return q}throw A.k(A.cK("Field name "+a+" not found.",null))},
hn(a){return v.getIsolateTag(a)},
mn(a){var s,r,q,p,o,n=A.u($.jr.$1(a)),m=$.hm[n]
if(m!=null){Object.defineProperty(a,v.dispatchPropertyName,{value:m,enumerable:false,writable:true,configurable:true})
return m.i}s=$.hr[n]
if(s!=null)return s
r=v.interceptorsByTag[n]
if(r==null){q=A.au($.jm.$2(a,n))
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
if(p==="*")throw A.k(A.hV(n))
if(v.leafTags[n]===true){o=A.hv(s)
Object.defineProperty(Object.getPrototypeOf(a),v.dispatchPropertyName,{value:o,enumerable:false,writable:true,configurable:true})
return o.i}else return A.ju(a,s)},
ju(a,b){var s=Object.getPrototypeOf(a)
Object.defineProperty(s,v.dispatchPropertyName,{value:J.ie(b,s,null,null),enumerable:false,writable:true,configurable:true})
return b},
hv(a){return J.ie(a,!1,null,!!a.$ial)},
mp(a,b,c){var s=b.prototype
if(v.leafTags[a]===true)return A.hv(s)
else return J.ie(s,c,null,null)},
mh(){if(!0===$.ic)return
$.ic=!0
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
mg(){var s,r,q,p,o,n,m=B.aA()
m=A.bH(B.aB,A.bH(B.aC,A.bH(B.W,A.bH(B.W,A.bH(B.aD,A.bH(B.aE,A.bH(B.aF(B.V),m)))))))
if(typeof dartNativeDispatchHooksTransformer!="undefined"){s=dartNativeDispatchHooksTransformer
if(typeof s=="function")s=[s]
if(Array.isArray(s))for(r=0;r<s.length;++r){q=s[r]
if(typeof q=="function")m=q(m)||m}}p=m.getTag
o=m.getUnknownTag
n=m.prototypeForTag
$.jr=new A.ho(p)
$.jm=new A.hp(o)
$.jv=new A.hq(n)},
bH(a,b){return a(b)||b},
m9(a,b){var s=b.length,r=v.rttc[""+s+";"+a]
if(r==null)return null
if(s===0)return r
if(s===r.length)return r.apply(null,b)
return r(b)},
iA(a,b,c,d,e,f){var s=b?"m":"",r=c?"":"i",q=d?"u":"",p=e?"s":"",o=function(g,h){try{return new RegExp(g,h)}catch(n){return n}}(a,s+r+q+p+f)
if(o instanceof RegExp)return o
throw A.k(A.iw("Illegal RegExp pattern ("+String(o)+")",a))},
jq(a){if(a.indexOf("$",0)>=0)return a.replace(/\$/g,"$$$$")
return a},
jw(a){if(/[[\]{}()*+?.\\^$|]/.test(a))return a.replace(/[[\]{}()*+?.\\^$|]/g,"\\$&")
return a},
cI(a,b,c){var s
if(typeof b=="string")return A.ms(a,b,c)
if(b instanceof A.bW){s=b.gbD()
s.lastIndex=0
return a.replace(s,A.jq(c))}return A.mr(a,b,c)},
mr(a,b,c){var s,r,q,p
for(s=J.jW(b,a),s=s.gt(s),r=0,q="";s.m();){p=s.gq()
q=q+a.substring(r,p.gbl())+c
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
D:function D(a,b,c){this.a=a
this.b=b
this.c=c},
bO:function bO(){},
ej:function ej(a,b,c){this.a=a
this.b=b
this.c=c},
o:function o(a,b,c){this.a=a
this.b=b
this.$ti=c},
cs:function cs(a,b){this.a=a
this.$ti=b},
be:function be(a,b,c){var _=this
_.a=a
_.b=b
_.c=0
_.d=null
_.$ti=c},
bP:function bP(){},
bs:function bs(a,b,c){this.a=a
this.b=b
this.$ti=c},
cf:function cf(){},
fv:function fv(a,b,c,d,e,f){var _=this
_.a=a
_.b=b
_.c=c
_.d=d
_.e=e
_.f=f},
ca:function ca(){},
da:function da(a,b,c){this.a=a
this.b=b
this.c=c},
dK:function dK(a){this.a=a},
f9:function f9(a){this.a=a},
bR:function bR(a,b){this.a=a
this.b=b},
cA:function cA(a){this.a=a
this.b=null},
aN:function aN(){},
cO:function cO(){},
cP:function cP(){},
dF:function dF(){},
dz:function dz(){},
bq:function bq(a,b){this.a=a
this.b=b},
dx:function dx(a){this.a=a},
aF:function aF(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
eH:function eH(a){this.a=a},
eL:function eL(a,b){var _=this
_.a=a
_.b=b
_.d=_.c=null},
b6:function b6(a,b){this.a=a
this.$ti=b},
c3:function c3(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
eM:function eM(a,b){this.a=a
this.$ti=b},
b7:function b7(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
I:function I(a,b){this.a=a
this.$ti=b},
c2:function c2(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=null
_.$ti=d},
ho:function ho(a){this.a=a},
hp:function hp(a){this.a=a},
hq:function hq(a){this.a=a},
aL:function aL(){},
bC:function bC(){},
bD:function bD(){},
bW:function bW(a,b){var _=this
_.a=a
_.b=b
_.e=_.d=_.c=null},
cu:function cu(a){this.b=a},
dO:function dO(a,b,c){this.a=a
this.b=b
this.c=c},
dP:function dP(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
dB:function dB(a,b){this.a=a
this.c=b},
dZ:function dZ(a,b,c){this.a=a
this.b=b
this.c=c},
e_:function e_(a,b,c){var _=this
_.a=a
_.b=b
_.c=c
_.d=null},
bh(a,b,c){if(a>>>0!==a||a>=c)throw A.k(A.hl(b,a))},
bu:function bu(){},
c8:function c8(){},
df:function df(){},
bv:function bv(){},
c6:function c6(){},
c7:function c7(){},
dg:function dg(){},
dh:function dh(){},
di:function di(){},
dj:function dj(){},
dk:function dk(){},
dl:function dl(){},
dm:function dm(){},
c9:function c9(){},
dn:function dn(){},
cv:function cv(){},
cw:function cw(){},
cx:function cx(){},
cy:function cy(){},
hQ(a,b){var s=b.c
return s==null?b.c=A.cD(a,"aw",[b.x]):s},
iM(a){var s=a.w
if(s===6||s===7)return A.iM(a.x)
return s===11||s===12},
kv(a){return a.as},
ag(a){return A.h_(v.typeUniverse,a,!1)},
bi(a1,a2,a3,a4){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0=a2.w
switch(a0){case 5:case 1:case 2:case 3:case 4:return a2
case 6:s=a2.x
r=A.bi(a1,s,a3,a4)
if(r===s)return a2
return A.j_(a1,r,!0)
case 7:s=a2.x
r=A.bi(a1,s,a3,a4)
if(r===s)return a2
return A.iZ(a1,r,!0)
case 8:q=a2.y
p=A.bG(a1,q,a3,a4)
if(p===q)return a2
return A.cD(a1,a2.x,p)
case 9:o=a2.x
n=A.bi(a1,o,a3,a4)
m=a2.y
l=A.bG(a1,m,a3,a4)
if(n===o&&l===m)return a2
return A.hZ(a1,n,l)
case 10:k=a2.x
j=a2.y
i=A.bG(a1,j,a3,a4)
if(i===j)return a2
return A.j0(a1,k,i)
case 11:h=a2.x
g=A.bi(a1,h,a3,a4)
f=a2.y
e=A.lT(a1,f,a3,a4)
if(g===h&&e===f)return a2
return A.iY(a1,g,e)
case 12:d=a2.y
a4+=d.length
c=A.bG(a1,d,a3,a4)
o=a2.x
n=A.bi(a1,o,a3,a4)
if(c===d&&n===o)return a2
return A.i_(a1,n,c,!0)
case 13:b=a2.x
if(b<a4)return a2
a=a3[b-a4]
if(a==null)return a2
return a
default:throw A.k(A.cN("Attempted to substitute unexpected RTI kind "+a0))}},
bG(a,b,c,d){var s,r,q,p,o=b.length,n=A.h0(o)
for(s=!1,r=0;r<o;++r){q=b[r]
p=A.bi(a,q,c,d)
if(p!==q)s=!0
n[r]=p}return s?n:b},
lU(a,b,c,d){var s,r,q,p,o,n,m=b.length,l=A.h0(m)
for(s=!1,r=0;r<m;r+=3){q=b[r]
p=b[r+1]
o=b[r+2]
n=A.bi(a,o,c,d)
if(n!==o)s=!0
l.splice(r,3,q,p,n)}return s?l:b},
lT(a,b,c,d){var s,r=b.a,q=A.bG(a,r,c,d),p=b.b,o=A.bG(a,p,c,d),n=b.c,m=A.lU(a,n,c,d)
if(q===r&&o===p&&m===n)return b
s=new A.dU()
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
if(A.iM(b))if(a instanceof A.aN){s=A.jp(a)
if(s!=null)return s}return A.bl(a)},
bl(a){if(a instanceof A.r)return A.q(a)
if(Array.isArray(a))return A.a1(a)
return A.i2(J.ai(a))},
a1(a){var s=a[v.arrayRti],r=t.b
if(s==null)return r
if(s.constructor!==r.constructor)return r
return s},
q(a){var s=a.$ti
return s!=null?s:A.i2(a)},
i2(a){var s=a.constructor,r=s.$ccache
if(r!=null)return r
return A.lo(a,s)},
lo(a,b){var s=a instanceof A.aN?Object.getPrototypeOf(Object.getPrototypeOf(a)).constructor:b,r=A.l1(v.typeUniverse,s.name)
b.$ccache=r
return r},
mf(a){var s,r=v.types,q=r[a]
if(typeof q=="string"){s=A.h_(v.typeUniverse,q,!1)
r[a]=s
return s}return q},
bI(a){return A.bj(A.q(a))},
i6(a){var s
if(a instanceof A.aL)return A.ma(a.$r,a.aR())
s=a instanceof A.aN?A.jp(a):null
if(s!=null)return s
if(t.dm.b(a))return J.jZ(a).a
if(Array.isArray(a))return A.a1(a)
return A.bl(a)},
bj(a){var s=a.r
return s==null?a.r=new A.fZ(a):s},
ma(a,b){var s,r,q=b,p=q.length
if(p===0)return t.bQ
if(0>=p)return A.E(q,0)
s=A.cF(v.typeUniverse,A.i6(q[0]),"@<0>")
for(r=1;r<p;++r){if(!(r<q.length))return A.E(q,r)
s=A.j2(v.typeUniverse,s,A.i6(q[r]))}return A.cF(v.typeUniverse,s,a)},
az(a){return A.bj(A.h_(v.typeUniverse,a,!1))},
ln(a){var s=this
s.b=A.lQ(s)
return s.b(a)},
lQ(a){var s,r,q,p,o
if(a===t.K)return A.lx
if(A.bm(a))return A.lB
s=a.w
if(s===6)return A.li
if(s===1)return A.jf
if(s===7)return A.ls
r=A.lP(a)
if(r!=null)return r
if(s===8){q=a.x
if(a.y.every(A.bm)){a.f="$i"+q
if(q==="y")return A.lv
if(a===t.m)return A.lu
return A.lA}}else if(s===10){p=A.m9(a.x,a.y)
o=p==null?A.jf:p
return o==null?A.ah(o):o}return A.lg},
lP(a){if(a.w===8){if(a===t.S)return A.jd
if(a===t.i||a===t.o)return A.lw
if(a===t.N)return A.lz
if(a===t.y)return A.i3}return null},
lm(a){var s=this,r=A.lf
if(A.bm(s))r=A.l9
else if(s===t.K)r=A.ah
else if(A.bJ(s)){r=A.lh
if(s===t.h6)r=A.i0
else if(s===t.dk)r=A.au
else if(s===t.u)r=A.l4
else if(s===t.cg)r=A.j5
else if(s===t.cD)r=A.l6
else if(s===t.an)r=A.U}else if(s===t.S)r=A.J
else if(s===t.N)r=A.u
else if(s===t.y)r=A.e1
else if(s===t.o)r=A.l7
else if(s===t.i)r=A.l5
else if(s===t.m)r=A.e
s.a=r
return s.a(a)},
lg(a){var s=this
if(a==null)return A.bJ(s)
return A.ml(v.typeUniverse,A.mj(a,s),s)},
li(a){if(a==null)return!0
return this.x.b(a)},
lA(a){var s,r=this
if(a==null)return A.bJ(r)
s=r.f
if(a instanceof A.r)return!!a[s]
return!!J.ai(a)[s]},
lv(a){var s,r=this
if(a==null)return A.bJ(r)
if(typeof a!="object")return!1
if(Array.isArray(a))return!0
s=r.f
if(a instanceof A.r)return!!a[s]
return!!J.ai(a)[s]},
lu(a){var s=this
if(a==null)return!1
if(typeof a=="object"){if(a instanceof A.r)return!!a[s.f]
return!0}if(typeof a=="function")return!0
return!1},
je(a){if(typeof a=="object"){if(a instanceof A.r)return t.m.b(a)
return!0}if(typeof a=="function")return!0
return!1},
lf(a){var s=this
if(a==null){if(A.bJ(s))return a}else if(s.b(a))return a
throw A.a2(A.j9(a,s),new Error())},
lh(a){var s=this
if(a==null||s.b(a))return a
throw A.a2(A.j9(a,s),new Error())},
j9(a,b){return new A.cB("TypeError: "+A.iT(a,A.an(b,null)))},
iT(a,b){return A.cT(a)+": type '"+A.an(A.i6(a),null)+"' is not a subtype of type '"+b+"'"},
at(a,b){return new A.cB("TypeError: "+A.iT(a,b))},
ls(a){var s=this
return s.x.b(a)||A.hQ(v.typeUniverse,s).b(a)},
lx(a){return a!=null},
ah(a){if(a!=null)return a
throw A.a2(A.at(a,"Object"),new Error())},
lB(a){return!0},
l9(a){return a},
jf(a){return!1},
i3(a){return!0===a||!1===a},
e1(a){if(!0===a)return!0
if(!1===a)return!1
throw A.a2(A.at(a,"bool"),new Error())},
l4(a){if(!0===a)return!0
if(!1===a)return!1
if(a==null)return a
throw A.a2(A.at(a,"bool?"),new Error())},
l5(a){if(typeof a=="number")return a
throw A.a2(A.at(a,"double"),new Error())},
l6(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a2(A.at(a,"double?"),new Error())},
jd(a){return typeof a=="number"&&Math.floor(a)===a},
J(a){if(typeof a=="number"&&Math.floor(a)===a)return a
throw A.a2(A.at(a,"int"),new Error())},
i0(a){if(typeof a=="number"&&Math.floor(a)===a)return a
if(a==null)return a
throw A.a2(A.at(a,"int?"),new Error())},
lw(a){return typeof a=="number"},
l7(a){if(typeof a=="number")return a
throw A.a2(A.at(a,"num"),new Error())},
j5(a){if(typeof a=="number")return a
if(a==null)return a
throw A.a2(A.at(a,"num?"),new Error())},
lz(a){return typeof a=="string"},
u(a){if(typeof a=="string")return a
throw A.a2(A.at(a,"String"),new Error())},
au(a){if(typeof a=="string")return a
if(a==null)return a
throw A.a2(A.at(a,"String?"),new Error())},
e(a){if(A.je(a))return a
throw A.a2(A.at(a,"JSObject"),new Error())},
U(a){if(a==null)return a
if(A.je(a))return a
throw A.a2(A.at(a,"JSObject?"),new Error())},
jj(a,b){var s,r,q
for(s="",r="",q=0;q<a.length;++q,r=", ")s+=r+A.an(a[q],b)
return s},
lG(a,b){var s,r,q,p,o,n,m=a.x,l=a.y
if(""===m)return"("+A.jj(l,b)+")"
s=l.length
r=m.split(",")
q=r.length-s
for(p="(",o="",n=0;n<s;++n,o=", "){p+=o
if(q===0)p+="{"
p+=A.an(l[n],b)
if(q>=0)p+=" "+r[q];++q}return p+"})"},
ja(a3,a4,a5){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1=", ",a2=null
if(a5!=null){s=a5.length
if(a4==null)a4=A.n([],t.s)
else a2=a4.length
r=a4.length
for(q=s;q>0;--q)B.a.B(a4,"T"+(r+q))
for(p=t.X,o="<",n="",q=0;q<s;++q,n=a1){m=a4.length
l=m-1-q
if(!(l>=0))return A.E(a4,l)
o=o+n+a4[l]
k=a5[q]
j=k.w
if(!(j===2||j===3||j===4||j===5||k===p))o+=" extends "+A.an(k,a4)}o+=">"}else o=""
p=a3.x
i=a3.y
h=i.a
g=h.length
f=i.b
e=f.length
d=i.c
c=d.length
b=A.an(p,a4)
for(a="",a0="",q=0;q<g;++q,a0=a1)a+=a0+A.an(h[q],a4)
if(e>0){a+=a0+"["
for(a0="",q=0;q<e;++q,a0=a1)a+=a0+A.an(f[q],a4)
a+="]"}if(c>0){a+=a0+"{"
for(a0="",q=0;q<c;q+=3,a0=a1){a+=a0
if(d[q+1])a+="required "
a+=A.an(d[q+2],a4)+" "+d[q]}a+="}"}if(a2!=null){a4.toString
a4.length=a2}return o+"("+a+") => "+b},
an(a,b){var s,r,q,p,o,n,m,l=a.w
if(l===5)return"erased"
if(l===2)return"dynamic"
if(l===3)return"void"
if(l===1)return"Never"
if(l===4)return"any"
if(l===6){s=a.x
r=A.an(s,b)
q=s.w
return(q===11||q===12?"("+r+")":r)+"?"}if(l===7)return"FutureOr<"+A.an(a.x,b)+">"
if(l===8){p=A.lX(a.x)
o=a.y
return o.length>0?p+("<"+A.jj(o,b)+">"):p}if(l===10)return A.lG(a,b)
if(l===11)return A.ja(a,b,null)
if(l===12)return A.ja(a.x,b,a.y)
if(l===13){n=a.x
m=b.length
n=m-1-n
if(!(n>=0&&n<m))return A.E(b,n)
return b[n]}return"?"},
lX(a){var s=A.jB(a)
if(s!=null)return s
return"minified:"+a},
l2(a,b){var s=a.tR[b]
while(typeof s=="string")s=a.tR[s]
return s},
l1(a,b){var s,r,q,p,o,n=a.eT,m=n[b]
if(m==null)return A.h_(a,b,!1)
else if(typeof m=="number"){s=m
r=A.cE(a,5,"#")
q=A.h0(s)
for(p=0;p<s;++p)q[p]=r
o=A.cD(a,b,q)
n[b]=o
return o}else return m},
l0(a,b){return A.j3(a.tR,b)},
l_(a,b){return A.j3(a.eT,b)},
h_(a,b,c){var s,r=a.eC,q=r.get(b)
if(q!=null)return q
s=A.j1(a,null,b,!1)
r.set(b,s)
return s},
cF(a,b,c){var s,r,q=b.z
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
q=A.hZ(a,b,c.w===9?c.y:[c])
p.set(s,q)
return q},
j1(a,b,c,d){return A.kS(A.kM(a,b,c,d))},
aW(a,b){b.a=A.lm
b.b=A.ln
return b},
cE(a,b,c){var s,r,q=a.eC.get(c)
if(q!=null)return q
s=new A.ax(null,null)
s.w=b
s.as=c
r=A.aW(a,s)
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
if(!A.bm(b))if(!(b===t.a||b===t.T))if(s!==6)r=s===7&&A.bJ(b.x)
if(r)return b
else if(s===1)return t.a}q=new A.ax(null,null)
q.w=6
q.x=b
q.as=c
return A.aW(a,q)},
iZ(a,b,c){var s,r=b.as+"/",q=a.eC.get(r)
if(q!=null)return q
s=A.kW(a,b,r,c)
a.eC.set(r,s)
return s},
kW(a,b,c,d){var s,r
if(d){s=b.w
if(A.bm(b)||b===t.K)return b
else if(s===1)return A.cD(a,"aw",[b])
else if(b===t.a||b===t.T)return t.eH}r=new A.ax(null,null)
r.w=7
r.x=b
r.as=c
return A.aW(a,r)},
kZ(a,b){var s,r,q=""+b+"^",p=a.eC.get(q)
if(p!=null)return p
s=new A.ax(null,null)
s.w=13
s.x=b
s.as=q
r=A.aW(a,s)
a.eC.set(q,r)
return r},
cC(a){var s,r,q,p=a.length
for(s="",r="",q=0;q<p;++q,r=",")s+=r+a[q].as
return s},
kV(a){var s,r,q,p,o,n=a.length
for(s="",r="",q=0;q<n;q+=3,r=","){p=a[q]
o=a[q+1]?"!":":"
s+=r+p+o+a[q+2].as}return s},
cD(a,b,c){var s,r,q,p=b
if(c.length>0)p+="<"+A.cC(c)+">"
s=a.eC.get(p)
if(s!=null)return s
r=new A.ax(null,null)
r.w=8
r.x=b
r.y=c
if(c.length>0)r.c=c[0]
r.as=p
q=A.aW(a,r)
a.eC.set(p,q)
return q},
hZ(a,b,c){var s,r,q,p,o,n
if(b.w===9){s=b.x
r=b.y.concat(c)}else{r=c
s=b}q=s.as+(";<"+A.cC(r)+">")
p=a.eC.get(q)
if(p!=null)return p
o=new A.ax(null,null)
o.w=9
o.x=s
o.y=r
o.as=q
n=A.aW(a,o)
a.eC.set(q,n)
return n},
j0(a,b,c){var s,r,q="+"+(b+"("+A.cC(c)+")"),p=a.eC.get(q)
if(p!=null)return p
s=new A.ax(null,null)
s.w=10
s.x=b
s.y=c
s.as=q
r=A.aW(a,s)
a.eC.set(q,r)
return r},
iY(a,b,c){var s,r,q,p,o,n=b.as,m=c.a,l=m.length,k=c.b,j=k.length,i=c.c,h=i.length,g="("+A.cC(m)
if(j>0){s=l>0?",":""
g+=s+"["+A.cC(k)+"]"}if(h>0){s=l>0?",":""
g+=s+"{"+A.kV(i)+"}"}r=n+(g+")")
q=a.eC.get(r)
if(q!=null)return q
p=new A.ax(null,null)
p.w=11
p.x=b
p.y=c
p.as=r
o=A.aW(a,p)
a.eC.set(r,o)
return o},
i_(a,b,c,d){var s,r=b.as+("<"+A.cC(c)+">"),q=a.eC.get(r)
if(q!=null)return q
s=A.kX(a,b,c,r,d)
a.eC.set(r,s)
return s},
kX(a,b,c,d,e){var s,r,q,p,o,n,m,l
if(e){s=c.length
r=A.h0(s)
for(q=0,p=0;p<s;++p){o=c[p]
if(o.w===1){r[p]=o;++q}}if(q>0){n=A.bi(a,b,r,0)
m=A.bG(a,c,r,0)
return A.i_(a,n,m,c!==m)}}l=new A.ax(null,null)
l.w=12
l.x=b
l.y=c
l.as=d
return A.aW(a,l)},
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
case 59:k.push(A.bg(a.u,a.e,k.pop()))
break
case 94:k.push(A.kZ(a.u,k.pop()))
break
case 35:k.push(A.cE(a.u,5,"#"))
break
case 64:k.push(A.cE(a.u,2,"@"))
break
case 126:k.push(A.cE(a.u,3,"~"))
break
case 60:k.push(a.p)
a.p=k.length
break
case 62:A.kQ(a,k)
break
case 38:A.kP(a,k)
break
case 63:p=a.u
k.push(A.j_(p,A.bg(p,a.e,k.pop()),a.n))
break
case 47:p=a.u
k.push(A.iZ(p,A.bg(p,a.e,k.pop()),a.n))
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
return A.bg(a.u,a.e,m)},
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
if(n==null)A.bo('No "'+p+'" in "'+A.kv(o)+'"')
d.push(A.cF(s,o,n))}else d.push(p)
return m},
kQ(a,b){var s,r=a.u,q=A.iU(a,b),p=b.pop()
if(typeof p=="string")b.push(A.cD(r,p,q))
else{s=A.bg(r,a.e,p)
switch(s.w){case 11:b.push(A.i_(r,s,q,a.n))
break
default:b.push(A.hZ(r,s,q))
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
r=A.bg(p,a.e,o)
q=new A.dU()
q.a=s
q.b=n
q.c=m
b.push(A.iY(p,r,q))
return
case-4:b.push(A.j0(p,b.pop(),s))
return
default:throw A.k(A.cN("Unexpected state under `()`: "+A.z(o)))}},
kP(a,b){var s=b.pop()
if(0===s){b.push(A.cE(a.u,1,"0&"))
return}if(1===s){b.push(A.cE(a.u,4,"1&"))
return}throw A.k(A.cN("Unexpected extended operation "+A.z(s)))},
iU(a,b){var s=b.splice(a.p)
A.iW(a.u,a.e,s)
a.p=b.pop()
return s},
bg(a,b,c){if(typeof c=="string")return A.cD(a,c,a.sEA)
else if(typeof c=="number"){b.toString
return A.kR(a,b,c)}else return c},
iW(a,b,c){var s,r=c.length
for(s=0;s<r;++s)c[s]=A.bg(a,b,c[s])},
kT(a,b,c){var s,r=c.length
for(s=2;s<r;s+=3)c[s]=A.bg(a,b,c[s])},
kR(a,b,c){var s,r,q=b.w
if(q===9){if(c===0)return b.x
s=b.y
r=s.length
if(c<=r)return s[c-1]
c-=r
b=b.x
q=b.w}else if(c===0)return b
if(q!==8)throw A.k(A.cN("Indexed base must be an interface type"))
s=b.y
if(c<=s.length)return s[c-1]
throw A.k(A.cN("Bad index "+c+" for "+b.k(0)))},
ml(a,b,c){var s,r=b.d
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
return A.X(a,A.hQ(a,b),c,d,e)}if(s===6)return A.X(a,p,c,d,e)&&A.X(a,b.x,c,d,e)
if(q===7){if(A.X(a,b,c,d.x,e))return!0
return A.X(a,b,c,A.hQ(a,d),e)}if(q===6)return A.X(a,b,c,p,e)||A.X(a,b,c,d.x,e)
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
if(!A.X(a,j,c,i,e)||!A.X(a,i,e,j,c))return!1}return A.jc(a,b.x,c,d.x,e)}if(q===11){if(b===t.g)return!0
if(p)return!1
return A.jc(a,b,c,d,e)}if(s===8){if(q!==8)return!1
return A.lt(a,b,c,d,e)}if(o&&q===10)return A.ly(a,b,c,d,e)
return!1},
jc(a3,a4,a5,a6,a7){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a,a0,a1,a2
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
lt(a,b,c,d,e){var s,r,q,p,o,n=b.x,m=d.x
while(n!==m){s=a.tR[n]
if(s==null)return!1
if(typeof s=="string"){n=s
continue}r=s[m]
if(r==null)return!1
q=r.length
p=q>0?new Array(q):v.typeUniverse.sEA
for(o=0;o<q;++o)p[o]=A.cF(a,b,r[o])
return A.j4(a,p,null,c,d.y,e)}return A.j4(a,b.y,null,c,d.y,e)},
j4(a,b,c,d,e,f){var s,r=b.length
for(s=0;s<r;++s)if(!A.X(a,b[s],d,e[s],f))return!1
return!0},
ly(a,b,c,d,e){var s,r=b.y,q=d.y,p=r.length
if(p!==q.length)return!1
if(b.x!==d.x)return!1
for(s=0;s<p;++s)if(!A.X(a,r[s],c,q[s],e))return!1
return!0},
bJ(a){var s=a.w,r=!0
if(!(a===t.a||a===t.T))if(!A.bm(a))if(s!==6)r=s===7&&A.bJ(a.x)
return r},
bm(a){var s=a.w
return s===2||s===3||s===4||s===5||a===t.X},
j3(a,b){var s,r,q=Object.keys(b),p=q.length
for(s=0;s<p;++s){r=q[s]
a[r]=b[r]}},
h0(a){return a>0?new Array(a):v.typeUniverse.sEA},
ax:function ax(a,b){var _=this
_.a=a
_.b=b
_.r=_.f=_.d=_.c=null
_.w=0
_.as=_.Q=_.z=_.y=_.x=null},
dU:function dU(){this.c=this.b=this.a=null},
fZ:function fZ(a){this.a=a},
dT:function dT(){},
cB:function cB(a){this.a=a},
kG(){var s,r,q
if(self.scheduleImmediate!=null)return A.m0()
if(self.MutationObserver!=null&&self.document!=null){s={}
r=self.document.createElement("div")
q=self.document.createElement("span")
s.a=null
new self.MutationObserver(A.hg(new A.fB(s),1)).observe(r,{childList:true})
return new A.fA(s,r,q)}else if(self.setImmediate!=null)return A.m1()
return A.m2()},
kH(a){self.scheduleImmediate(A.hg(new A.fC(t.M.a(a)),0))},
kI(a){self.setImmediate(A.hg(new A.fD(t.M.a(a)),0))},
kJ(a){t.M.a(a)
A.kU(0,a)},
kU(a,b){var s=new A.fX()
s.cn(a,b)
return s},
jg(a){return new A.dQ(new A.T($.O,a.h("T<0>")),a.h("dQ<0>"))},
j8(a,b){a.$2(0,null)
b.b=!0
return b.a},
i1(a,b){A.la(a,b)},
j7(a,b){b.b2(a)},
j6(a,b){b.b4(A.aM(a),A.bk(a))},
la(a,b){var s,r,q=new A.h2(b),p=new A.h3(b)
if(a instanceof A.T)a.bQ(q,p,t.z)
else{s=t.z
if(a instanceof A.T)a.cb(q,p,s)
else{r=new A.T($.O,t.c)
r.a=8
r.c=a
r.bQ(q,p,s)}}},
jl(a){var s=function(b,c){return function(d,e){while(true){try{b(d,e)
break}catch(q){e=q
d=c}}}}(a,1),r=$.O
return r.bI(r,t.as.a(new A.hf(s)),t.H,t.S,t.z)},
iX(a,b,c){return 0},
e9(a){var s
if(t.C.b(a)){s=a.ga1()
if(s!=null)return s}return B.F},
lp(a,b){var s=$.O
if(s===B.q)return null
s.cH(s,a,b)
return null},
lq(a,b){if($.O!==B.q)A.lp(a,b)
if(b==null)if(t.C.b(a)){b=a.ga1()
if(b==null){A.iK(a,B.F)
b=B.F}}else b=B.F
else if(t.C.b(a))A.iK(a,b)
return new A.ap(a,b)},
hX(a,b,c){var s,r,q,p,o,n={},m=n.a=a
for(s=t.c;r=m.a,(r&4)!==0;m=a){a=s.a(m.c)
n.a=a}if(m===b){s=A.kw()
b.aJ(new A.ap(new A.aE(!0,m,null,"Cannot complete a future with itself"),s))
return}q=b.a&1
s=m.a=r|q
if((s&24)===0){p=t.F.a(b.c)
b.a=b.a&1|4
b.c=m
m.bG(p)
return}if(!c)if(b.c==null)m=(s&16)===0||q!==0
else m=!1
else m=!0
if(m){p=b.a5()
b.ad(n.a)
A.bd(b,p)
return}b.a^=2
o=b.b
o.a6(o,new A.fL(n,b))},
bd(a,b){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e={},d=e.a=a
for(s=t.n,r=t.F;;){q={}
p=d.a
o=(p&16)===0
n=!o
if(b==null){if(n&&(p&1)===0){m=s.a(d.c)
d=d.b
d.aS(d,m.a,m.b)}return}q.a=b
l=b.a
for(d=b;l!=null;d=l,l=k){d.a=null
A.bd(e.a,d)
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
if((d&15)===8)new A.fP(q,e,n).$0()
else if(o){if((d&1)!==0)new A.fO(q,j).$0()}else if((d&2)!==0)new A.fN(e,q).$0()
if(h!=null)$.O=h
d=q.c
if(d instanceof A.T){p=q.a.$ti
p=p.h("aw<2>").b(d)||!p.y[1].b(d)}else p=!1
if(p){g=q.a.b
if((d.a&24)!==0){f=r.a(g.c)
g.c=null
b=g.ag(f)
g.a=d.a&30|g.a&1
g.c=d.c
e.a=d
continue}else A.hX(d,g,!0)
return}}g=q.a.b
f=r.a(g.c)
g.c=null
b=g.ag(f)
d=q.b
p=q.c
if(!d){g.$ti.c.a(p)
g.a=8
g.c=p}else{s.a(p)
g.a=g.a&1|16
g.c=p}e.a=g
d=g}},
lH(a,b){var s=t.Q
if(s.b(a))return b.bI(b,s.a(a),t.z,t.K,t.j)
s=t.v
if(s.b(a))return b.aY(b,s.a(a),t.z,t.K)
throw A.k(A.cL(a,"onError",u.c))},
lD(){var s,r
for(s=$.bF;s!=null;s=$.bF){$.cH=null
r=s.b
$.bF=r
if(r==null)$.cG=null
s.a.$0()}},
lS(){$.i4=!0
try{A.lD()}finally{$.cH=null
$.i4=!1
if($.bF!=null)$.ik().$1(A.jn())}},
jk(a){var s=new A.dR(a),r=$.cG
if(r==null){$.bF=$.cG=s
if(!$.i4)$.ik().$1(A.jn())}else $.cG=r.b=s},
lK(a){var s,r,q,p=$.bF
if(p==null){A.jk(a)
$.cH=$.cG
return}s=new A.dR(a)
r=$.cH
if(r==null){s.b=p
$.bF=$.cH=s}else{q=r.b
s.b=q
$.cH=r.b=s
if(q==null)$.cG=s}},
hz(a){var s=$.O
if(B.q===s){A.i5(B.q,a)
return}A.i5(s,s.bJ(s,a,t.H))
return},
mF(a,b){A.i8(a,"stream",t.K)
return new A.dY(b.h("dY<0>"))},
lI(a,b){A.lK(new A.h9(a,b))},
i5(a,b){if(B.q!==a)b=a.dg(b,t.H)
A.jk(b)},
fB:function fB(a){this.a=a},
fA:function fA(a,b,c){this.a=a
this.b=b
this.c=c},
fC:function fC(a){this.a=a},
fD:function fD(a){this.a=a},
fX:function fX(){},
fY:function fY(a,b){this.a=a
this.b=b},
dQ:function dQ(a,b){this.a=a
this.b=!1
this.$ti=b},
h2:function h2(a){this.a=a},
h3:function h3(a){this.a=a},
hf:function hf(a){this.a=a},
aa:function aa(a,b){var _=this
_.a=a
_.e=_.d=_.c=_.b=null
_.$ti=b},
bE:function bE(a,b){this.a=a
this.$ti=b},
ap:function ap(a,b){this.a=a
this.b=b},
dS:function dS(){},
cn:function cn(a,b){this.a=a
this.$ti=b},
bc:function bc(a,b,c,d,e){var _=this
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
fI:function fI(a,b){this.a=a
this.b=b},
fM:function fM(a,b){this.a=a
this.b=b},
fL:function fL(a,b){this.a=a
this.b=b},
fK:function fK(a,b){this.a=a
this.b=b},
fJ:function fJ(a,b){this.a=a
this.b=b},
fP:function fP(a,b,c){this.a=a
this.b=b
this.c=c},
fQ:function fQ(a,b){this.a=a
this.b=b},
fR:function fR(a){this.a=a},
fO:function fO(a,b){this.a=a
this.b=b},
fN:function fN(a,b){this.a=a
this.b=b},
dR:function dR(a){this.a=a
this.b=null},
dA:function dA(){},
fm:function fm(a,b){this.a=a
this.b=b},
fn:function fn(a,b){this.a=a
this.b=b},
dY:function dY(a){this.$ti=a},
fx:function fx(){},
fy:function fy(a,b,c){this.a=a
this.b=b
this.c=c},
fz:function fz(a,b,c){this.a=a
this.b=b
this.c=c},
h9:function h9(a,b){this.a=a
this.b=b},
ko(a,b){return new A.aF(a.h("@<0>").v(b).h("aF<1,2>"))},
aC(a,b,c){return b.h("@<0>").v(c).h("iC<1,2>").a(A.mb(a,new A.aF(b.h("@<0>").v(c).h("aF<1,2>"))))},
a3(a,b){return new A.aF(a.h("@<0>").v(b).h("aF<1,2>"))},
eN(a){return new A.bf(a.h("bf<0>"))},
kp(a,b){return b.h("iD<0>").a(A.mc(a,new A.bf(b.h("bf<0>"))))},
hY(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
b8(a,b,c){var s=A.ko(b,c)
s.H(0,a)
return s},
hP(a){var s,r
if(A.id(a))return"{...}"
s=new A.by("")
try{r={}
B.a.B($.ao,a)
s.a+="{"
r.a=!0
a.P(0,new A.eP(r,s))
s.a+="}"}finally{if(0>=$.ao.length)return A.E($.ao,-1)
$.ao.pop()}r=s.a
return r.charCodeAt(0)==0?r:r},
bf:function bf(a){var _=this
_.a=0
_.f=_.e=_.d=_.c=_.b=null
_.r=0
_.$ti=a},
dX:function dX(a){this.a=a
this.c=this.b=null},
ct:function ct(a,b,c){var _=this
_.a=a
_.b=b
_.d=_.c=null
_.$ti=c},
A:function A(){},
H:function H(){},
eO:function eO(a){this.a=a},
eP:function eP(a,b){this.a=a
this.b=b},
aS:function aS(){},
cz:function cz(){},
lF(a,b){var s,r,q,p=null
try{p=JSON.parse(a)}catch(r){s=A.aM(r)
q=A.iw(String(s),null)
throw A.k(q)}q=A.h4(p)
return q},
h4(a){var s
if(a==null)return null
if(typeof a!="object")return a
if(!Array.isArray(a))return new A.dV(a,Object.create(null))
for(s=0;s<a.length;++s)a[s]=A.h4(a[s])
return a},
iB(a,b,c){return new A.c_(a,b)},
lc(a){return a.dY()},
kK(a,b){return new A.fT(a,[],A.m7())},
kL(a,b,c){var s,r=new A.by(""),q=A.kK(r,b)
q.aG(a)
s=r.a
return s.charCodeAt(0)==0?s:s},
dV:function dV(a,b){this.a=a
this.b=b
this.c=null},
dW:function dW(a){this.a=a},
cQ:function cQ(){},
cS:function cS(){},
c_:function c_(a,b){this.a=a
this.b=b},
db:function db(a,b){this.a=a
this.b=b},
eI:function eI(){},
eK:function eK(a){this.b=a},
eJ:function eJ(a){this.a=a},
fU:function fU(){},
fV:function fV(a,b){this.a=a
this.b=b},
fT:function fT(a,b,c){this.c=a
this.a=b
this.b=c},
hJ(a){},
ka(a,b){a=A.a2(a,new Error())
if(a==null)a=A.ah(a)
a.stack=b.k(0)
throw a},
iE(a,b,c,d){var s,r=c?J.kk(a,d):J.kj(a,d)
if(a!==0&&b!=null)for(s=0;s<r.length;++s)r[s]=b
return r},
iF(a,b,c){var s,r=A.n([],c.h("C<0>"))
for(s=J.bp(a);s.m();)B.a.B(r,c.a(s.gq()))
if(b)return r
r.$flags=1
return r},
aH(a,b){var s,r=A.n([],b.h("C<0>"))
for(s=a.gt(a);s.m();)B.a.B(r,s.gq())
return r},
dv(a,b,c){return new A.bW(a,A.iA(a,!1,b,!1,c,""))},
iO(a,b,c){var s=J.bp(b)
if(!s.m())return a
if(c.length===0){do a+=A.z(s.gq())
while(s.m())}else{a+=A.z(s.gq())
while(s.m())a=a+c+A.z(s.gq())}return a},
kw(){return A.bk(new Error())},
cT(a){if(typeof a=="number"||A.i3(a)||a==null)return J.w(a)
if(typeof a=="string")return JSON.stringify(a)
return A.iJ(a)},
kb(a,b){A.i8(a,"error",t.K)
A.i8(b,"stackTrace",t.j)
A.ka(a,b)},
cN(a){return new A.cM(a)},
cK(a,b){return new A.aE(!1,null,b,a)},
cL(a,b,c){return new A.aE(!0,a,b,c)},
kr(a,b){return new A.cc(null,null,!0,a,b,"Value not in range")},
cd(a,b,c,d,e){return new A.cc(b,c,!0,a,d,"Invalid value")},
kt(a,b,c){if(0>a||a>c)throw A.k(A.cd(a,0,c,"start",null))
if(b!=null){if(a>b||b>c)throw A.k(A.cd(b,a,c,"end",null))
return b}return c},
ks(a,b){if(a<0)throw A.k(A.cd(a,0,null,b,null))
return a},
iy(a,b,c,d){return new A.d5(b,!0,a,d,"Index out of range")},
dL(a){return new A.ck(a)},
hV(a){return new A.dJ(a)},
aU(a){return new A.b9(a)},
ae(a){return new A.cR(a)},
iw(a,b){return new A.eA(a,b)},
ki(a,b,c){var s,r
if(A.id(a)){if(b==="("&&c===")")return"(...)"
return b+"..."+c}s=A.n([],t.s)
B.a.B($.ao,a)
try{A.lC(a,s)}finally{if(0>=$.ao.length)return A.E($.ao,-1)
$.ao.pop()}r=A.iO(b,t.e.a(s),", ")+c
return r.charCodeAt(0)==0?r:r},
hK(a,b,c){var s,r
if(A.id(a))return b+"..."+c
s=new A.by(b)
B.a.B($.ao,a)
try{r=s
r.a=A.iO(r.a,a,", ")}finally{if(0>=$.ao.length)return A.E($.ao,-1)
$.ao.pop()}s.a+=c
r=s.a
return r.charCodeAt(0)==0?r:r},
lC(a,b){var s,r,q,p,o,n,m,l=a.gt(a),k=0,j=0
for(;;){if(!(k<80||j<3))break
if(!l.m())return
s=A.z(l.gq())
B.a.B(b,s)
k+=s.length+2;++j}if(!l.m()){if(j<=5)return
if(0>=b.length)return A.E(b,-1)
r=b.pop()
if(0>=b.length)return A.E(b,-1)
q=b.pop()}else{p=l.gq();++j
if(!l.m()){if(j<=4){B.a.B(b,A.z(p))
return}r=A.z(p)
if(0>=b.length)return A.E(b,-1)
q=b.pop()
k+=r.length+2}else{o=l.gq();++j
for(;l.m();p=o,o=n){n=l.gq();++j
if(j>100){for(;;){if(!(k>75&&j>3))break
if(0>=b.length)return A.E(b,-1)
k-=b.pop().length+2;--j}B.a.B(b,"...")
return}}q=A.z(p)
r=A.z(o)
k+=r.length+q.length+4}}if(j>b.length+2){k+=5
m="..."}else m=null
for(;;){if(!(k>80&&b.length>3))break
if(0>=b.length)return A.E(b,-1)
k-=b.pop().length+2
if(m==null){k+=5
m="..."}}if(m!=null)B.a.B(b,m)
B.a.B(b,q)
B.a.B(b,r)},
iG(a,b,c,d,e){return new A.b0(a,b.h("@<0>").v(c).v(d).v(e).h("b0<1,2,3,4>"))},
iH(a,b,c,d){var s
if(B.K===c){s=B.t.gF(a)
b=J.aA(b)
return A.hU(A.aV(A.aV($.hE(),s),b))}if(B.K===d){s=B.t.gF(a)
b=J.aA(b)
c=J.aA(c)
return A.hU(A.aV(A.aV(A.aV($.hE(),s),b),c))}s=B.t.gF(a)
b=J.aA(b)
c=J.aA(c)
d=J.aA(d)
d=A.hU(A.aV(A.aV(A.aV(A.aV($.hE(),s),b),c),d))
return d},
fE:function fE(){},
K:function K(){},
cM:function cM(a){this.a=a},
aJ:function aJ(){},
aE:function aE(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
cc:function cc(a,b,c,d,e,f){var _=this
_.e=a
_.f=b
_.a=c
_.b=d
_.c=e
_.d=f},
d5:function d5(a,b,c,d,e){var _=this
_.f=a
_.a=b
_.b=c
_.c=d
_.d=e},
ck:function ck(a){this.a=a},
dJ:function dJ(a){this.a=a},
b9:function b9(a){this.a=a},
cR:function cR(a){this.a=a},
dq:function dq(){},
ci:function ci(){},
fH:function fH(a){this.a=a},
eA:function eA(a,b){this.a=a
this.b=b},
d:function d(){},
v:function v(a,b,c){this.a=a
this.b=b
this.$ti=c},
a8:function a8(){},
r:function r(){},
e0:function e0(){},
by:function by(a){this.a=a},
cU:function cU(a,b){this.a=a
this.$ti=b},
ea:function ea(){},
iS(a){var s,r,q,p,o,n=null,m=A.U(A.e(v.G.document).activeElement)
if(m==null||!A.e1(a.contains(m)))return n
s=A.u(m.tagName).toLowerCase()
if(s==="input"){r=A.u(m.value)
q=A.u(m.id).length===0?n:A.u(m.id)
p=A.u(m.name).length===0?n:A.u(m.name)
o=A.u(m.type).length===0?n:A.u(m.type)
return new A.dN("input",r,q,p,o,A.iR(a,m),A.i0(m.selectionStart),A.i0(m.selectionEnd))}if(s==="textarea"){r=A.u(m.value)
q=A.u(m.id).length===0?n:A.u(m.id)
p=A.u(m.name).length===0?n:A.u(m.name)
return new A.dN("textarea",r,q,p,n,A.iR(a,m),A.J(m.selectionStart),A.J(m.selectionEnd))}return n},
iR(a,b){var s,r,q,p,o,n=A.n([],t.dC),m=n.$flags|0,l=b
for(;;){s=l!==a
if(!s)break
r=A.U(l.parentNode)
if(r==null)return null
q=A.e(r.childNodes)
o=0
for(;;){if(!(o<A.J(q.length))){p=-1
break}if(A.U(q.item(o))===l){p=o
break}++o}if(p===-1)return null
m&1&&A.e6(n,"insert",2)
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
co:function co(a,b,c){var _=this
_.a=a
_.b=b
_.c=null
_.d=c
_.f=_.e=!1},
dN:function dN(a,b,c,d,e,f,g,h){var _=this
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
av(a,b,c,d,e){var s,r,q,p,o,n,m,l="className",k=null,j="style",i=a.i(0,l),h=i==null?k:J.w(i),g=a.i(0,j)
i=c==null
s=i?k:c.T()
if(s==null)s=B.b
A:{if(t.I.b(g)){r=g
break A}if(typeof g=="string"){r=A.aC(["_cssText",g],t.N,t.X)
break A}r=B.b
break A}q=A.js(d,B.b,s,e,r)
r=t.N
s=t.X
p=A.b8(a,r,s)
p.V(0,j)
if(i)o=k
else o=c.a9!=null||c.aa!=null||c.ab!=null||c.ac!=null||c.a8!=null||c.aw!=null||c.az!=null||c.aA!=null||c.aB!=null||c.aC!=null
if(o===!0){c.toString
n="flint-s-"+B.t.dN(A.lR(A.lM(c)),36)}else n=k
m=A.mm(A.n([h,b,n],t.d4))
s=A.b8(p,r,s)
if(m.length!==0)s.j(0,l,m)
if(n!=null){c.toString
s.j(0,"_flintStyleCss",A.lL(n,c))}if(q.a!==0){if(typeof g=="string"){i=i?k:c.T()
i=new A.ac(A.n([A.hA(A.js(d,B.b,i==null?B.b:i,e,B.b)),g],t.s),t.h.a(new A.hw()),t.B).E(0,"; ")}else i=q
s.j(0,j,i)}return s},
js(a,b,c,d,e){var s,r,q,p,o,n,m=A.a3(t.N,t.X)
for(s=[a,b,c,d,e],r=s.length,q=0;q<r;++q)for(p=s[q].gJ(),p=p.gt(p);p.m();){o=p.gq()
n=o.b
if(n!=null&&o.a!=="_cssText")m.j(0,o.a,n)}return m},
aD(a,b){var s,r,q=[]
if(a!=null)q.push(a)
B.a.H(q,b)
s=A.a1(q)
r=s.h("M<1,x>")
q=A.aH(new A.M(q,s.h("x(1)").a(A.ia()),r),r.h("a7.E"))
q.$flags=1
return q},
mv(a){var s
if(a instanceof A.x)return a
if(a instanceof A.V)return new A.b3(a)
if(t.e.b(a))return new A.b4(J.im(a,A.ia(),t.w).cc(0,!1))
s=a==null?null:J.w(a)
return new A.aO(s==null?"":s)},
mm(a){var s=A.a1(a)
return new A.a_(new A.ac(a,s.h("P(1)").a(new A.hs()),s.h("ac<1>")),s.h("c(1)").a(new A.ht()),s.h("a_<1,c>")).E(0," ")},
hA(a){var s=A.q(a).h("I<1,2>")
return new A.a_(new A.ac(new A.I(a,s),s.h("P(d.E)").a(new A.hB()),s.h("ac<d.E>")),s.h("c(d.E)").a(new A.hC()),s.h("a_<d.E,c>")).E(0,"; ")},
lL(a,b){var s,r,q,p,o,n=A.n([],t.s)
for(s=b.gbm(),s=new A.I(s,A.q(s).h("I<1,2>")).gt(0),r="."+a;s.m();){q=s.d
p=A.i7(q.b.T())
if(p.length===0)continue
B.a.B(n,r+q.a+" { "+p+"; }")}for(s=b.gca(),s=new A.I(s,A.q(s).h("I<1,2>")).gt(0);s.m();){q=s.d
p=A.i7(q.b.T())
if(p.length===0)continue
o=q.a.c
B.a.B(n,'[data-theme="'+o+'"] .'+a+", ."+a+'[data-theme="'+o+'"] { '+p+"; }")}for(s=b.gbU(),s=new A.I(s,A.q(s).h("I<1,2>")).gt(0);s.m();){q=s.d
p=A.i7(q.b.T())
if(p.length===0)continue
B.a.B(n,"@media (min-width: "+q.a.c+"px) { ."+a+" { "+p+"; } }")}return B.a.E(n,"\n")},
lM(a){var s,r=a.gbm(),q=A.q(r).h("I<1,2>"),p=t.N
r=A.aH(A.c4(new A.I(r,q),q.h("c(d.E)").a(new A.ha()),q.h("d.E"),p),p)
q=a.gca()
s=A.q(q).h("I<1,2>")
B.a.H(r,A.c4(new A.I(q,s),s.h("c(d.E)").a(new A.hb()),s.h("d.E"),p))
s=a.gbU()
q=A.q(s).h("I<1,2>")
B.a.H(r,A.c4(new A.I(s,q),q.h("c(d.E)").a(new A.hc()),q.h("d.E"),p))
return B.a.E(r,"|")},
i7(a){var s=A.q(a).h("I<1,2>")
return new A.a_(new A.ac(new A.I(a,s),s.h("P(d.E)").a(new A.hd()),s.h("ac<d.E>")),s.h("c(d.E)").a(new A.he()),s.h("a_<d.E,c>")).E(0,"; ")},
lR(a){var s,r,q,p
for(s=new A.bN(a),r=t.e8,s=new A.aG(s,s.gn(0),r.h("aG<A.E>")),r=r.h("A.E"),q=2166136261;s.m();){p=s.d
q=((q^(p==null?r.a(p):p))>>>0)*16777619>>>0}return q},
hw:function hw(){},
hs:function hs(){},
ht:function ht(){},
hB:function hB(){},
hC:function hC(){},
ha:function ha(){},
hb:function hb(){},
hc:function hc(){},
hd:function hd(){},
he:function he(){},
x:function x(){},
aO:function aO(a){this.a=a},
b4:function b4(a){this.a=a},
a6:function a6(a,b,c){this.a=a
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
return new A.bS(q,s)},
m8(a,b,a0){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=null,e="from",d="to",c={}
c.a=s
c.a=null
r=v.G
q=A.U(A.e(r.document).querySelector(a))
if(q==null)throw A.k(A.aU('No element found for selector "'+a+'".'))
p=A.au(q.getAttribute("data-flint-flavor"))
if(p==null){p=A.U(A.e(r.document).querySelector('meta[name="flint-flavor"]'))
p=p==null?f:A.au(p.getAttribute("content"))
o=p}else o=p
if(o==null)o=""
if(o.length!==0)B.c.K(o.toLowerCase())
n=A.ll(a0,f,f)
p=n!=null
if(p&&A.au(q.getAttribute("data-theme"))==null)q.setAttribute("data-theme",n.c)
if(p){p=$.hF()
p.b=B.E
p.c="flint.theme.mode"
p.d=q
m=p.a
l=p.dc()
if(l==null)l=p.dd()
if(l==null)l=n
m.a=m.$ti.c.a(l)
m.c8()
p.bs(m.a)}p=t.q
A.ig(A.iL(f,f,f,A.n([new A.aI("flint-spin",A.n([new A.Z(e,A.a(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.am("rotate("+A.i(0,!1)+")"),f,f,f,f,f,f,f,f)),new A.Z(d,A.a(f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,f,new A.am("rotate("+A.i("360deg",!1)+")"),f,f,f,f,f,f,f,f))],p)),new A.aI("flint-fade-in",A.n([new A.Z(e,B.be),new A.Z(d,B.bs)],p)),new A.aI("flint-slide-up",A.n([new A.Z(e,B.br),new A.Z(d,B.a4)],p)),new A.aI("flint-slide-down",A.n([new A.Z(e,B.bG),new A.Z(d,B.a4)],p)),new A.aI("flint-scale-in",A.n([new A.Z(e,B.bC),new A.Z(d,B.bk)],p))],t.O),f,"flint-animations",f,f))
k=A.l3(f,f,f)
if(k!=null)A.ig(k)
A.ig(a0)
for(j=0;!1;++j)A.mq(B.dl[j])
i=A.au(q.getAttribute("data-flint-page"))
if(i==null||B.c.K(i).length===0)A.bo(A.aU("Missing data-flint-page payload on Flint app root."))
h=B.D.b6(i,f)
if(!t.P.b(h))A.bo(A.aU("Invalid Flint page payload."))
g=A.iv(h)
p=t.N
c.b=0
p=new A.hk(c,q,B.dm,b,f,f,new A.en(q,A.a3(p,t.k),A.eN(p)))
m=new A.hj(c,a,q,p)
p.$2(g,0)
A.e(r.window).addEventListener("flint:navigate",A.h8(new A.hh(m)))
A.e(r.window).addEventListener("popstate",A.h8(new A.hi(m)))},
l3(a,b,c){return null},
ll(a,b,c){var s=a.c
s=s==null?null:s.c
return s},
l8(a){if(t.P.b(a))return a
if(t.G.b(a))return a.bf(0,new A.h1(),t.N,t.z)
return B.ai},
le(a){var s,r=v.G,q=A.u(A.e(A.e(r.window).location).pathname),p=A.u(A.e(A.e(r.window).location).search),o=A.e(new r.XMLHttpRequest())
r=new A.T($.O,t.bJ)
s=new A.cn(r,t.cp)
o.open("GET",q+p,!0)
o.setRequestHeader("Accept","text/html")
p=t.bX
q=t.m
A.hW(o,"load",p.a(new A.h6(o,s,a)),!1,q)
A.hW(o,"error",p.a(new A.h7(s)),!1,q)
o.send()
return r},
lW(a){var s,r,q,p=A.dv("<title[^>]*>(.*?)</title>",!1,!0).dC(a)
if(p==null)return null
s=p.b
if(1>=s.length)return A.E(s,1)
r=s[1]
if(r==null)r=""
q=A.e(A.e(v.G.document).createElement("textarea"))
q.innerHTML=r
s=A.au(q.textContent)
return B.c.K(s==null?r:s)},
bS:function bS(a,b){this.a=a
this.b=b},
cX:function cX(){},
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
h1:function h1(){},
h6:function h6(a,b,c){this.a=a
this.b=b
this.c=c},
h7:function h7(a){this.a=a},
cr:function cr(a,b){this.a=a
this.b=b},
dy:function dy(a,b,c){this.a=a
this.b=b
this.$ti=c},
fl:function fl(a,b){this.a=a
this.b=b},
bx:function bx(a,b,c,d){var _=this
_.y=a
_.z=b
_.e=_.d=_.as=_.Q=null
_.f=!1
_.a=c
_.b=null
_.c=!1
_.$ti=d},
fk:function fk(a){this.a=a},
fj:function fj(){},
bK:function bK(){},
ee:function ee(){},
de:function de(){},
dM:function dM(){},
hG(a){return new A.f(a)},
eh(a,b,c,d){return new A.f("rgba("+a+", "+b+", "+c+", "+A.z(d)+")")},
a(a,b,c,d,e,f,g,h,i,j,k,l,m,n,o,p,q,r,s,a0,a1,a2,a3,a4,a5,a6,a7,a8,a9,b0,b1,b2,b3,b4,b5,b6,b7,b8,b9,c0,c1,c2,c3,c4,c5,c6,c7,c8,c9,d0,d1,d2,d3,d4,d5,d6,d7,d8,d9,e0,e1,e2,e3,e4,e5,e6,e7,e8,e9,f0,f1,f2,f3,f4,f5,f6,f7,f8,f9,g0,g1,g2,g3,g4,g5,g6,g7){return new A.l(e4,d0,g3,c0,d6,d3,d5,d2,a3,b6,b,c4,c3,a5,a7,b0,a8,a9,a6,b8,b9,e5,f8,e8,o,c5,g7,e0,e2,e3,p,e9,f0,d,d7,f9,e,d1,b3,b4,b5,c9,c6,r,f4,f7,f5,f6,g2,g5,e1,s,e7,f,e6,l,h,n,m,i,k,j,d9,f2,d8,b7,g,g1,g0,c,g4,c1,b1,b2,a,a2,q,f1,a4,c2,c8,a1,f3,d4,c7,g6,a0)},
lO(a){return null},
lE(a){return null},
ix(a,b){var s=A.a1(b)
return new A.d0("linear-gradient("+a+"deg, "+new A.M(b,s.h("c(1)").a(A.jx()),s.h("M<1,c>")).E(0,", ")+")")},
eB(a,b){var s=A.i(a,!1),r=A.a1(b)
return new A.d0("radial-gradient("+("circle at "+s)+", "+new A.M(b,r.h("c(1)").a(A.jx()),r.h("M<1,c>")).E(0,", ")+")")},
ec(a){var s
if(a.length===0)throw A.k(A.cL(a,"layers","Must not be empty."))
s=A.a1(a)
return new A.eb(new A.M(a,s.h("c(1)").a(A.mt()),s.h("M<1,c>")).E(0,", "))},
lk(a){A.ah(a)
if(a instanceof A.ab)return a.p()
return A.i(a,!1)},
lj(a){var s
if(typeof a=="number"){B.t.cg(a,1)
s=B.t.dM(a)
return""+s+"%"}return A.i(a,!1)},
kB(a,b){return new A.b(a,b)},
dG(a,b){return new A.b("color."+a,b)},
hN(a){return new A.Z("from",a)},
hO(a){return new A.Z("to",a)},
c1(a,b){return new A.Z(a,b)},
dC(a,b){return new A.aI(a,b)},
iL(a,b,c,d,e,f,g,h){return new A.fb(f,g,h,c,b,a,e,d)},
ih(a){var s=A.q(a).h("I<1,2>")
return new A.a_(new A.ac(new A.I(a,s),s.h("P(d.E)").a(new A.hx()),s.h("ac<d.E>")),s.h("c(d.E)").a(new A.hy()),s.h("a_<d.E,c>")).E(0,"; ")},
lN(a,b){if((b==null?null:B.c.K(J.w(b)).toLowerCase())!=="none")return""
return B.a.E(A.n([a+"::-webkit-scrollbar { width: 0; height: 0; display: none; }",a+"::-webkit-scrollbar-track { background: transparent; }",a+"::-webkit-scrollbar-thumb { background: transparent; }"],t.s),"\n")},
k9(a,b,c){return new A.m(c,null,a,b)},
k8(a){return new A.m(a,a,a,a)},
hH(a,b){return new A.m(b,a,b,a)},
iN(a){return new A.a0(""+a+"%")},
ad(a,b,c){return new A.aq(c,a,b)},
Y(a){return new A.aq(1,a,"solid")},
dE(a){return new A.am("translate3d("+A.i(0,!1)+", "+A.i(a,!1)+", "+A.i(0,!1)+")")},
iP(a){return new A.am("translateX("+A.i(a,!1)+")")},
dD(a){return new A.am("rotate("+A.i(a,!1)+")")},
hS(a){var s
if(a.length===0)throw A.k(A.cL(a,"transforms","Must not be empty."))
s=A.a1(a)
return new A.am(new A.M(a,s.h("c(1)").a(new A.fr()),s.h("M<1,c>")).E(0," "))},
hT(a,b,c){return new A.ay(a+" "+b+"ms "+c.a)},
kz(a){var s
if(a.length===0)throw A.k(A.cL(a,"transitions","Must not be empty."))
s=A.a1(a)
return new A.ay(new A.M(a,s.h("c(1)").a(new A.fs()),s.h("M<1,c>")).E(0,", "))},
i(a,b){A.e1(b)
if(a==null)return""
if(a instanceof A.b)return a.p()
if(a instanceof A.a0)return a.a
if(a instanceof A.aq)return a.p()
if(a instanceof A.a5)return a.p()
if(typeof a=="number")return b?B.ad.k(a):A.z(a)+"px"
return J.w(a)},
lZ(a){var s,r,q,p=A.a3(t.N,t.X)
for(s=new A.I(a,A.q(a).h("I<1,2>")).gt(0);s.m();){r=s.d
q=r.b
if(q!=null&&!J.S(q,""))p.j(0,r.a,q)}return p},
lJ(a){var s,r=B.c.K(a),q=A.dv("[^a-zA-Z0-9_-]+",!0,!1)
r=A.cI(r,q,"-")
q=A.dv("^-+|-+$",!0,!1)
s=A.cI(r,q,"")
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
_.bV=c8
_.bW=c9
_.bX=d0
_.bY=d1
_.an=d2
_.bZ=d3
_.ao=d4
_.ap=d5
_.dr=d6
_.aq=d7
_.ba=d8
_.ds=d9
_.bb=e0
_.dt=e1
_.c_=e2
_.bc=e3
_.ar=e4
_.au=e5
_.du=e6
_.c0=e7
_.c1=e8
_.av=e9
_.c2=f0
_.c3=f1
_.a8=f2
_.aw=f3
_.az=f4
_.aA=f5
_.dv=f6
_.dw=f7
_.dz=f8
_.dA=f9
_.dB=g0
_.aB=g1
_.aC=g2
_.a9=g3
_.aa=g4
_.ab=g5
_.ac=g6
_.aD=g7},
d0:function d0(a){this.a=a},
eb:function eb(a){this.a=a},
d1:function d1(a){this.a=a},
ab:function ab(a,b){this.a=a
this.b=b},
aB:function aB(a,b,c){this.c=a
this.a=b
this.b=c},
dH:function dH(a){this.a=a},
aj:function aj(a,b,c){this.c=a
this.a=b
this.b=c},
b:function b(a,b){this.a=a
this.b=b},
cY:function cY(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=d},
ez:function ez(a,b,c){this.a=a
this.b=b
this.c=c},
Z:function Z(a,b){this.a=a
this.b=b},
aI:function aI(a,b){this.a=a
this.b=b},
fp:function fp(){},
fq:function fq(){},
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
hx:function hx(){},
hy:function hy(){},
m:function m(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.d=d},
el:function el(a){this.a=a},
a0:function a0(a){this.a=a},
aq:function aq(a,b,c){this.a=a
this.b=b
this.c=c},
a5:function a5(a,b,c,d){var _=this
_.b=a
_.c=b
_.d=c
_.e=d},
am:function am(a){this.a=a},
fr:function fr(){},
fo:function fo(a){this.a=a},
cZ:function cZ(a){this.a=a},
ed:function ed(){},
fd:function fd(){},
ek:function ek(a){this.a=a},
dr:function dr(a){this.a=a},
ft:function ft(){},
em:function em(){},
fu:function fu(a){this.a=a},
ay:function ay(a){this.a=a},
fs:function fs(){},
hR:function hR(a){this.a=a},
b1:function b1(a,b,c){this.c=a
this.a=b
this.b=c},
cW:function cW(a,b,c){this.c=a
this.a=b
this.b=c},
e8:function e8(a,b){this.a=a
this.b=b},
c0:function c0(a,b,c){this.c=a
this.a=b
this.b=c},
cb:function cb(a,b,c){this.c=a
this.a=b
this.b=c},
aZ(a,b,c,d,e,f,g){var s=A.b8(e,t.N,t.X),r=e.i(0,"type")
s.j(0,"type",r==null?"button":r)
s.j(0,"onClick",d)
s=A.av(s,null,A.m3(!1,!1,B.bb,f,g).Z(c),B.b,B.b)
r=A.n([],t.Y)
B.a.H(r,A.aD(a==null?null:a,b))
return new A.br("button",s,r)},
br:function br(a,b,c){this.a=a
this.b=b
this.c=c},
fi:function fi(a,b,c){this.a=a
this.b=b
this.c=c},
ar(a,b,c){var s,r,q="currentColor",p=t.N,o=t.X,n=A.b8(B.b,p,o)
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
p=A.av(n,null,null,A.aC(["display","inline-block","width",s,"height",r,"color",b==null?q:b,"vertical-align","middle","flex-shrink",0],p,o),B.b)
o=A.n([],t.Y)
n=a.c
s=A.a1(n)
B.a.H(o,new A.M(n,s.h("x(1)").a(new A.eF()),s.h("M<1,x>")))
return new A.d3("svg",p,o)},
jb(a){return""+a+"px"},
ak:function ak(a,b){this.a=a
this.c=b},
B:function B(a){this.b=a},
d3:function d3(a,b,c){this.a=a
this.b=b
this.c=c},
eF:function eF(){},
t(a,b){return new A.bQ("div",A.av(B.b,null,b,B.b,B.b),A.aD(null,a))},
bQ:function bQ(a,b,c){this.a=a
this.b=b
this.c=c},
d4:function d4(a,b,c){this.a=a
this.b=b
this.c=c},
as(a,b,c,d,e){var s=A.b8(B.b,t.N,t.X)
s.j(0,"href",d)
if(e!=null)s.j(0,"target",e)
return new A.dd("a",A.av(s,null,c,B.b,B.b),A.aD(a,b))},
dd:function dd(a,b,c){this.a=a
this.b=b
this.c=c},
a4(a,b){var s=null,r=b.x
if(r===B.i)r=B.e
else if(r==null)r=B.e
return new A.dw("div",A.av(B.b,s,A.a(s,b.z,s,s,b.p4,b.ao,s,b.aq,s,s,s,s,s,s,b.fx,s,s,b.x2,b.an,s,s,s,r,s,s,s,B.c3,s,s,b.ay,s,s,s,b.rx,b.ry,b.y,s,s,s,b.d,s,s,b.as,s,b.fy,s,b.ab,s,s,b.b,s,s,b.f,b.aa,b.r,b.e,s,b.au,s,b.id,s,s,s,b.a,b.dx,b.ap,s,b.fr,s,s,s,b.ar,b.a9,b.xr,s,s,s,b.dy,b.p3,b.av,s,s,b.c,s,s,b.ac,b.go),B.dK,B.b),A.aD(s,a))},
dw:function dw(a,b,c){this.a=a
this.b=b
this.c=c},
m3(a,b,c,d,e){var s=null,r=$.jT().Z(A.m4(c)).Z(A.m5(e,d)),q=A.a(A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.am("scale(0.98)"),s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"none",s,s,s,s,s,s,s,s,s,s,s,s,new A.a5(0,0,3,A.jy(d)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"none",s,s,s,s,s,s,s,s,s,s,s,s,new A.a5(0,0,3,A.jy(d)),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return r.Z(q)},
m4(a){var s
switch(a.a){case 0:s=B.by
break
case 1:s=B.bq
break
case 2:s=B.bF
break
case 3:s=B.bE
break
default:s=null}return s},
m5(a,b){var s,r=null
switch(a.a){case 0:s=A.a(r,r,r,r,r,A.jA(b),r,A.Y(A.jA(b)),r,r,r,r,r,r,r,r,r,A.my(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 1:s=A.a(r,r,r,r,r,A.jz(b),r,A.Y(A.jz(b)),r,r,r,r,r,r,r,r,r,A.ii(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 2:s=A.a(r,r,r,r,r,B.l,r,A.Y(A.mx(b)),r,r,r,r,r,r,r,r,r,A.ii(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
break
case 3:s=A.a(r,r,r,r,r,B.l,r,B.ap,r,r,r,r,r,r,r,r,r,A.ii(b),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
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
ii(a){var s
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
dI:function dI(a,b){this.a=a
this.b=b},
ei:function ei(a,b){this.a=a
this.b=b},
bL:function bL(a,b){this.a=a
this.b=b},
lV(a){var s
switch(a){case"light":s=B.B
break
case"dark":s=B.r
break
default:s=null
break}return s},
ey:function ey(a){var _=this
_.a=a
_.d=_.c=_.b=null},
cJ:function cJ(a,b,c){var _=this
_.y=a
_.z=b
_.e=_.d=null
_.f=!1
_.a=c
_.b=null
_.c=!1},
d2:function d2(a,b,c,d){var _=this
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
bw:function bw(a,b){var _=this
_.y=a
_.e=_.d=null
_.f=!1
_.a=b
_.b=null
_.c=!1},
fh:function fh(){},
ff:function ff(){},
fg:function fg(){},
cV:function cV(a,b){var _=this
_.d=a
_.a=b
_.b=null
_.c=!1},
d_:function d_(a){var _=this
_.e=_.d=null
_.f=!1
_.a=a
_.b=null
_.c=!1},
dp:function dp(a,b){var _=this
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
ch:function ch(a,b,c){var _=this
_.y=a
_.z=b
_.e=_.d=null
_.f=!1
_.a=c
_.b=null
_.c=!1},
hW(a,b,c,d,e){var s=A.m_(new A.fG(c),t.m)
s=s==null?null:A.h8(s)
if(s!=null)a.addEventListener(b,s,!1)
return new A.cq(a,b,s,!1,e.h("cq<0>"))},
m_(a,b){var s=$.O
if(s===B.q)return a
return s.dh(a,b)},
hI:function hI(a,b){this.a=a
this.$ti=b},
fF:function fF(a,b,c,d){var _=this
_.a=a
_.b=b
_.c=c
_.$ti=d},
cq:function cq(a,b,c,d,e){var _=this
_.b=a
_.c=b
_.d=c
_.e=d
_.$ti=e},
fG:function fG(a){this.a=a},
mo(){A.m8("#app",A.aC(["Showcase",new A.hu()],t.N,t.ex),$.jU())},
hu:function hu(){},
jB(a){return v.mangledGlobalNames[a]},
mu(a){throw A.a2(new A.dc("Field '"+a+"' has been assigned during initialization."),new Error())},
h8(a){var s
if(typeof a=="function")throw A.k(A.cK("Attempting to rewrap a JS function.",null))
s=function(b,c){return function(d){return b(c,d,arguments.length)}}(A.lb,a)
s[$.ij()]=a
return s},
lb(a,b,c){t.Z.a(a)
if(A.J(c)>=1)return a.$1(b)
return a.$0()},
e4(a,b,c){var s=A.a1(b),r=s.h("M<1,x>")
s=A.aH(new A.M(b,s.h("x(1)").a(A.ia()),r),r.h("a7.E"))
s.$flags=1
return new A.a6(a,c,s)},
ig(a){var s,r,q,p,o=a.a
if($.jh.C(0,o))return
s=a.gal()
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
q.textContent=a.gal()
A.e(r.appendChild(q))
$.ji.B(0,a.gc7())},
kA(a,b){return A.h5("h2",a,null,B.b,B.b,b)},
bz(a,b){return A.h5("p",a,null,B.b,B.b,b)},
N(a,b){return A.h5("span",a,null,B.b,B.b,b)},
h5(a,b,c,d,e,f){return new A.a6(a,A.av(d,c,f,B.b,e),A.aD(b,B.f))},
jo(a){var s=null,r=A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,a,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"contain",s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,a,s,s,s,s),q=A.b8(B.b,t.N,t.X)
q.j(0,"src","/logo-icon.png")
q.j(0,"alt","Flint Dart logo")
q.j(0,"width",A.i(a,!1))
q.j(0,"height",A.i(a,!1))
q.j(0,"loading","lazy")
q.j(0,"decoding","async")
return new A.d4("img",A.av(q,s,r,B.dG,B.b),B.ae)}},B={}
var w=[A,J,B]
var $={}
A.hL.prototype={}
J.d6.prototype={
G(a,b){return a===b},
gF(a){return A.dt(a)},
k(a){return"Instance of '"+A.du(a)+"'"},
gI(a){return A.bj(A.i2(this))}}
J.d8.prototype={
k(a){return String(a)},
gF(a){return a?519018:218159},
gI(a){return A.bj(t.y)},
$iG:1,
$iP:1}
J.bU.prototype={
G(a,b){return null==b},
k(a){return"null"},
gF(a){return 0},
$iG:1}
J.bY.prototype={$iL:1}
J.aR.prototype={
gF(a){return 0},
k(a){return String(a)}}
J.ds.prototype={}
J.ba.prototype={}
J.aQ.prototype={
k(a){var s=a[$.jD()]
if(s==null)s=a[$.ij()]
if(s==null)return this.cm(a)
return"JavaScript function for "+J.w(s)},
$iaP:1}
J.bX.prototype={
gF(a){return 0},
k(a){return String(a)}}
J.bZ.prototype={
gF(a){return 0},
k(a){return String(a)}}
J.C.prototype={
B(a,b){A.a1(a).c.a(b)
a.$flags&1&&A.e6(a,29)
a.push(b)},
H(a,b){var s
A.a1(a).h("d<1>").a(b)
a.$flags&1&&A.e6(a,"addAll",2)
if(Array.isArray(b)){this.cp(a,b)
return}for(s=J.bp(b);s.m();)a.push(s.gq())},
cp(a,b){var s,r
t.b.a(b)
s=b.length
if(s===0)return
if(a===b)throw A.k(A.ae(a))
for(r=0;r<s;++r)a.push(b[r])},
dj(a){a.$flags&1&&A.e6(a,"clear","clear")
a.length=0},
X(a,b,c){var s=A.a1(a)
return new A.M(a,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("M<1,2>"))},
E(a,b){var s,r=A.iE(a.length,"",!1,t.N)
for(s=0;s<a.length;++s)this.j(r,s,A.z(a[s]))
return r.join(b)},
O(a,b){if(!(b>=0&&b<a.length))return A.E(a,b)
return a[b]},
gbd(a){if(a.length>0)return a[0]
throw A.k(A.kh())},
aj(a,b){var s,r
A.a1(a).h("P(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(b.$1(a[r]))return!0
if(a.length!==s)throw A.k(A.ae(a))}return!1},
dq(a,b){var s,r
A.a1(a).h("P(1)").a(b)
s=a.length
for(r=0;r<s;++r){if(!b.$1(a[r]))return!1
if(a.length!==s)throw A.k(A.ae(a))}return!0},
C(a,b){var s
for(s=0;s<a.length;++s)if(J.S(a[s],b))return!0
return!1},
gD(a){return a.length===0},
gc6(a){return a.length!==0},
k(a){return A.hK(a,"[","]")},
gt(a){return new J.aY(a,a.length,A.a1(a).h("aY<1>"))},
gF(a){return A.dt(a)},
gn(a){return a.length},
i(a,b){if(!(b>=0&&b<a.length))throw A.k(A.hl(a,b))
return a[b]},
j(a,b,c){A.a1(a).c.a(c)
a.$flags&2&&A.e6(a)
if(!(b>=0&&b<a.length))throw A.k(A.hl(a,b))
a[b]=c},
cd(a,b){return new A.bb(a,b.h("bb<0>"))},
$ip:1,
$id:1,
$iy:1}
J.d7.prototype={
dO(a){var s,r,q
if(!Array.isArray(a))return null
s=a.$flags|0
if((s&4)!==0)r="const, "
else if((s&2)!==0)r="unmodifiable, "
else r=(s&1)!==0?"fixed, ":""
q="Instance of '"+A.du(a)+"'"
if(r==="")return q
return q+" ("+r+"length: "+a.length+")"}}
J.eG.prototype={}
J.aY.prototype={
gq(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s,r=this,q=r.a,p=q.length
if(r.b!==p){q=A.e5(q)
throw A.k(q)}s=r.c
if(s>=p){r.d=null
return!1}r.d=q[s]
r.c=s+1
return!0},
$iQ:1}
J.bV.prototype={
dM(a){var s
if(a>=-2147483648&&a<=2147483647)return a|0
if(isFinite(a)){s=a<0?Math.ceil(a):Math.floor(a)
return s+0}throw A.k(A.dL(""+a+".toInt()"))},
dN(a,b){var s,r,q,p,o
if(b<2||b>36)throw A.k(A.cd(b,2,36,"radix",null))
s=a.toString(b)
r=s.length
q=r-1
if(!(q>=0))return A.E(s,q)
if(s.charCodeAt(q)!==41)return s
p=/^([\da-z]+)(?:\.([\da-z]+))?\(e\+(\d+)\)$/.exec(s)
if(p==null)A.bo(A.dL("Unexpected toString result: "+s))
r=p.length
if(1>=r)return A.E(p,1)
s=p[1]
if(3>=r)return A.E(p,3)
o=+p[3]
r=p[2]
if(r!=null){s+=r
o-=r.length}return s+B.c.ci("0",o)},
k(a){if(a===0&&1/a<0)return"-0.0"
else return""+a},
gF(a){var s,r,q,p,o=a|0
if(a===o)return o&536870911
s=Math.abs(a)
r=Math.log(s)/0.6931471805599453|0
q=Math.pow(2,r)
p=s<1?s/q:q/s
return((p*9007199254740992|0)+(p*3542243181176521|0))*599197+r*1259&536870911},
cg(a,b){var s=a%b
if(s===0)return 0
if(s>0)return s
return s+b},
bO(a,b){var s
if(a>0)s=this.d9(a,b)
else{s=b>31?31:b
s=a>>s>>>0}return s},
d9(a,b){return b>31?0:a>>>b},
gI(a){return A.bj(t.o)},
$iF:1,
$ibn:1}
J.bT.prototype={
gI(a){return A.bj(t.S)},
$iG:1,
$ih:1}
J.d9.prototype={
gI(a){return A.bj(t.i)},
$iG:1}
J.b5.prototype={
bT(a,b){return new A.dZ(b,a,0)},
L(a,b){var s=b.length
if(s>a.length)return!1
return b===a.substring(0,s)},
a_(a,b,c){return a.substring(b,A.kt(b,c,a.length))},
bn(a,b){return this.a_(a,b,null)},
K(a){var s,r,q,p=a.trim(),o=p.length
if(o===0)return p
if(0>=o)return A.E(p,0)
if(p.charCodeAt(0)===133){s=J.km(p,1)
if(s===o)return""}else s=0
r=o-1
if(!(r>=0))return A.E(p,r)
q=p.charCodeAt(r)===133?J.kn(p,r):o
if(s===0&&q===o)return p
return p.substring(s,q)},
ci(a,b){var s,r
if(0>=b)return""
if(b===1||a.length===0)return a
if(b!==b>>>0)throw A.k(B.aG)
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
gI(a){return A.bj(t.N)},
gn(a){return a.length},
$iG:1,
$ifa:1,
$ic:1}
A.bB.prototype={
gt(a){var s=this.a
return new A.bM(s.gt(s),A.q(this).h("bM<1,2>"))},
gn(a){var s=this.a
return s.gn(s)},
gD(a){var s=this.a
return s.gD(s)},
C(a,b){return this.a.C(0,b)},
k(a){return this.a.k(0)}}
A.bM.prototype={
m(){return this.a.m()},
gq(){return this.$ti.y[1].a(this.a.gq())},
$iQ:1}
A.b_.prototype={}
A.cp.prototype={$ip:1}
A.b0.prototype={
ak(a,b,c){return new A.b0(this.a,this.$ti.h("@<1,2>").v(b).v(c).h("b0<1,2,3,4>"))},
A(a){return this.a.A(a)},
i(a,b){return this.$ti.h("4?").a(this.a.i(0,b))},
j(a,b,c){var s=this.$ti
s.y[2].a(b)
s.y[3].a(c)
this.a.j(0,s.c.a(b),s.y[1].a(c))},
V(a,b){return this.$ti.h("4?").a(this.a.V(0,b))},
P(a,b){this.a.P(0,new A.eg(this,this.$ti.h("~(3,4)").a(b)))},
gM(){var s=this.$ti
return A.k2(this.a.gM(),s.c,s.y[2])},
gn(a){var s=this.a
return s.gn(s)},
gD(a){var s=this.a
return s.gD(s)},
gJ(){return this.a.gJ().X(0,new A.ef(this),this.$ti.h("v<3,4>"))}}
A.eg.prototype={
$2(a,b){var s=this.a.$ti
s.c.a(a)
s.y[1].a(b)
this.b.$2(s.y[2].a(a),s.y[3].a(b))},
$S(){return this.a.$ti.h("~(1,2)")}}
A.ef.prototype={
$1(a){var s=this.a.$ti
s.h("v<1,2>").a(a)
return new A.v(s.y[2].a(a.a),s.y[3].a(a.b),s.h("v<3,4>"))},
$S(){return this.a.$ti.h("v<3,4>(v<1,2>)")}}
A.dc.prototype={
k(a){return"LateInitializationError: "+this.a}}
A.bN.prototype={
gn(a){return this.a.length},
i(a,b){var s=this.a
if(!(b>=0&&b<s.length))return A.E(s,b)
return s.charCodeAt(b)}}
A.fe.prototype={}
A.p.prototype={}
A.a7.prototype={
gt(a){var s=this
return new A.aG(s,s.gn(s),A.q(s).h("aG<a7.E>"))},
gD(a){return this.gn(this)===0},
C(a,b){var s,r=this,q=r.gn(r)
for(s=0;s<q;++s){if(J.S(r.O(0,s),b))return!0
if(q!==r.gn(r))throw A.k(A.ae(r))}return!1},
E(a,b){var s,r,q,p=this,o=p.gn(p)
if(b.length!==0){if(o===0)return""
s=A.z(p.O(0,0))
if(o!==p.gn(p))throw A.k(A.ae(p))
for(r=s,q=1;q<o;++q){r=r+b+A.z(p.O(0,q))
if(o!==p.gn(p))throw A.k(A.ae(p))}return r.charCodeAt(0)==0?r:r}else{for(q=0,r="";q<o;++q){r+=A.z(p.O(0,q))
if(o!==p.gn(p))throw A.k(A.ae(p))}return r.charCodeAt(0)==0?r:r}},
bi(a,b){return this.bo(0,A.q(this).h("P(a7.E)").a(b))},
X(a,b,c){var s=A.q(this)
return new A.M(this,s.v(c).h("1(a7.E)").a(b),s.h("@<a7.E>").v(c).h("M<1,2>"))},
cc(a,b){var s=A.q(this).h("a7.E")
if(b)s=A.aH(this,s)
else{s=A.aH(this,s)
s.$flags=1
s=s}return s}}
A.aG.prototype={
gq(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s,r=this,q=r.a,p=J.e2(q),o=p.gn(q)
if(r.b!==o)throw A.k(A.ae(q))
s=r.c
if(s>=o){r.d=null
return!1}r.d=p.O(q,s);++r.c
return!0},
$iQ:1}
A.a_.prototype={
gt(a){return new A.c5(J.bp(this.a),this.b,A.q(this).h("c5<1,2>"))},
gn(a){return J.e7(this.a)},
gD(a){return J.jY(this.a)}}
A.b2.prototype={$ip:1}
A.c5.prototype={
m(){var s=this,r=s.b
if(r.m()){s.a=s.c.$1(r.gq())
return!0}s.a=null
return!1},
gq(){var s=this.a
return s==null?this.$ti.y[1].a(s):s},
$iQ:1}
A.M.prototype={
gn(a){return J.e7(this.a)},
O(a,b){return this.b.$1(J.jX(this.a,b))}}
A.ac.prototype={
gt(a){return new A.cl(J.bp(this.a),this.b,this.$ti.h("cl<1>"))},
X(a,b,c){var s=this.$ti
return new A.a_(this,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("a_<1,2>"))}}
A.cl.prototype={
m(){var s,r
for(s=this.a,r=this.b;s.m();)if(r.$1(s.gq()))return!0
return!1},
gq(){return this.a.gq()},
$iQ:1}
A.bb.prototype={
gt(a){return new A.cm(J.bp(this.a),this.$ti.h("cm<1>"))}}
A.cm.prototype={
m(){var s,r
for(s=this.a,r=this.$ti.c;s.m();)if(r.b(s.gq()))return!0
return!1},
gq(){return this.$ti.c.a(this.a.gq())},
$iQ:1}
A.af.prototype={}
A.cj.prototype={}
A.bA.prototype={}
A.j.prototype={$r:"+(1,2)",$s:1}
A.D.prototype={$r:"+(1,2,3)",$s:2}
A.bO.prototype={
ak(a,b,c){var s=A.q(this)
return A.iG(this,s.c,s.y[1],b,c)},
gD(a){return this.gn(this)===0},
k(a){return A.hP(this)},
j(a,b,c){var s=A.q(this)
s.c.a(b)
s.y[1].a(c)
A.iu()},
V(a,b){A.iu()},
gJ(){return new A.bE(this.dn(),A.q(this).h("bE<v<1,2>>"))},
dn(){var s=this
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
bf(a,b,c,d){var s=A.a3(c,d)
this.P(0,new A.ej(this,A.q(this).v(c).v(d).h("v<1,2>(3,4)").a(b),s))
return s},
$iR:1}
A.ej.prototype={
$2(a,b){var s=A.q(this.a),r=this.b.$2(s.c.a(a),s.y[1].a(b))
this.c.j(0,r.a,r.b)},
$S(){return A.q(this.a).h("~(1,2)")}}
A.o.prototype={
gn(a){return this.b.length},
gbz(){var s=this.$keys
if(s==null){s=Object.keys(this.a)
this.$keys=s}return s},
A(a){if(typeof a!="string")return!1
if("__proto__"===a)return!1
return this.a.hasOwnProperty(a)},
i(a,b){if(!this.A(b))return null
return this.b[this.a[b]]},
P(a,b){var s,r,q,p
this.$ti.h("~(1,2)").a(b)
s=this.gbz()
r=this.b
for(q=s.length,p=0;p<q;++p)b.$2(s[p],r[p])},
gM(){return new A.cs(this.gbz(),this.$ti.h("cs<1>"))}}
A.cs.prototype={
gn(a){return this.a.length},
gD(a){return 0===this.a.length},
gt(a){var s=this.a
return new A.be(s,s.length,this.$ti.h("be<1>"))}}
A.be.prototype={
gq(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s=this,r=s.c
if(r>=s.b){s.d=null
return!1}s.d=s.a[r]
s.c=r+1
return!0},
$iQ:1}
A.bP.prototype={}
A.bs.prototype={
gn(a){return this.b},
gD(a){return this.b===0},
gt(a){var s,r=this,q=r.$keys
if(q==null){q=Object.keys(r.a)
r.$keys=q}s=q
return new A.be(s,s.length,r.$ti.h("be<1>"))},
C(a,b){if("__proto__"===b)return!1
return this.a.hasOwnProperty(b)}}
A.cf.prototype={}
A.fv.prototype={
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
A.ca.prototype={
k(a){return"Null check operator used on a null value"}}
A.da.prototype={
k(a){var s,r=this,q="NoSuchMethodError: method not found: '",p=r.b
if(p==null)return"NoSuchMethodError: "+r.a
s=r.c
if(s==null)return q+p+"' ("+r.a+")"
return q+p+"' on '"+s+"' ("+r.a+")"}}
A.dK.prototype={
k(a){var s=this.a
return s.length===0?"Error":"Error: "+s}}
A.f9.prototype={
k(a){return"Throw of null ('"+(this.a===null?"null":"undefined")+"' from JavaScript)"}}
A.bR.prototype={}
A.cA.prototype={
k(a){var s,r=this.b
if(r!=null)return r
r=this.a
s=r!==null&&typeof r==="object"?r.stack:null
return this.b=s==null?"":s},
$iaT:1}
A.aN.prototype={
k(a){var s=this.constructor,r=s==null?null:s.name
return"Closure '"+A.jC(r==null?"unknown":r)+"'"},
$iaP:1,
gdR(){return this},
$C:"$1",
$R:1,
$D:null}
A.cO.prototype={$C:"$0",$R:0}
A.cP.prototype={$C:"$2",$R:2}
A.dF.prototype={}
A.dz.prototype={
k(a){var s=this.$static_name
if(s==null)return"Closure of unknown static method"
return"Closure '"+A.jC(s)+"'"}}
A.bq.prototype={
G(a,b){if(b==null)return!1
if(this===b)return!0
if(!(b instanceof A.bq))return!1
return this.$_target===b.$_target&&this.a===b.a},
gF(a){return(A.jt(this.a)^A.dt(this.$_target))>>>0},
k(a){return"Closure '"+this.$_name+"' of "+("Instance of '"+A.du(this.a)+"'")}}
A.dx.prototype={
k(a){return"RuntimeError: "+this.a}}
A.aF.prototype={
gn(a){return this.a},
gD(a){return this.a===0},
gM(){return new A.b6(this,A.q(this).h("b6<1>"))},
gJ(){return new A.I(this,A.q(this).h("I<1,2>"))},
A(a){var s=this.b
if(s==null)return!1
return s[a]!=null},
H(a,b){A.q(this).h("R<1,2>").a(b).P(0,new A.eH(this))},
i(a,b){var s,r,q,p,o=null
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
s=this.cM(q,a)
r=this.c5(s,a)
if(r<0)return null
return s[r].b},
j(a,b,c){var s,r,q=this,p=A.q(q)
p.c.a(b)
p.y[1].a(c)
if(typeof b=="string"){s=q.b
q.bp(s==null?q.b=q.aU():s,b,c)}else if(typeof b=="number"&&(b&0x3fffffff)===b){r=q.c
q.bp(r==null?q.c=q.aU():r,b,c)}else q.dG(b,c)},
dG(a,b){var s,r,q,p,o=this,n=A.q(o)
n.c.a(a)
n.y[1].a(b)
s=o.d
if(s==null)s=o.d=o.aU()
r=o.c4(a)
q=s[r]
if(q==null)s[r]=[o.aH(a,b)]
else{p=o.c5(q,a)
if(p>=0)q[p].b=b
else q.push(o.aH(a,b))}},
V(a,b){var s=this.d2(this.b,b)
return s},
P(a,b){var s,r,q=this
A.q(q).h("~(1,2)").a(b)
s=q.e
r=q.r
while(s!=null){b.$2(s.a,s.b)
if(r!==q.r)throw A.k(A.ae(q))
s=s.c}},
bp(a,b,c){var s,r=A.q(this)
r.c.a(b)
r.y[1].a(c)
s=a[b]
if(s==null)a[b]=this.aH(b,c)
else s.b=c},
d2(a,b){var s
if(a==null)return null
s=a[b]
if(s==null)return null
this.df(s)
delete a[b]
return s.b},
bq(){this.r=this.r+1&1073741823},
aH(a,b){var s=this,r=A.q(s),q=new A.eL(r.c.a(a),r.y[1].a(b))
if(s.e==null)s.e=s.f=q
else{r=s.f
r.toString
q.d=r
s.f=r.c=q}++s.a
s.bq()
return q},
df(a){var s=this,r=a.d,q=a.c
if(r==null)s.e=q
else r.c=q
if(q==null)s.f=r
else q.d=r;--s.a
s.bq()},
c4(a){return J.aA(a)&1073741823},
cM(a,b){return a[this.c4(b)]},
c5(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.S(a[r].a,b))return r
return-1},
k(a){return A.hP(this)},
aU(){var s=Object.create(null)
s["<non-identifier-key>"]=s
delete s["<non-identifier-key>"]
return s},
$iiC:1}
A.eH.prototype={
$2(a,b){var s=this.a,r=A.q(s)
s.j(0,r.c.a(a),r.y[1].a(b))},
$S(){return A.q(this.a).h("~(1,2)")}}
A.eL.prototype={}
A.b6.prototype={
gn(a){return this.a.a},
gD(a){return this.a.a===0},
gt(a){var s=this.a
return new A.c3(s,s.r,s.e,this.$ti.h("c3<1>"))},
C(a,b){return this.a.A(b)}}
A.c3.prototype={
gq(){return this.d},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.ae(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.a
r.c=s.c
return!0}},
$iQ:1}
A.eM.prototype={
gn(a){return this.a.a},
gD(a){return this.a.a===0},
gt(a){var s=this.a
return new A.b7(s,s.r,s.e,this.$ti.h("b7<1>"))}}
A.b7.prototype={
gq(){return this.d},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.ae(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=s.b
r.c=s.c
return!0}},
$iQ:1}
A.I.prototype={
gn(a){return this.a.a},
gD(a){return this.a.a===0},
gt(a){var s=this.a
return new A.c2(s,s.r,s.e,this.$ti.h("c2<1,2>"))}}
A.c2.prototype={
gq(){var s=this.d
s.toString
return s},
m(){var s,r=this,q=r.a
if(r.b!==q.r)throw A.k(A.ae(q))
s=r.c
if(s==null){r.d=null
return!1}else{r.d=new A.v(s.a,s.b,r.$ti.h("v<1,2>"))
r.c=s.c
return!0}},
$iQ:1}
A.ho.prototype={
$1(a){return this.a(a)},
$S:15}
A.hp.prototype={
$2(a,b){return this.a(a,b)},
$S:33}
A.hq.prototype={
$1(a){return this.a(A.u(a))},
$S:32}
A.aL.prototype={
k(a){return this.bR(!1)},
bR(a){var s,r,q,p,o,n=this.cJ(),m=this.aR(),l=(a?"Record ":"")+"("
for(s=n.length,r="",q=0;q<s;++q,r=", "){l+=r
p=n[q]
if(typeof p=="string")l=l+p+": "
if(!(q<m.length))return A.E(m,q)
o=m[q]
l=a?l+A.iJ(o):l+A.z(o)}l+=")"
return l.charCodeAt(0)==0?l:l},
cJ(){var s,r=this.$s
while($.fW.length<=r)B.a.B($.fW,null)
s=$.fW[r]
if(s==null){s=this.cC()
B.a.j($.fW,r,s)}return s},
cC(){var s,r,q,p=this.$r,o=p.indexOf("("),n=p.substring(1,o),m=p.substring(o),l=m==="()"?0:m.replace(/[^,]/g,"").length+1,k=A.n(new Array(l),t.f)
for(s=0;s<l;++s)k[s]=s
if(n!==""){r=n.split(",")
s=r.length
for(q=l;s>0;){--q;--s
B.a.j(k,q,r[s])}}k=A.iF(k,!1,t.K)
k.$flags=3
return k}}
A.bC.prototype={
aR(){return[this.a,this.b]},
G(a,b){if(b==null)return!1
return b instanceof A.bC&&this.$s===b.$s&&J.S(this.a,b.a)&&J.S(this.b,b.b)},
gF(a){return A.iH(this.$s,this.a,this.b,B.K)}}
A.bD.prototype={
aR(){return[this.a,this.b,this.c]},
G(a,b){var s=this
if(b==null)return!1
return b instanceof A.bD&&s.$s===b.$s&&J.S(s.a,b.a)&&J.S(s.b,b.b)&&J.S(s.c,b.c)},
gF(a){var s=this
return A.iH(s.$s,s.a,s.b,s.c)}}
A.bW.prototype={
k(a){return"RegExp/"+this.a+"/"+this.b.flags},
gbD(){var s=this,r=s.c
if(r!=null)return r
r=s.b
return s.c=A.iA(s.a,r.multiline,!r.ignoreCase,r.unicode,r.dotAll,"g")},
dC(a){var s=this.b.exec(a)
if(s==null)return null
return new A.cu(s)},
bT(a,b){return new A.dO(this,b,0)},
cI(a,b){var s,r=this.gbD()
if(r==null)r=A.ah(r)
r.lastIndex=b
s=r.exec(a)
if(s==null)return null
return new A.cu(s)},
$ifa:1,
$iku:1}
A.cu.prototype={
gbl(){return this.b.index},
gb8(){var s=this.b
return s.index+s[0].length},
$ibt:1,
$ice:1}
A.dO.prototype={
gt(a){return new A.dP(this.a,this.b,this.c)}}
A.dP.prototype={
gq(){var s=this.d
return s==null?t.cz.a(s):s},
m(){var s,r,q,p,o,n,m=this,l=m.b
if(l==null)return!1
s=m.c
r=l.length
if(s<=r){q=m.a
p=q.cI(l,s)
if(p!=null){m.d=p
o=p.gb8()
if(p.b.index===o){s=!1
if(q.b.unicode){q=m.c
n=q+1
if(n<r){if(!(q>=0&&q<r))return A.E(l,q)
q=l.charCodeAt(q)
if(q>=55296&&q<=56319){if(!(n>=0))return A.E(l,n)
s=l.charCodeAt(n)
s=s>=56320&&s<=57343}}}o=(s?o+1:o)+1}m.c=o
return!0}}m.b=m.d=null
return!1},
$iQ:1}
A.dB.prototype={
gb8(){return this.a+this.c.length},
$ibt:1,
gbl(){return this.a}}
A.dZ.prototype={
gt(a){return new A.e_(this.a,this.b,this.c)}}
A.e_.prototype={
m(){var s,r,q=this,p=q.c,o=q.b,n=o.length,m=q.a,l=m.length
if(p+n>l){q.d=null
return!1}s=m.indexOf(o,p)
if(s<0){q.c=l+1
q.d=null
return!1}r=s+n
q.d=new A.dB(s,o)
q.c=r===q.c?r+1:r
return!0},
gq(){var s=this.d
s.toString
return s},
$iQ:1}
A.bu.prototype={
gI(a){return B.hc},
$iG:1}
A.c8.prototype={}
A.df.prototype={
gI(a){return B.hd},
$iG:1}
A.bv.prototype={
gn(a){return a.length},
$ial:1}
A.c6.prototype={
i(a,b){A.bh(b,a,a.length)
return a[b]},
$ip:1,
$id:1,
$iy:1}
A.c7.prototype={$ip:1,$id:1,$iy:1}
A.dg.prototype={
gI(a){return B.he},
$iG:1}
A.dh.prototype={
gI(a){return B.hf},
$iG:1}
A.di.prototype={
gI(a){return B.hg},
i(a,b){A.bh(b,a,a.length)
return a[b]},
$iG:1}
A.dj.prototype={
gI(a){return B.hh},
i(a,b){A.bh(b,a,a.length)
return a[b]},
$iG:1}
A.dk.prototype={
gI(a){return B.hi},
i(a,b){A.bh(b,a,a.length)
return a[b]},
$iG:1}
A.dl.prototype={
gI(a){return B.hk},
i(a,b){A.bh(b,a,a.length)
return a[b]},
$iG:1}
A.dm.prototype={
gI(a){return B.hl},
i(a,b){A.bh(b,a,a.length)
return a[b]},
$iG:1}
A.c9.prototype={
gI(a){return B.hm},
gn(a){return a.length},
i(a,b){A.bh(b,a,a.length)
return a[b]},
$iG:1}
A.dn.prototype={
gI(a){return B.hn},
gn(a){return a.length},
i(a,b){A.bh(b,a,a.length)
return a[b]},
$iG:1}
A.cv.prototype={}
A.cw.prototype={}
A.cx.prototype={}
A.cy.prototype={}
A.ax.prototype={
h(a){return A.cF(v.typeUniverse,this,a)},
v(a){return A.j2(v.typeUniverse,this,a)}}
A.dU.prototype={}
A.fZ.prototype={
k(a){return A.an(this.a,null)}}
A.dT.prototype={
k(a){return this.a}}
A.cB.prototype={$iaJ:1}
A.fB.prototype={
$1(a){var s=this.a,r=s.a
s.a=null
r.$0()},
$S:11}
A.fA.prototype={
$1(a){var s,r
this.a.a=t.M.a(a)
s=this.b
r=this.c
s.firstChild?s.removeChild(r):s.appendChild(r)},
$S:37}
A.fC.prototype={
$0(){this.a.$0()},
$S:9}
A.fD.prototype={
$0(){this.a.$0()},
$S:9}
A.fX.prototype={
cn(a,b){if(self.setTimeout!=null)self.setTimeout(A.hg(new A.fY(this,b),0),a)
else throw A.k(A.dL("`setTimeout()` not found."))}}
A.fY.prototype={
$0(){this.b.$0()},
$S:0}
A.dQ.prototype={
b2(a){var s,r=this,q=r.$ti
q.h("1/?").a(a)
if(a==null)a=q.c.a(a)
if(!r.b)r.a.bu(a)
else{s=r.a
if(q.h("aw<1>").b(a))s.bx(a)
else s.by(a)}},
b4(a,b){var s
if(b==null)b=A.e9(a)
s=this.a
if(this.b)s.aM(new A.ap(a,b))
else s.aJ(new A.ap(a,b))}}
A.h2.prototype={
$1(a){return this.a.$2(0,a)},
$S:3}
A.h3.prototype={
$2(a,b){this.a.$2(1,new A.bR(a,t.j.a(b)))},
$S:25}
A.hf.prototype={
$2(a,b){this.a(A.J(a),b)},
$S:20}
A.aa.prototype={
gq(){var s=this.b
return s==null?this.$ti.c.a(s):s},
d4(a,b){var s,r,q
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
o.d=null}q=o.d4(m,n)
if(1===q)return!0
if(0===q){o.b=null
p=o.e
if(p==null||p.length===0){o.a=A.iX
return!1}if(0>=p.length)return A.E(p,-1)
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
return!1}if(0>=p.length)return A.E(p,-1)
o.a=p.pop()
m=1
continue}throw A.k(A.aU("sync*"))}return!1},
dT(a){var s,r,q=this
if(a instanceof A.bE){s=a.a()
r=q.e
if(r==null)r=q.e=[]
B.a.B(r,q.a)
q.a=s
return 2}else{q.d=J.bp(a)
return 2}},
$iQ:1}
A.bE.prototype={
gt(a){return new A.aa(this.a(),this.$ti.h("aa<1>"))}}
A.ap.prototype={
k(a){return A.z(this.a)},
$iK:1,
ga1(){return this.b}}
A.dS.prototype={
b4(a,b){var s=this.a
if((s.a&30)!==0)throw A.k(A.aU("Future already completed"))
s.aJ(A.lq(a,b))},
b3(a){return this.b4(a,null)}}
A.cn.prototype={
b2(a){var s,r=this.$ti
r.h("1/?").a(a)
s=this.a
if((s.a&30)!==0)throw A.k(A.aU("Future already completed"))
s.bu(r.h("1/").a(a))}}
A.bc.prototype={
dI(a){var s
if((this.c&15)!==6)return!0
s=this.b.b
return s.ah(s,t.al.a(this.d),a.a,t.y,t.K)},
dE(a){var s,r=this,q=r.e,p=null,o=t.z,n=t.K,m=a.a,l=r.b.b
if(t.Q.b(q))p=l.d5(l,q,m,a.b,o,n,t.j)
else p=l.ah(l,t.v.a(q),m,o,n)
try{o=r.$ti.h("2/").a(p)
return o}catch(s){if(t.eK.b(A.aM(s))){if((r.c&1)!==0)throw A.k(A.cK("The error handler of Future.then must return a value of the returned future's type","onError"))
throw A.k(A.cK("The error handler of Future.catchError must return a value of the future's type","onError"))}else throw s}}}
A.T.prototype={
cb(a,b,c){var s,r,q,p=this.$ti
p.v(c).h("1/(2)").a(a)
s=$.O
if(s===B.q){if(b!=null&&!t.Q.b(b)&&!t.v.b(b))throw A.k(A.cL(b,"onError",u.c))}else{r=p.c
a=s.aY(s,c.h("@<0/>").v(r).h("1(2)").a(a),c.h("0/"),r)
if(b!=null)b=A.lH(b,s)}q=new A.T(s,c.h("T<0>"))
r=b==null?1:3
this.aI(new A.bc(q,r,a,b,p.h("@<1>").v(c).h("bc<1,2>")))
return q},
bQ(a,b,c){var s,r=this.$ti
r.v(c).h("1/(2)").a(a)
s=new A.T($.O,c.h("T<0>"))
this.aI(new A.bc(s,19,a,b,r.h("@<1>").v(c).h("bc<1,2>")))
return s},
d8(a){this.a=this.a&1|16
this.c=a},
ad(a){this.a=a.a&30|this.a&1
this.c=a.c},
aI(a){var s,r=this,q=r.a
if(q<=3){a.a=t.F.a(r.c)
r.c=a}else{if((q&4)!==0){s=t.c.a(r.c)
if((s.a&24)===0){s.aI(a)
return}r.ad(s)}q=r.b
q.a6(q,new A.fI(r,a))}},
bG(a){var s,r,q,p,o,n,m=this,l={}
l.a=a
if(a==null)return
s=m.a
if(s<=3){r=t.F.a(m.c)
m.c=a
if(r!=null){q=a.a
for(p=a;q!=null;p=q,q=o)o=q.a
p.a=r}}else{if((s&4)!==0){n=t.c.a(m.c)
if((n.a&24)===0){n.bG(a)
return}m.ad(n)}l.a=m.ag(a)
s=m.b
s.a6(s,new A.fM(l,m))}},
a5(){var s=t.F.a(this.c)
this.c=null
return this.ag(s)},
ag(a){var s,r,q
for(s=a,r=null;s!=null;r=s,s=q){q=s.a
s.a=r}return r},
by(a){var s,r=this
r.$ti.c.a(a)
s=r.a5()
r.a=8
r.c=a
A.bd(r,s)},
cA(a){var s=this.a5()
this.ad(a)
A.bd(this,s)},
aM(a){var s=this.a5()
this.d8(a)
A.bd(this,s)},
bu(a){var s=this.$ti
s.h("1/").a(a)
if(s.h("aw<1>").b(a)){this.bx(a)
return}this.cw(a)},
cw(a){var s,r=this
r.$ti.c.a(a)
r.a^=2
s=r.b
s.a6(s,new A.fK(r,a))},
bx(a){A.hX(this.$ti.h("aw<1>").a(a),this,!1)
return},
aJ(a){var s
this.a^=2
s=this.b
s.a6(s,new A.fJ(this,a))},
$iaw:1}
A.fI.prototype={
$0(){A.bd(this.a,this.b)},
$S:0}
A.fM.prototype={
$0(){A.bd(this.b,this.a.a)},
$S:0}
A.fL.prototype={
$0(){A.hX(this.a.a,this.b,!0)},
$S:0}
A.fK.prototype={
$0(){this.a.by(this.b)},
$S:0}
A.fJ.prototype={
$0(){this.a.aM(this.b)},
$S:0}
A.fP.prototype={
$0(){var s,r,q,p,o,n,m,l,k=this,j=null
try{q=k.a.a
p=q.b.b
j=p.bN(p,t.he.a(q.d),t.z)}catch(o){s=A.aM(o)
r=A.bk(o)
if(k.c&&t.n.a(k.b.a.c).a===s){q=k.a
q.c=t.n.a(k.b.a.c)}else{q=s
p=r
if(p==null)p=A.e9(q)
n=k.a
n.c=new A.ap(q,p)
q=n}q.b=!0
return}if(j instanceof A.T&&(j.a&24)!==0){if((j.a&16)!==0){q=k.a
q.c=t.n.a(j.c)
q.b=!0}return}if(j instanceof A.T){m=k.b.a
l=new A.T(m.b,m.$ti)
j.cb(new A.fQ(l,m),new A.fR(l),t.H)
q=k.a
q.c=l
q.b=!1}},
$S:0}
A.fQ.prototype={
$1(a){this.a.cA(this.b)},
$S:11}
A.fR.prototype={
$2(a,b){A.ah(a)
t.j.a(b)
this.a.aM(new A.ap(a,b))},
$S:17}
A.fO.prototype={
$0(){var s,r,q,p,o,n,m,l,k
try{q=this.a
p=q.a
o=p.$ti
n=o.c
m=n.a(this.b)
l=p.b.b
q.c=l.ah(l,o.h("2/(1)").a(p.d),m,o.h("2/"),n)}catch(k){s=A.aM(k)
r=A.bk(k)
q=s
p=r
if(p==null)p=A.e9(q)
o=this.a
o.c=new A.ap(q,p)
o.b=!0}},
$S:0}
A.fN.prototype={
$0(){var s,r,q,p,o,n,m,l=this
try{s=t.n.a(l.a.a.c)
p=l.b
if(p.a.dI(s)&&p.a.e!=null){p.c=p.a.dE(s)
p.b=!1}}catch(o){r=A.aM(o)
q=A.bk(o)
p=t.n.a(l.a.a.c)
if(p.a===r){n=l.b
n.c=p
p=n}else{p=r
n=q
if(n==null)n=A.e9(p)
m=l.b
m.c=new A.ap(p,n)
p=m}p.b=!0}},
$S:0}
A.dR.prototype={}
A.dA.prototype={
gn(a){var s,r,q=this,p={},o=new A.T($.O,t.fJ)
p.a=0
s=q.$ti
r=s.h("~(1)?").a(new A.fm(p,q))
t.g5.a(new A.fn(p,o))
A.hW(q.a,q.b,r,!1,s.c)
return o}}
A.fm.prototype={
$1(a){this.b.$ti.c.a(a);++this.a.a},
$S(){return this.b.$ti.h("~(1)")}}
A.fn.prototype={
$0(){var s=this.b,r=s.$ti,q=r.h("1/").a(this.a.a),p=s.a5()
r.c.a(q)
s.a=8
s.c=q
A.bd(s,p)},
$S:0}
A.dY.prototype={}
A.fx.prototype={
dL(a,b,c){var s,r,q,p,o=this
c.h("~(0)").a(a)
c.a(b)
try{q=o.ah(o,a,b,t.H,c)
return q}catch(p){s=A.aM(p)
r=A.bk(p)
o.aS(o,s,r)}},
dg(a,b){return new A.fy(this,this.bJ(this,b.h("0()").a(a),b),b)},
dh(a,b){return new A.fz(this,this.aY(this,b.h("~(0)").a(a),t.H,b),b)},
aS(a,b,c){var s,r,q,p,o,n,m,l
t.j.a(c)
s=null
if(s==null){A.lI(b,c)
return}r=s.gbk()
q=r.gdS()
p=$.O
try{$.O=q
s.dD(r,r.gaW(),a,b,c)
$.O=p}catch(m){o=A.aM(m)
n=A.bk(m)
$.O=p
l=b===o?c:n
q.aS(r,o,l)}},
bN(a,b,c){var s,r,q
c.h("0()").a(b)
r=$.O
if(r===a)return b.$0()
s=r
$.O=a
try{r=b.$0()
return r}finally{$.O=s}q=null.gbk()
return null.dV(q,q.gaW(),a,b)},
ah(a,b,c,d,e){var s,r,q
d.h("@<0>").v(e).h("1(2)").a(b)
e.a(c)
r=$.O
if(r===a)return b.$1(c)
s=r
$.O=a
try{r=b.$1(c)
return r}finally{$.O=s}q=null.gbk()
return null.dD(q,q.gaW(),a,b,c)},
d5(a,b,c,d,e,f,g){var s,r,q
e.h("@<0>").v(f).v(g).h("1(2,3)").a(b)
f.a(c)
g.a(d)
r=$.O
if(r===a)return b.$2(c,d)
s=r
$.O=a
try{r=b.$2(c,d)
return r}finally{$.O=s}q=null.gbk()
return null.dW(q,q.gaW(),a,b,c,d)},
bJ(a,b,c){c.h("0()").a(b)
return b},
aY(a,b,c,d){c.h("@<0>").v(d).h("1(2)").a(b)
return b},
bI(a,b,c,d,e){c.h("@<0>").v(d).v(e).h("1(2,3)").a(b)
return b},
cH(a,b,c){return null},
a6(a,b){A.i5(a,t.M.a(b))
return}}
A.fy.prototype={
$0(){var s=this.a
return s.bN(s,this.b,this.c)},
$S(){return this.c.h("0()")}}
A.fz.prototype={
$1(a){var s=this.c
return this.a.dL(this.b,s.a(a),s)},
$S(){return this.c.h("~(0)")}}
A.h9.prototype={
$0(){A.kb(this.a,this.b)},
$S:0}
A.bf.prototype={
gt(a){var s=this,r=new A.ct(s,s.r,s.$ti.h("ct<1>"))
r.c=s.e
return r},
gn(a){return this.a},
gD(a){return this.a===0},
C(a,b){var s,r
if(b!=="__proto__"){s=this.b
if(s==null)return!1
return t.r.a(s[b])!=null}else{r=this.cD(b)
return r}},
cD(a){var s=this.d
if(s==null)return!1
return this.aQ(s[B.c.gF(a)&1073741823],a)>=0},
B(a,b){var s,r,q=this
q.$ti.c.a(b)
if(typeof b=="string"&&b!=="__proto__"){s=q.b
return q.br(s==null?q.b=A.hY():s,b)}else if(typeof b=="number"&&(b&1073741823)===b){r=q.c
return q.br(r==null?q.c=A.hY():r,b)}else return q.co(b)},
co(a){var s,r,q,p=this
p.$ti.c.a(a)
s=p.d
if(s==null)s=p.d=A.hY()
r=J.aA(a)&1073741823
q=s[r]
if(q==null)s[r]=[p.aV(a)]
else{if(p.aQ(q,a)>=0)return!1
q.push(p.aV(a))}return!0},
V(a,b){var s=this.d1(b)
return s},
d1(a){var s,r,q,p,o=this.d
if(o==null)return!1
s=J.aA(a)&1073741823
r=o[s]
q=this.aQ(r,a)
if(q<0)return!1
p=r.splice(q,1)[0]
if(0===r.length)delete o[s]
this.cz(p)
return!0},
br(a,b){this.$ti.c.a(b)
if(t.r.a(a[b])!=null)return!1
a[b]=this.aV(b)
return!0},
bC(){this.r=this.r+1&1073741823},
aV(a){var s,r=this,q=new A.dX(r.$ti.c.a(a))
if(r.e==null)r.e=r.f=q
else{s=r.f
s.toString
q.c=s
r.f=s.b=q}++r.a
r.bC()
return q},
cz(a){var s=this,r=a.c,q=a.b
if(r==null)s.e=q
else r.b=q
if(q==null)s.f=r
else q.c=r;--s.a
s.bC()},
aQ(a,b){var s,r
if(a==null)return-1
s=a.length
for(r=0;r<s;++r)if(J.S(a[r].a,b))return r
return-1},
$iiD:1}
A.dX.prototype={}
A.ct.prototype={
gq(){var s=this.d
return s==null?this.$ti.c.a(s):s},
m(){var s=this,r=s.c,q=s.a
if(s.b!==q.r)throw A.k(A.ae(q))
else if(r==null){s.d=null
return!1}else{s.d=s.$ti.h("1?").a(r.a)
s.c=r.b
return!0}},
$iQ:1}
A.A.prototype={
gt(a){return new A.aG(a,this.gn(a),A.bl(a).h("aG<A.E>"))},
O(a,b){return this.i(a,b)},
gD(a){return this.gn(a)===0},
gc6(a){return this.gn(a)!==0},
aj(a,b){var s,r
A.bl(a).h("P(A.E)").a(b)
s=this.gn(a)
for(r=0;r<s;++r){if(b.$1(this.i(a,r)))return!0
if(s!==this.gn(a))throw A.k(A.ae(a))}return!1},
cd(a,b){return new A.bb(a,b.h("bb<0>"))},
X(a,b,c){var s=A.bl(a)
return new A.M(a,s.v(c).h("1(A.E)").a(b),s.h("@<A.E>").v(c).h("M<1,2>"))},
k(a){return A.hK(a,"[","]")},
$ip:1,
$id:1,
$iy:1}
A.H.prototype={
ak(a,b,c){var s=A.q(this)
return A.iG(this,s.h("H.K"),s.h("H.V"),b,c)},
P(a,b){var s,r,q,p=A.q(this)
p.h("~(H.K,H.V)").a(b)
for(s=this.gM(),s=s.gt(s),p=p.h("H.V");s.m();){r=s.gq()
q=this.i(0,r)
b.$2(r,q==null?p.a(q):q)}},
gJ(){return this.gM().X(0,new A.eO(this),A.q(this).h("v<H.K,H.V>"))},
bf(a,b,c,d){var s,r,q,p,o,n=A.q(this)
n.v(c).v(d).h("v<1,2>(H.K,H.V)").a(b)
s=A.a3(c,d)
for(r=this.gM(),r=r.gt(r),n=n.h("H.V");r.m();){q=r.gq()
p=this.i(0,q)
o=b.$2(q,p==null?n.a(p):p)
s.j(0,o.a,o.b)}return s},
A(a){return this.gM().C(0,a)},
gn(a){var s=this.gM()
return s.gn(s)},
gD(a){var s=this.gM()
return s.gD(s)},
k(a){return A.hP(this)},
$iR:1}
A.eO.prototype={
$1(a){var s=this.a,r=A.q(s)
r.h("H.K").a(a)
s=s.i(0,a)
if(s==null)s=r.h("H.V").a(s)
return new A.v(a,s,r.h("v<H.K,H.V>"))},
$S(){return A.q(this.a).h("v<H.K,H.V>(H.K)")}}
A.eP.prototype={
$2(a,b){var s,r=this.a
if(!r.a)this.b.a+=", "
r.a=!1
r=this.b
s=A.z(a)
r.a=(r.a+=s)+": "
s=A.z(b)
r.a+=s},
$S:13}
A.aS.prototype={
gD(a){return this.gn(this)===0},
X(a,b,c){var s=A.q(this)
return new A.b2(this,s.v(c).h("1(2)").a(b),s.h("@<1>").v(c).h("b2<1,2>"))},
k(a){return A.hK(this,"{","}")},
$ip:1,
$id:1,
$icg:1}
A.cz.prototype={}
A.dV.prototype={
i(a,b){var s,r=this.b
if(r==null)return this.c.i(0,b)
else if(typeof b!="string")return null
else{s=r[b]
return typeof s=="undefined"?this.cX(b):s}},
gn(a){return this.b==null?this.c.a:this.a3().length},
gD(a){return this.gn(0)===0},
gM(){if(this.b==null){var s=this.c
return new A.b6(s,A.q(s).h("b6<1>"))}return new A.dW(this)},
j(a,b,c){var s,r,q=this
A.u(b)
if(q.b==null)q.c.j(0,b,c)
else if(q.A(b)){s=q.b
s[b]=c
r=q.a
if(r==null?s!=null:r!==s)r[b]=null}else q.bS().j(0,b,c)},
A(a){if(this.b==null)return this.c.A(a)
return Object.prototype.hasOwnProperty.call(this.a,a)},
V(a,b){if(this.b!=null&&!this.A(b))return null
return this.bS().V(0,b)},
P(a,b){var s,r,q,p,o=this
t.cA.a(b)
if(o.b==null)return o.c.P(0,b)
s=o.a3()
for(r=0;r<s.length;++r){q=s[r]
p=o.b[q]
if(typeof p=="undefined"){p=A.h4(o.a[q])
o.b[q]=p}b.$2(q,p)
if(s!==o.c)throw A.k(A.ae(o))}},
a3(){var s=t.bM.a(this.c)
if(s==null)s=this.c=A.n(Object.keys(this.a),t.s)
return s},
bS(){var s,r,q,p,o,n=this
if(n.b==null)return n.c
s=A.a3(t.N,t.z)
r=n.a3()
for(q=0;p=r.length,q<p;++q){o=r[q]
s.j(0,o,n.i(0,o))}if(p===0)B.a.B(r,"")
else B.a.dj(r)
n.a=n.b=null
return n.c=s},
cX(a){var s
if(!Object.prototype.hasOwnProperty.call(this.a,a))return null
s=A.h4(this.a[a])
return this.b[a]=s}}
A.dW.prototype={
gn(a){return this.a.gn(0)},
O(a,b){var s=this.a
if(s.b==null)s=s.gM().O(0,b)
else{s=s.a3()
if(!(b>=0&&b<s.length))return A.E(s,b)
s=s[b]}return s},
gt(a){var s=this.a
if(s.b==null){s=s.gM()
s=s.gt(s)}else{s=s.a3()
s=new J.aY(s,s.length,A.a1(s).h("aY<1>"))}return s},
C(a,b){return this.a.A(b)}}
A.cQ.prototype={}
A.cS.prototype={}
A.c_.prototype={
k(a){var s=A.cT(this.a)
return(this.b!=null?"Converting object to an encodable object failed:":"Converting object did not return an encodable object:")+" "+s}}
A.db.prototype={
k(a){return"Cyclic error in JSON stringify"}}
A.eI.prototype={
b6(a,b){var s=A.lF(a,this.gdk().a)
return s},
dl(a,b){var s=A.kL(a,this.gdm().b,null)
return s},
gdm(){return B.d_},
gdk(){return B.cZ}}
A.eK.prototype={}
A.eJ.prototype={}
A.fU.prototype={
cf(a){var s,r,q,p,o,n,m=a.length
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
aK(a){var s,r,q,p
for(s=this.a,r=s.length,q=0;q<r;++q){p=s[q]
if(a==null?p==null:a===p)throw A.k(new A.db(a,null))}B.a.B(s,a)},
aG(a){var s,r,q,p,o=this
if(o.ce(a))return
o.aK(a)
try{s=o.b.$1(a)
if(!o.ce(s)){q=A.iB(a,null,o.gbF())
throw A.k(q)}q=o.a
if(0>=q.length)return A.E(q,-1)
q.pop()}catch(p){r=A.aM(p)
q=A.iB(a,r,o.gbF())
throw A.k(q)}},
ce(a){var s,r,q=this
if(typeof a=="number"){if(!isFinite(a))return!1
q.c.a+=B.ad.k(a)
return!0}else if(a===!0){q.c.a+="true"
return!0}else if(a===!1){q.c.a+="false"
return!0}else if(a==null){q.c.a+="null"
return!0}else if(typeof a=="string"){s=q.c
s.a+='"'
q.cf(a)
s.a+='"'
return!0}else if(t._.b(a)){q.aK(a)
q.dP(a)
s=q.a
if(0>=s.length)return A.E(s,-1)
s.pop()
return!0}else if(t.G.b(a)){q.aK(a)
r=q.dQ(a)
s=q.a
if(0>=s.length)return A.E(s,-1)
s.pop()
return r}else return!1},
dP(a){var s,r,q=this.c
q.a+="["
s=J.e2(a)
if(s.gc6(a)){this.aG(s.i(a,0))
for(r=1;r<s.gn(a);++r){q.a+=","
this.aG(s.i(a,r))}}q.a+="]"},
dQ(a){var s,r,q,p,o,n,m=this,l={}
if(a.gD(a)){m.c.a+="{}"
return!0}s=a.gn(a)*2
r=A.iE(s,null,!1,t.X)
q=l.a=0
l.b=!0
a.P(0,new A.fV(l,r))
if(!l.b)return!1
p=m.c
p.a+="{"
for(o='"';q<s;q+=2,o=',"'){p.a+=o
m.cf(A.u(r[q]))
p.a+='":'
n=q+1
if(!(n<s))return A.E(r,n)
m.aG(r[n])}p.a+="}"
return!0}}
A.fV.prototype={
$2(a,b){var s,r
if(typeof a!="string")this.a.b=!1
s=this.b
r=this.a
B.a.j(s,r.a++,a)
B.a.j(s,r.a++,b)},
$S:13}
A.fT.prototype={
gbF(){var s=this.c.a
return s.charCodeAt(0)==0?s:s}}
A.fE.prototype={
k(a){return this.R()}}
A.K.prototype={
ga1(){return A.kq(this)}}
A.cM.prototype={
k(a){var s=this.a
if(s!=null)return"Assertion failed: "+A.cT(s)
return"Assertion failed"}}
A.aJ.prototype={}
A.aE.prototype={
gaP(){return"Invalid argument"+(!this.a?"(s)":"")},
gaO(){return""},
k(a){var s=this,r=s.c,q=r==null?"":" ("+r+")",p=s.d,o=p==null?"":": "+A.z(p),n=s.gaP()+q+o
if(!s.a)return n
return n+s.gaO()+": "+A.cT(s.gbe())},
gbe(){return this.b}}
A.cc.prototype={
gbe(){return A.j5(this.b)},
gaP(){return"RangeError"},
gaO(){var s,r=this.e,q=this.f
if(r==null)s=q!=null?": Not less than or equal to "+A.z(q):""
else if(q==null)s=": Not greater than or equal to "+A.z(r)
else if(q>r)s=": Not in inclusive range "+A.z(r)+".."+A.z(q)
else s=q<r?": Valid value range is empty":": Only valid value is "+A.z(r)
return s}}
A.d5.prototype={
gbe(){return A.J(this.b)},
gaP(){return"RangeError"},
gaO(){if(A.J(this.b)<0)return": index must not be negative"
var s=this.f
if(s===0)return": no indices are valid"
return": index should be less than "+s},
gn(a){return this.f}}
A.ck.prototype={
k(a){return"Unsupported operation: "+this.a}}
A.dJ.prototype={
k(a){return"UnimplementedError: "+this.a}}
A.b9.prototype={
k(a){return"Bad state: "+this.a}}
A.cR.prototype={
k(a){var s=this.a
if(s==null)return"Concurrent modification during iteration."
return"Concurrent modification during iteration: "+A.cT(s)+"."}}
A.dq.prototype={
k(a){return"Out of Memory"},
ga1(){return null},
$iK:1}
A.ci.prototype={
k(a){return"Stack Overflow"},
ga1(){return null},
$iK:1}
A.fH.prototype={
k(a){return"Exception: "+this.a}}
A.eA.prototype={
k(a){var s=this.a,r=""!==s?"FormatException: "+s:"FormatException",q=this.b
if(typeof q=="string"){if(q.length>78)q=B.c.a_(q,0,75)+"..."
return r+"\n"+q}else return r}}
A.d.prototype={
X(a,b,c){var s=A.q(this)
return A.c4(this,s.v(c).h("1(d.E)").a(b),s.h("d.E"),c)},
bi(a,b){var s=A.q(this)
return new A.ac(this,s.h("P(d.E)").a(b),s.h("ac<d.E>"))},
C(a,b){var s
for(s=this.gt(this);s.m();)if(J.S(s.gq(),b))return!0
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
cc(a,b){var s=A.q(this).h("d.E")
if(b)s=A.aH(this,s)
else{s=A.aH(this,s)
s.$flags=1
s=s}return s},
gn(a){var s,r=this.gt(this)
for(s=0;r.m();)++s
return s},
gD(a){return!this.gt(this).m()},
O(a,b){var s,r
A.ks(b,"index")
s=this.gt(this)
for(r=b;s.m();){if(r===0)return s.gq();--r}throw A.k(A.iy(b,b-r,this,"index"))},
k(a){return A.ki(this,"(",")")}}
A.v.prototype={
k(a){return"MapEntry("+A.z(this.a)+": "+A.z(this.b)+")"}}
A.a8.prototype={
gF(a){return A.r.prototype.gF.call(this,0)},
k(a){return"null"}}
A.r.prototype={$ir:1,
G(a,b){return this===b},
gF(a){return A.dt(this)},
k(a){return"Instance of '"+A.du(this)+"'"},
gI(a){return A.bI(this)},
toString(){return this.k(this)}}
A.e0.prototype={
k(a){return""},
$iaT:1}
A.by.prototype={
gn(a){return this.a.length},
k(a){var s=this.a
return s.charCodeAt(0)==0?s:s},
$iky:1}
A.cU.prototype={
k(a){return"Expando:null"}}
A.ea.prototype={
gbh(){var s=A.au(A.e(A.e(v.G.window).localStorage).getItem("auth.token"))
if(s==null||s.length===0)return null
return s}}
A.en.prototype={
d7(){if(this.f)return
this.f=!0
A.hz(new A.ex(this))},
cV(){var s,r,q,p,o,n,m,l,k,j=this,i=j.b
if(i==null)return
s=j.a
r=A.iS(s)
q=j.d
p=A.a3(t.N,t.k)
o=j.c
n=A.J(A.e(s.childNodes).length)>0?A.U(A.e(s.childNodes).item(0)):null
if(o!=null&&n!=null&&j.r){j.aX(n,i,p,o,s,"0",q)
while(A.J(A.e(s.childNodes).length)>1){m=A.U(A.e(s.childNodes).item(A.J(A.e(s.childNodes).length)-1))
if(m!=null)A.e(s.removeChild(m))
else break}}else{l=j.W(i,"0",q,p)
if(n!=null){A.e(s.replaceChild(l,n))
while(A.J(A.e(s.childNodes).length)>1){m=A.U(A.e(s.childNodes).item(A.J(A.e(s.childNodes).length)-1))
if(m!=null)A.e(s.removeChild(m))
else break}}else A.e(s.appendChild(l))}j.c=i
j.bL(r,s)
for(s=new A.I(q,A.q(q).h("I<1,2>")).gt(0);s.m();){k=s.d
if(!p.A(k.a))j.ai(k.b)}j.d=p
j.r=!0},
W(a,b,c,d){var s=this,r=t.A
r.a(c)
r.a(d)
A:{if(a instanceof A.aO){r=A.e(A.e(v.G.document).createTextNode(a.a))
break A}if(a instanceof A.b4){r=s.cG(a.a,b,c,d)
break A}if(a instanceof A.a6){r=s.cF(a.a,a.b,a.c,b,c,d)
break A}if(a instanceof A.V){r=s.ae(a,b,c,d)
break A}if(a instanceof A.b3){r=s.ae(a.a,b,c,d)
break A}r=A.bo(A.dL("Unsupported FlintNode type: "+A.bI(a).k(0)))}return r},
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
t.I.a(b)
t.U.a(c)
s=t.A
s.a(e)
s.a(f)
r=this.cE(a)
if(a==="select"){s=b.i(0,"value")
q=s==null?null:J.w(s)}else q=null
this.cu(r,b)
for(s=d+".",p=0;p<c.length;++p)A.e(r.appendChild(this.W(c[p],s+p,e,f)))
if(q!=null)r.value=q
return r},
cE(a){if(B.h4.C(0,a))return A.e(A.e(v.G.document).createElementNS("http://www.w3.org/2000/svg",a))
return A.e(A.e(v.G.document).createElement(a))},
cB(a,b){return b},
ae(a,b,c,d){var s,r,q,p,o,n,m=this
t.dH.a(a)
s=t.A
s.a(c)
s.a(d)
r=m.cB(a,b)
q=c.i(0,r)
s=q!=null
if(s){p=q.a
if(p instanceof A.W)if(a instanceof A.W)if(A.bI(p)===A.bI(a))t.eh.a(q.a).ga0()}o=s&&A.bI(q.a)===A.bI(a)&&q.a.gaE()&&a.gaE()
n=o?q:new A.co(a,A.e(A.e(v.G.document).createElement("flint-component")),A.a3(t.N,t.k))
if(s&&!o)m.ai(q)
d.j(0,r,n)
if(o)n.a.aF(a)
n.a.b1(new A.er(m,n))
m.bK(n)
s=m.r&&o
p=n.a
if(s)p.am()
else A.hz(p.gb7())
return n.b},
d6(a){if(a.e)return
a.e=!0
A.hz(new A.ew(this,a))},
bK(a){var s,r,q,p,o,n=this,m=a.d,l=A.a3(t.N,t.k),k=a.b,j=A.iS(k)
a.a.b9()
k.setAttribute("style","display: contents;")
s=n.bE(a.a.U())
r=a.c
q=A.J(A.e(k.childNodes).length)>0?A.U(A.e(k.childNodes).item(0)):null
if(r!=null&&q!=null&&a.f){n.aX(q,s,l,r,k,"c",m)
while(A.J(A.e(k.childNodes).length)>1){p=A.U(A.e(k.childNodes).item(A.J(A.e(k.childNodes).length)-1))
if(p!=null)A.e(k.removeChild(p))
else break}}else{k.textContent=""
A.e(k.appendChild(n.W(s,"c",m,l)))}a.c=s
n.bL(j,k)
for(k=new A.I(m,A.q(m).h("I<1,2>")).gt(0);k.m();){o=k.d
if(!l.A(o.a))n.ai(o.b)}a.sdi(l)
a.f=!0},
aX(a,b,c,d,e,f,g){var s,r,q,p,o,n,m=this,l=t.A
l.a(g)
l.a(c)
if(d instanceof A.aO&&b instanceof A.aO){l=b.a
if(d.a!==l)a.textContent=l
return a}if(d instanceof A.b4&&b instanceof A.b4){l=A.u(a.tagName)
if(l.toLowerCase()==="flint-fragment"){m.bH(a,d.a,b.a,f,g,c)
return a}}if(d instanceof A.a6&&b instanceof A.a6){l=A.u(a.tagName)
s=b.a
if(l.toLowerCase()===s.toLowerCase()){l=b.b
m.cW(a,d.b,l)
m.bH(a,d.c,b.c,f,g,c)
if(s==="select"){l=l.i(0,"value")
r=l==null?null:J.w(l)
if(r!=null&&A.u(a.value)!==r)a.value=r}return a}}q=m.a4(d)
p=m.a4(b)
if(q!=null&&p!=null){o=m.ae(p,f,g,c)
if(o!==a)A.e(e.replaceChild(o,a))
return o}n=m.W(b,f,g,c)
A.e(e.replaceChild(n,a))
return n},
a4(a){if(a instanceof A.V)return a
if(a instanceof A.b3)return a.a
return null},
bH(a,b,c,d,e,f){var s,r,q,p,o,n,m,l=this,k=t.U
k.a(b)
k.a(c)
k=t.A
k.a(e)
k.a(f)
if(B.a.aj(b,new A.et(l))||B.a.aj(c,new A.eu(l))){l.d_(a,b,c,d,e,f)
return}s=Math.min(b.length,c.length)
r=A.J(A.e(a.childNodes).length)
for(k=d+".",q=0;q<s;++q){p=k+q
if(q<r){o=A.U(A.e(a.childNodes).item(q))
if(o!=null){if(!(q<b.length))return A.E(b,q)
n=b[q]
if(!(q<c.length))return A.E(c,q)
l.aX(o,c[q],f,n,a,p,e)}}else{if(!(q<c.length))return A.E(c,q)
A.e(a.appendChild(l.W(c[q],p,e,f)))}}n=c.length
q=b.length
if(n>q)for(;q<c.length;++q)A.e(a.appendChild(l.W(c[q],k+q,e,f)))
else if(q>n)while(A.J(A.e(a.childNodes).length)>c.length){m=A.U(A.e(a.childNodes).item(A.J(A.e(a.childNodes).length)-1))
if(m!=null)A.e(a.removeChild(m))
else break}},
d_(a,b,c,d,e,f){var s,r,q,p,o,n,m,l,k=t.U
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
m=r<A.J(A.e(a.childNodes).length)?A.U(A.e(a.childNodes).item(r)):null
if(m!==n)if(m!=null)A.e(a.insertBefore(n,m))
else A.e(a.appendChild(n))}while(A.J(A.e(a.childNodes).length)>s.length){l=A.U(A.e(a.childNodes).item(A.J(A.e(a.childNodes).length)-1))
if(l!=null)A.e(a.removeChild(l))
else break}},
cW(a,b,c){var s,r,q,p,o=t.I
o.a(b)
o.a(c)
for(o=b.gJ(),o=o.gt(o);o.m();){s=o.gq()
r=s.a
q=s.b
if(q==null||J.S(q,!1))continue
if(!c.A(r)||c.i(0,r)==null||J.S(c.i(0,r),!1))this.d3(a,r,q)}for(o=c.gJ(),o=o.gt(o);o.m();){s=o.gq()
r=s.a
p=s.b
if(p==null||J.S(p,!1))continue
if(!J.S(b.i(0,r),p))this.bt(a,r,p)}},
d3(a,b,c){var s
if(b==="_flintStyleCss"||b==="_flintMediaController"||b==="_flintCanvasController"||b==="_flintThreeSceneController")return
if(b==="className"){a.className=""
return}if(b==="style"){a.removeAttribute("style")
return}if(B.c.L(b,"on")){s=$.hD()
A.hJ(a)
s=s.a.get(a)
if(s!=null)J.k_(s,B.c.bn(b,2).toLowerCase())
return}if(b==="value"){a.value=""
a.value=""
a.value=""
return}if(b==="checked"){a.checked=!1
a.removeAttribute("checked")
return}a.removeAttribute(b)},
bt(a,b,c){var s,r=this
if(b==="_flintStyleCss"){r.d0(J.w(c))
return}if(b==="_flintMediaController")return
if(b==="_flintCanvasController")return
if(b==="_flintThreeSceneController")return
if(b==="className"){a.className=J.w(c)
return}if(b==="style"){r.cv(a,c)
return}if(r.cs(a,b,c))return
if(r.ct(a,b,c))return
if(B.c.L(b,"on")&&t.Z.b(c)){r.cR(a,B.c.bn(b,2).toLowerCase(),c)
return}s=J.ai(c)
if(s.G(c,!0)){a.setAttribute(b,"")
return}a.setAttribute(b,s.k(c))},
cu(a,b){t.I.a(b).P(0,new A.eo(this,a))},
bL(a,b){if(a==null)return
if(!a.c9(b))A.hz(new A.ev(a,b))},
ai(a){var s
for(s=a.d,s=new A.b7(s,s.r,s.e,A.q(s).h("b7<2>"));s.m();)this.ai(s.d)
a.a.bj()},
cs(a,b,c){var s,r
if(b==="value"){s=J.w(c)
if(A.u(a.value)!==s)a.value=s
return!0}if(b==="checked"){r=J.ai(c)
a.checked=r.G(c,!0)
if(r.G(c,!0))a.setAttribute(b,"")
return!0}return!1},
ct(a,b,c){var s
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
d0(a){var s,r,q,p
if(B.c.K(a).length===0)return
s="flint-style-"+B.c.gF(a)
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
cv(a,b){var s,r
if(typeof b=="string"){a.setAttribute("style",b)
return}if(t.I.b(b)){s=b.gJ().bi(0,new A.ep())
r=s.$ti
a.setAttribute("style",new A.a_(s,r.h("c(1)").a(new A.eq()),r.h("a_<1,c>")).E(0,"; "))}},
cR(a,b,c){var s,r,q,p=$.hD()
A.hJ(a)
s=p.a
r=s.get(a)
if(r==null){r=A.a3(t.N,t.Z)
p.$ti.h("1?").a(r)
s.set(a,r)}q=r.A(b)
r.j(0,b,c)
if(!q)a.addEventListener(b,A.h8(new A.es(a,b)))},
bE(a){var s
if(a instanceof A.x)return a
if(a instanceof A.V)return new A.b3(a)
s=a==null?null:J.w(a)
return new A.aO(s==null?"":s)}}
A.ex.prototype={
$0(){var s=this.a
s.f=!1
s.cV()},
$S:0}
A.er.prototype={
$0(){return this.a.d6(this.b)},
$S:0}
A.ew.prototype={
$0(){var s=this.b
s.e=!1
this.a.bK(s)
if(s.f)s.a.am()},
$S:0}
A.et.prototype={
$1(a){this.a.a4(t.w.a(a))
return!1},
$S:14}
A.eu.prototype={
$1(a){this.a.a4(t.w.a(a))
return!1},
$S:14}
A.eo.prototype={
$2(a,b){A.u(a)
if(b==null||J.S(b,!1))return
this.a.bt(this.b,a,b)},
$S:16}
A.ev.prototype={
$0(){return this.a.c9(this.b)},
$S:0}
A.ep.prototype={
$1(a){return t.d.a(a).b!=null},
$S:2}
A.eq.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.z(a.b)},
$S:4}
A.es.prototype={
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
A.co.prototype={
sdi(a){this.d=t.A.a(a)}}
A.dN.prototype={
c9(a){var s,r,q=this,p=q.cK(a)
if(p==null)return!1
s=A.u(p.tagName).toLowerCase()
if(s==="input"){r=q.b
if(A.u(p.value)!==r)p.value=r
p.focus()
q.bM(p)
return!0}if(s==="textarea"){r=q.b
if(A.u(p.value)!==r)p.value=r
p.focus()
q.bM(p)
return!0}return!1},
cK(a){var s,r,q,p,o,n=this,m=n.cL(a)
if(m!=null)return m
s=n.c
if(s!=null){r=A.U(A.e(v.G.document).getElementById(s))
if(r!=null&&A.e1(a.contains(r))&&n.bA(r))return r}q=A.e(a.querySelectorAll(n.a))
for(s=t.m,p=0;p<A.J(q.length);++p){o=A.U(q.item(p))
if(s.b(o)&&n.bA(o))return o}return null},
cL(a){var s,r,q,p,o,n,m=null,l=this.f
if(l==null||l.length===0)return m
for(s=l.length,r=a,q=0;q<l.length;l.length===s||(0,A.e5)(l),++q,r=n){p=l[q]
o=A.e(r.childNodes)
if(p<0||p>=A.J(o.length))return m
n=A.U(o.item(p))
if(n==null)return m}s=this.bB(r,!0)
if(s)return r
return m},
bB(a,b){var s,r,q,p=this,o=A.u(a.tagName).toLowerCase()
if(o!==p.a)return!1
if(o==="input"){s=p.e
if(s!=null&&A.u(a.type)!==s)return!1
s=p.d
r=s==null
if(!r&&A.u(a.name)===s)return!0
s=p.c
q=s==null
if(!q&&A.u(a.id)===s)return!0
return b&&r&&q}if(o==="textarea"){s=p.d
r=s==null
if(!r&&A.u(a.name)===s)return!0
s=p.c
q=s==null
if(!q&&A.u(a.id)===s)return!0
return b&&r&&q}return!1},
bA(a){return this.bB(a,!1)},
bM(a){var s,r,q=this.r,p=this.w
if(q==null||p==null)return
try{s=A.u(a.tagName).toLowerCase()
if(J.S(s,"input"))a.setSelectionRange(q,p)
else if(J.S(s,"textarea"))a.setSelectionRange(q,p)}catch(r){}}}
A.V.prototype={
gaE(){return!1},
N(a){var s
t.M.a(a).$0()
s=this.b
if(s!=null)s.$0()},
b9(){if(this.c)return
this.c=!0},
a7(){},
am(){},
aF(a){},
bj(){},
b1(a){this.b=t.M.a(a)}}
A.W.prototype={
ga0(){if(!this.f)this.f=!0
return this.e},
gaE(){return!0},
b1(a){this.ck(t.M.a(a))
this.ga0()},
b9(){this.ga0()
this.cl()},
U(){this.ga0()
throw A.k(A.hV(A.bI(this).k(0)+" must override either build() or createState()."))},
a7(){this.ga0()},
am(){this.ga0()},
bj(){},
aF(a){this.d=A.q(this).h("W<W.0>").a(a).d}}
A.hw.prototype={
$1(a){return B.c.K(A.u(a)).length!==0},
$S:5}
A.hs.prototype={
$1(a){A.au(a)
return a!=null&&B.c.K(a).length!==0},
$S:18}
A.ht.prototype={
$1(a){A.au(a)
a.toString
return B.c.K(a)},
$S:19}
A.hB.prototype={
$1(a){t.d.a(a)
return a.b!=null&&a.a!=="_cssText"},
$S:2}
A.hC.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.z(a.b)},
$S:4}
A.ha.prototype={
$1(a){t.dv.a(a)
return a.a+":"+A.hA(a.b.T())},
$S:40}
A.hb.prototype={
$1(a){t.ce.a(a)
return a.a.c+":"+A.hA(a.b.T())},
$S:21}
A.hc.prototype={
$1(a){t.ah.a(a)
return a.a.b+":"+A.hA(a.b.T())},
$S:22}
A.hd.prototype={
$1(a){t.d.a(a)
return a.b!=null&&a.a!=="_cssText"},
$S:2}
A.he.prototype={
$1(a){t.d.a(a)
return a.a+": "+A.z(a.b)+" !important"},
$S:4}
A.x.prototype={}
A.aO.prototype={}
A.b4.prototype={}
A.a6.prototype={}
A.b3.prototype={}
A.bS.prototype={}
A.cX.prototype={}
A.hk.prototype={
$2(a,b){var s=0,r=A.jg(t.H),q,p=this,o,n,m,l,k,j
var $async$$2=A.jl(function(c,d){if(c===1)return A.j6(d,r)
for(;;)switch(s){case 0:j=new A.cX()
for(o=p.c,n=0;!1;++n)o[n].$1(j)
o=p.a
m=o.a
m=m==null?null:m.dX(a.a,m.gdU())
if(m==null){m=p.d.i(0,a.a)
l=m}else l=m
s=l==null?3:4
break
case 3:m=new A.T($.O,t.fl)
m.a=8
s=5
return A.i1(m,$async$$2)
case 5:l=d
case 4:if(b!==o.b){s=1
break}if(l==null)throw A.k(A.aU('Flint page "'+a.a+'" was not registered.'))
k=l.$1(a.b)
if(k==null)k=p.f.$1(a.a)
o=p.r
o.b=o.bE(k)
o.d7()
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
return A.i1(A.le(n.b),$async$$0)
case 7:m=b
if(!J.S(i,j.b)){s=1
break}n.c.setAttribute("data-flint-page",B.D.dl(m.a,null))
if(m.b!=null&&m.b.length!==0){j=A.e(v.G.document)
l=m.b
l.toString
j.title=l}s=8
return A.i1(n.d.$2(A.iv(m.a),i),$async$$0)
case 8:p=2
s=6
break
case 4:p=3
h=o.pop()
j=v.G
A.e(A.e(j.window).location).assign(A.u(A.e(A.e(j.window).location).pathname)+A.u(A.e(A.e(j.window).location).search))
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
A.h1.prototype={
$2(a,b){return new A.v(J.w(a),b,t.t)},
$S:12}
A.h6.prototype={
$1(a){var s,r,q,p,o,n,m,l=this,k=l.a
if(A.J(k.status)<200||A.J(k.status)>=300){l.b.b3(new A.b9("HTTP "+A.J(k.status)))
return}try{r=A.u(k.responseText)
q=A.e(A.e(v.G.document).createElement("div"))
q.innerHTML=r
p=A.U(q.querySelector(l.c))
if(p==null)p=A.U(q.querySelector("[data-flint-page]"))
o=p==null?null:A.au(p.getAttribute("data-flint-page"))
if(o==null||B.c.K(o).length===0)A.bo(A.aU("Missing data-flint-page payload in fetched page."))
n=B.D.b6(o,null)
if(!t.P.b(n))A.bo(A.aU("Invalid fetched Flint page payload."))
l.b.b2(new A.cr(n,A.lW(r)))}catch(m){s=A.aM(m)
l.b.b3(s)}},
$S:6}
A.h7.prototype={
$1(a){this.a.b3(new A.b9("Navigation request failed."))},
$S:6}
A.cr.prototype={}
A.dy.prototype={
dH(a){this.$ti.h("~(1)").a(a)
this.b.B(0,a)
return new A.fl(this,a)},
c8(){var s,r,q
for(s=A.iF(this.b,!0,this.$ti.h("~(1)")),r=s.length,q=0;q<r;++q)s[q].$1(this.a)}}
A.fl.prototype={
$0(){return this.a.b.V(0,this.b)},
$S:0}
A.bx.prototype={
gaE(){return!0},
U(){var s=this.y.a
return this.z.$1(s)},
a7(){this.bv()},
am(){this.bv()},
aF(a){var s=this.$ti
s.a(a)
this.y=a.y
this.z=s.h("r?(1)").a(a.z)},
bj(){var s=this.as
if(s!=null)s.$0()
this.Q=this.as=null},
bv(){var s,r=this
if(r.Q===r.y)return
s=r.as
if(s!=null)s.$0()
s=r.y
r.Q=s
r.as=s.dH(new A.fk(r))}}
A.fk.prototype={
$1(a){var s=this.a
s.$ti.c.a(a)
s.N(new A.fj())},
$S(){return this.a.$ti.h("~(1)")}}
A.fj.prototype={
$0(){},
$S:0}
A.bK.prototype={
dK(a){var s=A.au(A.e(A.e(v.G.window).localStorage).getItem(a))
if(s==null||s.length===0)return null
return B.D.b6(s,null)},
bg(a){var s=this.dK(a)
if(t.P.b(s))return s
if(t.G.b(s))return s.bf(0,new A.ee(),t.N,t.z)
return B.ai}}
A.ee.prototype={
$2(a,b){return new A.v(J.w(a),b,t.t)},
$S:12}
A.de.prototype={}
A.dM.prototype={}
A.f.prototype={
k(a){return this.a}}
A.l.prototype={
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
c7=A.i(e5.bV,!0)
c8=A.i(e5.bW,!0)
c9=A.i(e5.bX,!0)
d0=A.i(e5.bY,!0)
d1=A.i(e5.an,!0)
d2=A.i(e5.bZ,!0)
d3=A.i(e5.ao,!1)
d4=A.i(e5.c0,!0)
d5=A.i(e5.c1,!0)
d6=A.i(e5.ap,!1)
d7=e5.aq
if(d7!=null)d7=d7.p()
else d7=e6
d8=e5.ba
d8=d8==null?e6:d8.p()
if(d8==null)d8=e6
d9=e5.bb
d9=d9==null?e6:d9.p()
if(d9==null)d9=e6
e0=A.i(e5.c_,!0)
e1=A.i(e5.bc,!0)
e2=e5.ar
e2=e2 instanceof A.a5?e2.p():A.i(e2,!1)
e3=t.N
e4=t.X
e4=A.b8(A.lZ(A.aC(["padding",e7,"margin",s,"width",r,"height",q,"min-width",p,"max-width",o,"min-height",n,"max-height",m,"display",l,"gap",k,"align-items",j,"justify-items",i,"justify-content",h,"flex",g,"flex-direction",f,"flex-wrap",e,"flex-grow",d,"flex-shrink",c,"flex-basis",b,"grid-template-columns",a,"grid-template-rows",a0,"position",a1,"top",a2,"right",a3,"bottom",a4,"left",a5,"z-index",e5.go,"overflow",a6,"overflow-x",a7,"overflow-y",a8,"box-sizing",a9,"scroll-behavior",b0,"scrollbar-display",b2,"scrollbar-width",b3,"-ms-overflow-style",b1,"aspect-ratio",b4,"object-fit",b5,"transform",b6,"backdrop-filter",b7,"mask-image",b8,"font-family",b9,"font-size",c0,"font-weight",c1,"line-height",c2,"letter-spacing",c3,"color",c4,"text-align",null,"text-transform",c5,"text-decoration",c6,"text-overflow",c7,"white-space",c8,"word-break",c9,"overflow-wrap",d0,"cursor",d1,"resize",d2,"background",d3,"background-clip",d4,"-webkit-background-clip",d5,"border-radius",d6,"border",d7,"border-top",d8,"border-right",null,"border-bottom",d9,"border-left",null,"border-collapse",e0,"outline",e1,"box-shadow",e2,"opacity",e5.au,"transition",A.i(e5.av,!0),"animation",A.i(e5.c2,!0),"will-change",A.i(e5.c3,!0)],e3,e4)),e3,e4)
e3=e5.aD
if(e3!=null)e4.H(0,e3)
return e4},
gbU(){var s=this,r=A.a3(t.E,t.x),q=s.a9
if(q!=null)r.j(0,B.aw,q)
q=s.aa
if(q!=null)r.j(0,B.ax,q)
q=s.ab
if(q!=null)r.j(0,B.au,q)
q=s.ac
if(q!=null)r.j(0,B.av,q)
return r},
gbm(){var s=this,r=A.a3(t.N,t.x),q=s.a8
if(q!=null)r.j(0,":hover",q)
q=s.aw
if(q!=null)r.j(0,":focus",q)
q=s.az
if(q!=null)r.j(0,":focus-visible",q)
q=s.aA
if(q!=null)r.j(0,":active",q)
return r},
gca(){var s=A.a3(t.W,t.x),r=this.aB
if(r!=null)s.j(0,B.B,r)
r=this.aC
if(r!=null)s.j(0,B.r,r)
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
b6=e0.an
if(b6==null)b6=d9.an
b7=e0.ao
if(b7==null)b7=d9.ao
b8=e0.ap
if(b8==null)b8=d9.ap
b9=e0.aq
if(b9==null)b9=d9.aq
c0=e0.ba
if(c0==null)c0=d9.ba
c1=e0.bb
if(c1==null)c1=d9.bb
c2=e0.bc
if(c2==null)c2=d9.bc
c3=e0.ar
if(c3==null)c3=d9.ar
c4=e0.au
if(c4==null)c4=d9.au
c5=e0.av
if(c5==null)c5=d9.av
c6=e0.a8
if(c6!=null){c7=d9.a8
if(c7!=null)c6=c7.Z(c6)}else c6=d9.a8
c7=e0.aw
if(c7==null)c7=d9.aw
c8=e0.az
if(c8==null)c8=d9.az
c9=e0.aA
if(c9==null)c9=d9.aA
d0=e0.aB
if(d0==null)d0=d9.aB
d1=e0.aC
if(d1==null)d1=d9.aC
d2=e0.a9
if(d2==null)d2=d9.a9
d3=e0.aa
if(d3==null)d3=d9.aa
d4=e0.ab
if(d4==null)d4=d9.ab
d5=e0.ac
if(d5==null)d5=d9.ac
d6=d9.aD
d7=d6==null
if(d7&&e0.aD==null)d6=null
else{d8=t.N
d8=A.a3(d8,d8)
if(!d7)d8.H(0,d6)
d6=e0.aD
if(d6!=null)d8.H(0,d6)
d6=d8}return A.a(c9,i,d9.c2,d9.p1,a8,b7,d9.c0,b9,c1,d9.c_,d9.dt,d9.dr,d9.ds,c0,a0,a4,d9.dw,b4,b6,d6,d1,d9.dv,k,d9.dA,g,d9.cx,f,d9.ch,d9.CW,e,c7,c8,a9,b0,b1,j,d9.du,d,d9.db,p,c6,d9.dB,h,d9.Q,a1,b3,d4,d0,b2,r,d9.R8,l,n,d3,m,o,a6,c4,c2,a3,d9.bY,d9.k1,d9.k2,s,c,b8,d9.bZ,a,a5,d9.ok,d9.dz,c3,d2,d9.xr,b5,d9.bV,d9.y1,b,a7,c5,d9.c1,d9.bW,q,d9.c3,d9.bX,d5,a2)}}
A.d0.prototype={
k(a){return this.a}}
A.eb.prototype={
k(a){return this.a}}
A.d1.prototype={
k(a){return this.a}}
A.ab.prototype={
p(){var s=A.i(this.a,!1),r=this.b
if(r==null)return s
return s+" "+A.lj(r)}}
A.aB.prototype={
R(){return"Breakpoint."+this.b}}
A.dH.prototype={
gb5(){var s,r,q,p,o,n=A.a3(t.N,t.X)
for(s=this.a.gJ(),s=s.gt(s);s.m();){r=s.gq()
q=r.a
q=B.c.K(A.cI(q,".","-"))
p=A.dv("[^a-zA-Z0-9_-]+",!0,!1)
q=A.cI(q,p,"-")
p=A.dv("^-+|-+$",!0,!1)
o=A.cI(q,p,"")
q=o.length===0?"style":o
n.j(0,"--"+q,r.b)}return n}}
A.aj.prototype={
R(){return"FlintThemeMode."+this.b}}
A.b.prototype={
p(){var s="var(--"+A.lJ(A.cI(this.a,".","-")),r=this.b
if(r==null)return s+")"
return s+", "+A.i(r,!1)+")"},
k(a){return this.p()}}
A.cY.prototype={
gb0(){var s,r,q,p,o,n=this,m="surface",l="flint-color.surface",k="surfaceMuted",j="flint-color.surfaceMuted",i="surfaceBorder",h="flint-color.surfaceBorder",g="text",f="flint-color.text",e="muted",d="color.mutedText",c="color.navText",b="color.docsText",a="color.surfaceInverse",a0="color.textInverse",a1=t.N,a2=t.X,a3=A.a3(a1,a2)
for(s=n.b,r=s.gJ(),q=r.$ti,r=new A.aa(r.a(),q.h("aa<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.j(0,"color."+p.a,p.b)}for(r=n.c.gJ(),q=r.$ti,r=new A.aa(r.a(),q.h("aa<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.j(0,"space."+p.a,p.b)}for(r=n.d.gJ(),q=r.$ti,r=new A.aa(r.a(),q.h("aa<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.j(0,"radius."+p.a,p.b)}for(r=n.e.gJ(),q=r.$ti,r=new A.aa(r.a(),q.h("aa<1>")),q=q.c;r.m();){p=r.b
if(p==null)p=q.a(p)
a3.j(0,"shadow."+p.a,p.b)}for(r=B.dH.gJ(),q=r.$ti,r=new A.aa(r.a(),q.h("aa<1>")),q=q.c;r.m();){p=r.b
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
o.j(0,"color.tooltipText",s.i(0,m))}a1=A.b8(a3,a1,a2)
a1.H(0,o)
return new A.dH(a1)}}
A.ez.prototype={}
A.Z.prototype={
gcj(){var s=this.a
if(typeof s=="number")return A.z(s)+"%"
return J.w(s)}}
A.aI.prototype={
gal(){var s=this.b,r=A.a1(s),q=r.h("M<1,c>"),p=new A.M(s,r.h("c(1)").a(new A.fp()),q).bo(0,q.h("P(a7.E)").a(new A.fq())).E(0,"\n")
if(p.length===0)return""
return"@keyframes "+this.a+" {\n"+p+"\n}"}}
A.fp.prototype={
$1(a){var s
t.fo.a(a)
s=A.ih(a.b.T())
if(s.length===0)return""
return"  "+a.gcj()+" { "+s+"; }"},
$S:27}
A.fq.prototype={
$1(a){return A.u(a).length!==0},
$S:5}
A.fb.prototype={
gal(){var s,r,q,p,o=this,n=o.b,m=o.c
if(m==null)n=null
else{s=m.c===B.r?m.b:m.a
n=s}s=A.n([],t.s)
if(n!=null)s.push(o.aL(":root",n.gb0().gb5()))
r=m!=null
if(r)s.push(o.aL(':root[data-theme="light"], [data-theme="light"]',m.a.gb0().gb5()))
if(r)s.push(o.aL(':root[data-theme="dark"], [data-theme="dark"]',m.b.gb0().gb5()))
m=o.r
if(m!=null)s.push(o.a2("*",m))
m=o.e
if(m!=null)s.push(o.a2("html",m))
m=o.f
if(m!=null)s.push(o.a2("body",m))
m=o.w
if(m!=null)s.push(o.a2("a",m))
for(m=B.ec.gJ(),r=m.$ti,m=new A.aa(m.a(),r.h("aa<1>")),r=r.c;m.m();){q=m.b
if(q==null)q=r.a(q)
s.push(o.a2(q.a,q.b))}for(m=o.y,r=m.length,p=0;p<m.length;m.length===r||(0,A.e5)(m),++p)s.push(m[p].gal())
return new A.ac(s,t.h.a(new A.fc()),t.B).E(0,"\n")},
a2(a,b){var s,r=b.T(),q=A.ih(t.I.a(r)),p=A.lN(a,r.i(0,"scrollbar-display"))
if(B.c.K(q).length===0)return p
s=A.n([a+" { "+q+"; }"],t.s)
if(p.length!==0)s.push(p)
return B.a.E(s,"\n")},
aL(a,b){var s=A.ih(t.I.a(b))
if(B.c.K(s).length===0)return""
return a+" { "+s+"; }"}}
A.fc.prototype={
$1(a){return B.c.K(A.u(a)).length!==0},
$S:5}
A.hx.prototype={
$1(a){var s
t.d.a(a)
if(a.b!=null){s=a.a
s=s!=="_cssText"&&s!=="scrollbar-display"}else s=!1
return s},
$S:2}
A.hy.prototype={
$1(a){var s
t.d.a(a)
s=a.a
return s+": "+A.i(a.b,B.h3.C(0,s))},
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
if(B.a.dq(p,new A.el(p)))return B.a.gbd(p)
n=p[0]
s=p[2]
if(n===s&&p[1]===p[3])return n+" "+p[1]
r=p[1]
if(r===p[3])return n+" "+r+" "+s
return B.a.E(p," ")}}
A.el.prototype={
$1(a){return A.u(a)===B.a.gbd(this.a)},
$S:5}
A.a0.prototype={
k(a){return this.a}}
A.aq.prototype={
p(){var s=this.c
if(s==="none")return"none"
return A.i(this.a,!1)+" "+s+" "+A.i(this.b,!1)},
k(a){return this.p()}}
A.a5.prototype={
p(){var s,r=this
if(r===B.h5)return"none"
s=A.n([],t.s)
s.push(A.i(0,!1))
s.push(A.i(r.b,!1))
s.push(A.i(r.c,!1))
s.push(A.i(r.d,!1))
s.push(A.i(r.e,!1))
return B.a.E(s," ")}}
A.am.prototype={
k(a){return this.a}}
A.fr.prototype={
$1(a){return t.dl.a(a).a},
$S:28}
A.fo.prototype={
k(a){return this.a}}
A.cZ.prototype={
k(a){return this.a}}
A.ed.prototype={
k(a){return"border-box"}}
A.fd.prototype={
k(a){return"smooth"}}
A.ek.prototype={
k(a){return this.a}}
A.dr.prototype={
k(a){return this.a}}
A.ft.prototype={
k(a){return"none"}}
A.em.prototype={
k(a){return"wrap"}}
A.fu.prototype={
k(a){return this.a}}
A.ay.prototype={
k(a){return this.a}}
A.fs.prototype={
$1(a){return t.bc.a(a).a},
$S:29}
A.hR.prototype={
k(a){return this.a}}
A.b1.prototype={
R(){return"Display."+this.b}}
A.cW.prototype={
R(){return"FlexDirection."+this.b}}
A.e8.prototype={
R(){return"AlignItems."+this.b}}
A.c0.prototype={
R(){return"JustifyContent."+this.b}}
A.cb.prototype={
R(){return"Position."+this.b}}
A.br.prototype={}
A.fi.prototype={}
A.ak.prototype={}
A.B.prototype={}
A.d3.prototype={}
A.eF.prototype={
$1(a){return new A.a6("path",t.fd.a(a).b,B.ae)},
$S:30}
A.bQ.prototype={}
A.d4.prototype={}
A.dd.prototype={}
A.dw.prototype={}
A.dI.prototype={
R(){return"Tone."+this.b}}
A.ei.prototype={
R(){return"ComponentSize."+this.b}}
A.bL.prototype={
R(){return"ButtonVariant."+this.b}}
A.ey.prototype={
dc(){var s=this.c
if(this.b==null||s==null||s.length===0)return null
return A.lV(A.au(A.e(A.e(v.G.window).localStorage).getItem(s)))},
dd(){var s,r
try{s=A.e1(A.e(A.e(v.G.window).matchMedia("(prefers-color-scheme: dark)")).matches)?B.r:B.B
return s}catch(r){return null}},
bs(a){var s,r=A.U(A.e(v.G.document).documentElement)
if(r!=null)r.setAttribute("data-theme",a.c)
s=this.d
if(s!=null)s.setAttribute("data-theme",a.c)}}
A.cJ.prototype={
U(){var s,r,q,p,o,n,m,l=null,k="color.muted",j=[]
for(s=this.y,r=l,q=0;q<20;++q){p=B.di[q]
o=p.a
n=p.c
if(n!==r){j.push(new A.a6("p",A.av(B.b,l,new A.l(B.a6,B.bK,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,10,700,l,l,new A.b(k,l),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l),B.b,B.b),A.aD(n,B.f)))
r=n}m=o===s?new A.l(new A.m(8,12,8,12),l,l,l,l,l,l,l,B.j,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,13,600,l,l,new A.b("color.primary",l),l,l,l,l,l,l,l,l,l,new A.f("rgba(5, 150, 105, 0.08)"),8,l,new A.aq(1,new A.f("rgba(5, 150, 105, 0.2)"),"solid"),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.a5,l,l,l,l,l):new A.l(B.z,l,l,l,l,l,l,l,B.j,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,13,l,l,l,new A.b(k,l),l,l,l,l,l,l,l,l,l,l,8,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
j.push(A.as(p.b,B.f,m,"/fullstack/api/"+o,l))}s=A.a(l,l,l,l,l,new A.b("color.panel",l),l,A.ad(new A.b("color.line",l),"solid",1),l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,2,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,0,l,l,l,l,l,l,l,B.a7,l,12,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,new A.a0("100%"),l,l,l,l)
p=A.a(l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,B.i,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l,l)
return A.t(j,s.Z(p))}}
A.d2.prototype={
U(){var s,r=null,q=A.a(r,r,r,r,r,new A.b("color.panel",r),r,A.ad(new A.b("color.line",r),"solid",1),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,2,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,0,r,r,r,r,r,r,r,B.a7,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,new A.a0("100%"),r,r,r,r),p=A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.i,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
q=q.Z(p)
p=[]
for(s=0;s<10;++s)p.push(this.da(B.d4[s]))
return A.t(p,q)},
da(a1){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e=this,d=null,c="/fullstack/guides/",b="color.primary",a="rgba(5, 150, 105, 0.08)",a0="color.muted"
t.g4.a(a1)
s=a1.a
r=a1.b
q=a1.c
if(q==null){p=s===e.y?A.a(d,d,d,d,d,new A.f(a),d,A.ad(new A.f("rgba(5, 150, 105, 0.2)"),"solid",1),d,d,d,d,d,d,d,d,d,new A.b(b,d),d,d,B.a5,d,B.j,d,d,d,d,d,d,d,d,d,d,13,600,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.m(8,12,8,12),d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d):A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.b(a0,d),d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,13,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.z,d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
return A.as(r,B.f,p,c+s,d)}o=e.Q.i(0,s)===!0
p=J.e3(q)
n=p.aj(q,new A.eD(e))
m=A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.i,d,d,d,d,d,d,d,d,d,d,d,d,2,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
l=n?600:500
k=n?new A.b(b,d):new A.b(a0,d)
l=A.a(d,B.d,d,d,d,new A.f("rgba(0, 0, 0, 0)"),d,B.aq,d,d,d,d,d,d,d,d,d,k,d,d,d,d,B.e,d,d,d,d,d,d,d,d,d,d,13,l,6,d,d,d,d,d,d,B.d0,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.z,d,8,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.a0("100%"),d,d,d,d)
k=A.N(r,A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d))
l=[A.aZ(d,[k,A.ar(B.cr,n?new A.b(b,d):new A.b(a0,d),14)],l,new A.eE(e,o,s),B.b,B.v,B.ay)]
if(o){k=A.a(d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.i,d,d,d,d,d,d,d,d,d,d,d,d,1,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,new A.m(d,d,d,12),d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
j=[]
for(p=p.gt(q),i=e.y;p.m();){h=p.gq()
g=h.a
f=g===i?new A.l(new A.m(6,12,6,12),d,d,d,d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,12,600,d,d,new A.b(b,d),d,d,d,d,d,d,d,d,d,new A.f(a),6,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,B.bw,d,d,d,d,d):new A.l(B.bV,d,d,d,d,d,d,d,B.j,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,12,d,d,d,new A.b(a0,d),d,d,d,d,d,d,d,d,d,d,6,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d,d)
j.push(A.as(h.b,B.f,f,c+g,d))}l.push(A.t(j,k))}return A.t(l,m)}}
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
A.bw.prototype={
gcZ(){var s,r,q=this.y.i(0,"projects")
if(t._.b(q)){s=J.io(q,t.G)
r=s.$ti
r=A.c4(s,r.h("R<c,@>(d.E)").a(new A.fh()),r.h("d.E"),t.P)
s=A.aH(r,A.q(r).h("d.E"))
return s}return B.af},
U(){var s,r,q,p=this,o=null,n="solid",m="isAuthenticated",l="/showcase/submit",k="color.line",j="color.panel",i="color.text",h="color.muted",g="rgba(52, 211, 153, 0.4)",f="rgba(52, 211, 153, 0.12)",e=p.gcZ(),d=p.y,c=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.i,o,o,o,o,o,o,o,o,o,o,o,o,28,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.m(o,B.C,o,B.C),o,o,1152,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.m(48,16,48,16),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,B.an,o,o,o,new A.m(34,16,34,16),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.a0("100%"),o,o,o,o),b=e.length,a=A.a(o,o,o,o,o,new A.b(j,o),o,A.ad(new A.b(k,o),n,1),o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.i,o,o,o,o,o,o,o,o,o,o,o,o,24,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.m(40,40,40,40),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,new A.m(24,24,24,24),o,24,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),a0=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,B.p,o,o,o,o,o,18,o,o,o,o,o,o,B.u,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),a1=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.i,o,o,o,o,o,o,o,o,o,o,o,o,12,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,760,o,o,0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),a2=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,B.p,o,o,o,o,o,10,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
a1=A.t([A.a4([p.af("Built with Flint"),p.af("Community apps")],a2),A.h5("h1","See what developers are shipping with Flint",o,B.b,B.b,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b(i,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,32,800,o,o,o,o,o,o,o,o,o,o,o,o,o,1.1,new A.m(0,0,0,0),o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,43,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),A.bz("A living gallery of dashboards, SaaS products, tools, portals, and backend-first fullstack apps built with pure Dart, Flint Dart, and Flint UI.",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b(h,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,16,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1.7,new A.m(0,0,0,0),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))],a1)
a2=J.S(d.i(0,m),!0)||B.J.gbh()!=null?l:"/showcase/submit?mode=register"
s=A.a(o,B.d,o,o,o,new A.f(f),o,A.ad(new A.f(g),n,1),o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.k,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.m(10,16,10,16),o,10,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
r=A.ar(B.cs,o,16)
q=J.S(d.i(0,m),!0)||B.J.gbh()!=null?"Submit your build":"Create and submit"
a0=A.a4([a1,A.as(o,[r,A.N(q,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b("color.primary",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,13,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))],s,a2,o)],a0)
a2=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,B.p,o,o,o,o,o,12,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
a=[A.t([a0,A.a4([p.aZ(""+b,"Community builds"),p.aZ("3","Images per build"),p.aZ("2","Links per build")],a2)],a)]
if(e.length===0){b=A.a(o,o,o,o,o,new A.b(j,o),o,A.ad(new A.b(k,o),n,1),o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.i,o,o,o,o,o,o,o,o,o,o,o,o,14,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.m(28,28,28,28),o,16,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
a0=A.kA("No builds submitted yet",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b(i,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,22,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.m(0,0,0,0),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))
a1=A.bz("Be the first developer to show what Flint can do in production.",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b(h,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.m(0,0,0,0),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))
a2=A.a(o,B.d,o,o,o,new A.f(f),o,A.ad(new A.f(g),n,1),o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.k,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.m(9,14,9,14),o,10,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.a0("max-content"),o,o,o,o)
a.push(A.t([a0,a1,A.as(o,[A.ar(B.cm,o,15),A.N("Submit a build",o)],a2,l,o)],b))}else a.push(p.cY(e))
return new A.ch(d,A.t(a,c),o)},
cY(a2){var s,r,q,p,o,n,m,l,k,j,i,h,g,f,e,d,c,b,a=this,a0=null,a1="color.muted"
t.fO.a(a2)
s=A.a(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"repeat(2, minmax(0, 1fr))",a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0)
s=A.a(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.i,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,18,a0,"1fr",a0,a0,a0,a0,a0,a0,a0,a0,A.a(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,"repeat(3, minmax(0, 1fr))",a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),a0,a0,a0,a0,a0,a0,s,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0)
r=[]
for(q=a2.length,p=t.P,o=0;o<a2.length;a2.length===q||(0,A.e5)(a2),++o){n=p.a(a2[o])
m=n.i(0,"title")
l=m==null?a0:J.w(m)
if(l==null)l="Untitled build"
m=n.i(0,"href")
k=m==null?a0:J.w(m)
if(k==null)k="/showcase"
m=n.i(0,"excerpt")
j=m==null?a0:J.w(m)
if(j==null)j=""
m=n.i(0,"built_with")
i=m==null?a0:J.w(m)
if(i==null)i=""
m=n.i(0,"author")
h=m==null?a0:J.w(m)
if(h==null)h="Flint developer"
m=n.i(0,"date")
g=m==null?a0:J.w(m)
if(g==null)g=""
f=a.cQ(n.i(0,"images"))
e=a.cS(n.i(0,"links"))
n=a.cP(l,f)
m=[a.af(i.length===0?"Flint app":i)]
d=f.length
if(d>1)m.push(a.af(""+d+" images"))
m=[A.a4(m,new A.l(a0,a0,a0,a0,a0,a0,a0,a0,B.e,8,a0,a0,a0,a0,a0,B.p,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0)),new A.a6("h2",A.av(B.b,a0,new A.l(a0,new A.m(0,0,0,0),a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,20,800,1.3,a0,new A.b("color.text",a0),a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),B.b,B.b),A.aD(l,B.f))]
if(j.length!==0)m.push(new A.a6("p",A.av(B.b,a0,new A.l(a0,new A.m(0,0,0,0),a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,14,a0,1.65,a0,new A.b(a1,a0),a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),B.b,B.b),A.aD(j,B.f)))
d="By "+h
d=g.length===0?d:d+" \xb7 "+g
c=A.av(B.b,a0,new A.l(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,12,a0,a0,a0,new A.b(a1,a0),a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),B.b,B.b)
d=A.aD(d,B.f)
b=e.length
b=b===0?"View build":""+b+" links"
m.push(A.a4([new A.a6("span",c,d),A.a4([new A.a6("span",A.av(B.b,a0,new A.l(a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,12,800,a0,a0,new A.b("color.primary",a0),a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),B.b,B.b),A.aD(b,B.f)),A.ar(B.co,a0,14)],new A.l(a0,a0,a0,a0,a0,a0,a0,a0,B.e,6,B.d,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0))],new A.l(a0,a0,a0,a0,a0,a0,a0,a0,B.e,12,B.d,a0,B.u,a0,a0,B.p,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0)))
r.push(A.as(a0,[n,new A.bQ("div",A.av(B.b,a0,new A.l(new A.m(18,18,18,18),a0,a0,a0,a0,a0,a0,a0,B.i,12,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),B.b,B.b),A.aD(a0,m))],new A.l(a0,a0,a0,a0,0,a0,a0,a0,B.i,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,B.an,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,new A.b("color.panel",a0),18,a0,new A.aq(1,new A.b("color.line",a0),"solid"),a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0,a0),k,a0))}return A.t(r,s)},
cP(a,b){var s,r=null
t.dy.a(b)
if(b.length===0){s=A.a(r,B.d,r,r,r,new A.b("color.panelStrong",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.e,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.o,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)
return A.t([A.ar(B.cq,B.aT,34)],s)}return A.e4("img",B.f,A.aC(["src",B.a.gbd(b),"alt",a,"loading","lazy","style",B.dF],t.N,t.X))},
af(a){var s=null,r=A.a(s,s,s,s,s,new A.f("rgba(5, 150, 105, 0.08)"),s,A.ad(new A.f("rgba(5, 150, 105, 0.24)"),"solid",1),s,s,s,s,s,s,s,s,s,s,s,s,B.bn,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.m(5,10,5,10),s,999,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return A.t([A.N(a,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.primary",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,11,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],r)},
aZ(a,b){var s=null,r=A.a(s,s,s,s,s,new A.b("color.panelStrong",s),s,A.ad(new A.b("color.line",s),"solid",1),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,"1 1 132px",s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,132,s,s,s,s,s,s,s,new A.m(14,14,14,14),s,14,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return A.t([A.bz(a,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,22,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.m(0,0,0,0),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.bz(b,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.m(2,s,0,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],r)},
cQ(a){var s
if(t._.b(a)){s=J.im(a,new A.ff(),t.N)
s=A.aH(s,s.$ti.h("a7.E"))
return s}return B.dn},
cS(a){var s,r
if(t._.b(a)){s=J.io(a,t.G)
r=s.$ti
r=A.c4(s,r.h("R<c,@>(d.E)").a(new A.fg()),r.h("d.E"),t.P)
s=A.aH(r,A.q(r).h("d.E"))
return s}return B.af}}
A.fh.prototype={
$1(a){return t.G.a(a).ak(0,t.N,t.z)},
$S:10}
A.ff.prototype={
$1(a){return J.w(a)},
$S:34}
A.fg.prototype={
$1(a){return t.G.a(a).ak(0,t.N,t.z)},
$S:10}
A.cV.prototype={
gb_(){var s=this.d.i(0,"flashSuccess")
s=s==null?null:J.w(s)
return s==null?"":s},
gaN(){var s=this.d.i(0,"flashError")
s=s==null?null:J.w(s)
return s==null?"":s},
U(){var s,r,q,p=this
if(p.gb_().length===0&&p.gaN().length===0)return A.e4("span",[],A.a3(t.N,t.X))
s=$.jS()
r=[]
if(p.gb_().length!==0){q=$.jR()
r.push(A.t([A.bz(p.gb_(),$.il())],q))}if(p.gaN().length!==0){q=$.jO()
r.push(A.t([A.bz(p.gaN(),$.il())],q))}return A.t(r,s)}}
A.d_.prototype={
U(){var s=null,r="100%",q="color.line",p="color.muted",o=A.a(s,s,s,s,s,new A.b("color.panel",s),s,s,s,s,s,s,s,A.ad(new A.b(q,s),"solid",1),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.bT,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.a0(r),s,s,s,s),n=A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.e,s,s,s,B.O,s,s,s,s,s,s,s,s,36,s,s,s,s,s,s,s,s,s,s,s,s,s,B.bY,s,s,1152,s,s,s,s,s,s,s,s,s,s,B.c1,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.a0(r),s,s,s,s),m=A.a(s,B.d,s,s,s,new A.f("rgba(16, 185, 129, 0.12)"),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.e,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.o,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,8,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s),l=t.L
l=A.a4([A.t([A.a4([A.t([A.jo(26)],m),A.t([A.N("Flint Dart",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,16,900,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.N("Full-Stack Dart Framework & Ecosystem",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,11,700,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],B.bI)],B.bp),A.bz("Build production backends, reactive Web UI, typed Dart/Flutter clients, AI agents, and native MCP servers in one unified Dart stack.",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,13,s,s,s,s,s,s,s,s,s,s,s,s,s,s,1.6,B.n,s,s,380,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],B.bH),this.aT("Flint Packages",A.n([B.eC,B.eP,B.ex,B.eB,B.eS,B.eW,B.fe],l)),this.aT("Updates & Resources",A.n([B.eE,B.eO,B.fw,B.f5,B.fp],l)),this.aT("Community",A.n([B.f3,B.fu,B.eV,B.eK,B.eX],l))],B.bx)
m=A.a(s,B.d,s,s,s,s,s,s,s,s,s,s,s,A.ad(new A.b(q,s),"solid",1),s,s,s,s,s,s,s,s,B.e,s,s,s,s,s,s,B.p,s,s,s,s,s,14,s,s,s,s,s,s,B.u,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.bS,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.a0(r),s,s,s,s)
return A.t([A.t([l,A.t([A.N("Copyright 2026 Flint Dart. Maintained by Eulogia Technologies.",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.a4([A.N("v1.6.8",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,600,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.N("\u2022",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,10,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.N("MIT License",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,600,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.N("\u2022",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,10,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)),A.N("Built with Dart",A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b(p,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,600,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s))],B.bu)],m)],n)],o)},
aT(a,b){var s,r,q,p,o=null
t.gk.a(b)
s=[A.N(a,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b("color.text",o),o,o,o,o,B.j,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.x,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))]
for(r=b.length,q=0;q<b.length;b.length===r||(0,A.e5)(b),++q){p=b[q]
s.push(A.as(p.b,B.f,new A.l(o,o,o,o,o,o,o,o,B.j,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,13,o,o,o,new A.b("color.muted",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),p.a,o))}return A.t(s,B.bj)}}
A.dp.prototype={
gbw(){var s,r,q
if(!J.S(this.d.i(0,"canWriteBlog"),!0)){s=t.cq.a(A.kp(["admin","contributor"],t.N))
r=B.E.bg("auth.user").i(0,"role")
q=r==null?null:J.w(r)
s=q!=null&&s.C(0,q)}else s=!0
return s},
U(){var s,r,q,p,o,n,m,l,k,j,i,h,g,f=this,e=null,d="/",c="flintDartVersion",b="Fullstack",a="/fullstack",a0="/mcp",a1="/client",a2="/hardware",a3="Overview",a4="Features",a5="pub.dev \u2197",a6="Flint Dart \u2197",a7="color.line",a8="color.panel",a9="color.text",b0="color.muted",b1=A.ad(new A.b(a7,e),"solid",1),b2=A.i(18,!1),b3=A.a(e,e,e,e,e,new A.f("rgba(255, 255, 255, 0.9)"),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),b4=t.f
b3=A.a(e,e,e,e,new A.fo("blur("+b2+")"),new A.b(a8,e),e,e,b1,e,e,e,e,e,e,e,e,e,e,e,A.a(e,e,e,e,e,A.ec(A.n([A.ix(90,B.df),B.Y],b4)),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,b3,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.er,e,e,e,e,e,e,e,e,e,e,e,e,0,e,e,e,e,e,e,e,e,50)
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
k=A.Y(new A.f("rgba(56, 189, 248, 0.34)"))
k=A.a(e,B.d,e,e,e,A.ec(A.n([A.ix(135,B.dw),new A.b(a8,e)],b4)),e,k,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,38,e,e,B.o,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new A.b("radius.md",e),e,e,e,e,e,new A.b("shadow.glow",e),e,e,e,e,e,e,e,e,e,e,38,e,e,e,e)
k=A.t([A.jo(30)],k)
b4=A.a(e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.i,e,e,e,e,e,e,e,e,e,e,e,e,2,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)
j=A.a(e,B.d,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.e,e,e,e,e,e,e,e,e,e,e,e,e,6,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)
i=A.N("Flint",A.a(e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,new A.b(a9,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,15,800,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e))
h=A.a(e,e,e,e,e,new A.f("rgba(52, 211, 153, 0.12)"),e,A.Y(new A.f("rgba(52, 211, 153, 0.3)")),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.bR,e,999,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)
j=A.a4([i,A.t([A.N(q,B.bt)],h)],j)
b4=[A.as(e,[k,A.t([j,A.N(o,A.a(e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,r?n:new A.b(b0,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,11,800,e,e,e,e,e,e,e,e,e,e,0.3,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e))],b4)],l,p,e)]
if(r){l=A.a(e,B.d,e,e,e,new A.f("rgba(255, 255, 255, 0.05)"),e,A.Y(new A.b(a7,e)),e,e,e,e,e,e,e,e,e,new A.b(b0,e),e,e,e,e,B.m,e,e,e,e,e,e,e,e,e,e,11,700,4,e,e,e,e,A.a(e,e,e,e,e,new A.f("rgba(255, 255, 255, 0.1)"),e,e,e,e,e,e,e,e,e,e,e,new A.b(a9,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.bU,e,999,e,e,e,e,e,e,A.a(e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.k,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e)
b4.push(A.as(e,[A.ar(B.ct,e,12),A.N("Flint Dart",e)],l,d,e))}if(J.S(b1.i(0,"showGuideMenu"),!0))b4.push(f.cO())
if(J.S(b1.i(0,"showApiMenu"),!0))b4.push(f.cr())
b1=A.a4(b4,b2)
s=f.gY()
if(s==="fullstack")g=A.n([f.u(a,a3),f.u("/fullstack#features",a4),f.u("/fullstack/guides","Guides"),f.u("/fullstack/api","API"),f.u("/fullstack/whats-new","What's New"),f.u("/fullstack/changelog","Changelog"),f.u(a0,"Flint MCP"),f.u(d,"Home \u2197")],t.Y)
else if(s==="mcp")g=A.n([f.u(a0,a3),f.u("/mcp#quickstart","Quick Start"),f.u("/mcp#oauth","OAuth 2.1"),f.u("/mcp#tools","Tools & OpenAPI"),f.u("https://pub.dev/packages/flint_mcp",a5),f.u(d,a6)],t.Y)
else if(s==="client")g=A.n([f.u(a1,a3),f.u("/client#features",a4),f.u("/client#caching","Caching"),f.u("/client#channels","Real-Time"),f.u("https://pub.dev/packages/flint_client",a5),f.u(d,a6)],t.Y)
else if(s==="ai")g=A.n([f.u("/ai",a3),f.u("/ai#agents","Agents"),f.u("/ai#tools","Tool Policies"),f.u("/ai#chat","Streaming"),f.u("https://pub.dev/packages/flint_ai",a5),f.u(d,a6)],t.Y)
else{b2=t.Y
g=s==="hardware"?A.n([f.u(a2,a3),f.u("/hardware#sensors","Sensors"),f.u("/hardware#statemachine","State Machine"),f.u("/hardware#wokwi","Wokwi Simulator"),f.u("https://pub.dev/packages/flint_hardware",a5),f.u(d,a6)],b2):A.n([f.u(a,b),f.u("/guides","Guides"),f.u("/api","API"),f.u(a0,"MCP"),f.u(a1,"Client"),f.u("/ai","AI"),f.u("/examples","Examples"),f.u("/blog","Blog")],b2)}b1=[A.t([b1,A.a4(g,A.a(e,B.d,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.m,e,e,e,e,e,e,e,e,e,e,e,e,6,e,e,e,e,e,e,e,e,e,e,A.a(e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,B.e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e),e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e,e)),f.cT()],B.bd)]
if(f.e)b1.push(f.cU())
if(f.f)b1.push(f.cN())
if(f.r)b1.push(f.cq())
return A.t(b1,b3)},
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
cO(){var s=null,r=A.aC(["aria-label",this.f?"Close guide navigation":"Open guide navigation"],t.N,t.X),q=A.Y(new A.f("rgba(52, 211, 153, 0.34)")),p=this.f,o=p?new A.f("rgba(52, 211, 153, 0.16)"):new A.b("color.panel",s)
q=A.a(s,B.d,s,s,s,o,s,q,s,s,s,s,s,s,s,s,s,new A.b("color.primary",s),s,s,B.bD,s,B.k,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.o,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.m,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,B.n,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s)
return A.aZ(A.ar(p?B.H:B.ac,s,17),B.f,q,new A.f0(this),r,B.v,B.w)},
cr(){var s=null,r=A.aC(["aria-label",this.r?"Close API navigation":"Open API navigation"],t.N,t.X),q=A.Y(new A.f("rgba(56, 189, 248, 0.34)")),p=this.r,o=p?new A.f("rgba(14, 165, 233, 0.18)"):new A.b("color.panel",s)
q=A.a(s,B.d,s,s,s,o,s,q,s,s,s,s,s,s,s,s,s,new A.b("color.accent",s),s,s,B.bA,s,B.k,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,B.o,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.m,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,B.n,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,38,s,s,s,s)
return A.aZ(A.ar(p?B.H:B.ab,s,17),B.f,q,new A.eV(this),r,B.v,B.w)},
u(a,b){var s=null,r=A.a(s,s,s,s,s,new A.f("rgba(255, 255, 255, 0.06)"),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)
return A.as(b,B.f,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,s,s,s,s,s,s,s,s,s,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,new A.a5(0,0,3,new A.f("rgba(56, 189, 248, 0.28)")),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,13,700,s,s,s,s,s,r,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.bX,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,new A.ay("all 160ms ease"),s,s,s,s,s,s,s),a,s)},
cT(){var s,r,q,p=this,o=null,n="radius.md",m="rgba(52, 211, 153, 0.34)",l="rgba(52, 211, 153, 0.1)",k="color.primary",j="auth.user",i=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,o,o,o,o,o,o,10,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),h=[]
if(p.gbw())h.push(A.as("Write",B.f,A.a(o,o,o,o,o,new A.f(l),o,A.Y(new A.f(m)),o,o,o,o,o,o,o,o,o,new A.b(k,o),o,o,o,o,B.m,o,o,o,o,o,o,o,o,o,o,13,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.k,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,B.z,o,new A.b(n,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),"/blog/write",o))
h.push(p.de())
s=p.d
if(J.S(s.i(0,"isAuthenticated"),!0)||B.J.gbh()!=null){r=A.a(o,B.d,o,o,o,new A.f(l),o,A.Y(new A.f(m)),o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.m,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,B.a8,o,new A.b("radius.pill",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
q=A.t(B.f,A.a(o,o,o,o,o,new A.f("#6ee7b7"),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,9999,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o))
s=s.i(0,"currentUserLabel")
s=s==null?o:J.w(s)
if(s==null){s=B.E.bg(j).i(0,"name")
s=s==null?o:J.w(s)}if(s==null){s=B.E.bg(j).i(0,"email")
s=s==null?o:J.w(s)}if(s==null)s="Signed in"
h.push(A.t([q,A.N(s,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b(k,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))],r))}h.push(A.as("GitHub",B.f,A.a(o,o,o,o,o,new A.f("rgba(2, 132, 199, 0.08)"),o,A.Y(new A.f("rgba(2, 132, 199, 0.28)")),o,o,o,o,o,o,o,o,o,new A.b("color.accent",o),o,o,B.bB,o,o,o,o,o,o,o,o,o,o,o,o,13,800,o,o,o,o,o,A.a(o,o,o,o,o,new A.f("rgba(2, 132, 199, 0.14)"),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.z,o,new A.b(n,o),o,o,o,o,o,o,o,o,o,o,o,o,o,new A.ay("all 160ms ease"),o,o,o,o,o,o,o),"https://github.com/flint-dart/flint_dart","_blank"))
h.push(A.aZ("Menu",B.f,A.a(o,o,o,o,o,new A.b("color.panel",o),o,A.Y(new A.f("rgba(51, 65, 85, 0.95)")),o,o,o,o,o,o,o,o,o,new A.b("color.muted",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.m,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,56,o,o,o,o,o,o,o,B.a8,o,new A.b(n,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),new A.f2(p),B.b,B.v,B.w))
return A.a4(h,i)},
bP(a){return new A.bx($.hF().a,new A.f8(a),null,t.ch)},
de(){return this.bP(!1)},
cU(){var s,r,q,p=this,o=null,n="/fullstack",m="Overview",l="Features",k="Examples",j="/",i="Flint Dart Home",h="/mcp",g="Flint MCP",f="/client",e="Client SDK",d="/ai",c="AI Engine",b="/questions",a="Questions",a0="pub.dev Package",a1="Fullstack Framework",a2="radius.md",a3="color.panel",a4="color.muted",a5="color.line",a6=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.S,o,o,0,o,o,o,o,o,o,o,o,o,0,o,o,o,o,o,o,o,o,100),a7=A.e4("button",B.f,A.aC(["type","button","aria-label","Close navigation","onClick",new A.f5(p),"style",B.P],t.N,t.X)),a8=A.Y(new A.f("rgba(71, 85, 105, 0.8)")),a9=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.a5(18,44,-28,new A.f("rgba(15, 23, 42, 0.22)")),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
a9=A.a(o,o,o,o,o,new A.b(a3,o),o,a8,o,o,o,o,o,o,o,o,o,o,o,o,A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.a5(18,54,-24,new A.f("rgba(0, 0, 0, 0.58)")),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,a9,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bP,B.R,new A.b(a2,o),o,12,o,o,o,o,o,o,o,o,o,12,o,o,o,o,new A.a0("min(360px, calc(100% - 24px))"),o,o,o,o)
a8=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,o,o,o,o,o,o,12,o,o,o,o,o,o,B.u,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
s=A.N("Navigation",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b("color.text",o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,14,900,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o))
r=A.a(o,B.d,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.e,o,o,o,o,o,o,o,o,o,o,o,o,8,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
a8=A.a4([s,A.a4([p.bP(!0),A.aZ("Close",B.f,A.a(o,o,o,o,o,new A.b(a3,o),o,A.Y(new A.f("rgba(51, 65, 85, 0.95)")),o,o,o,o,o,o,o,o,o,new A.b(a4,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,12,800,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,58,o,o,o,o,o,o,o,B.bW,o,new A.b(a2,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o),new A.f6(p),B.b,B.v,B.w)],r)],a8)
r=A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,B.i,o,o,o,o,o,o,o,o,o,o,o,o,6,o,o,o,o,o,o,o,o,o,o,o,o,o,B.bQ,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)
s=[]
if(p.gY()==="fullstack")B.a.H(s,[A.N("FLINT FULLSTACK",B.bo),p.l(n,m),p.l("/fullstack#features",l),p.l("/fullstack/guides","Guides"),p.l("/fullstack/api","API Reference"),p.l("/fullstack/whats-new","What's New"),p.l("/fullstack/changelog","Changelog"),p.l("/fullstack/examples",k),A.t(B.f,A.a(o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.A,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),A.N("PACKAGES",A.a(o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,new A.b(a4,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,11,800,o,o,o,o,o,o,o,o,o,o,0.5,o,o,o,B.x,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(j,i),p.l(h,g),p.l(f,e),p.l(d,c),p.l("/blog","Blog"),p.l(b,a)])
else if(p.gY()==="mcp")B.a.H(s,[A.N("FLINT MCP SERVER",B.bv),p.l(h,m),p.l("/mcp#quickstart","Quick Start"),p.l("/mcp#oauth","OAuth 2.1 & PKCE"),p.l("/mcp#tools","Tools & OpenAPI Actions"),p.l("https://pub.dev/packages/flint_mcp",a0),A.t(B.f,A.a(o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.A,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(j,i),p.l(n,a1),p.l(f,e),p.l(d,c)])
else if(p.gY()==="client")B.a.H(s,[A.N("FLINT CLIENT SDK",B.bh),p.l(f,m),p.l("/client#features",l),p.l("/client#caching","Caching"),p.l("/client#channels","Real-Time Channels"),p.l("https://pub.dev/packages/flint_client",a0),A.t(B.f,A.a(o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.A,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(j,i),p.l(n,a1),p.l(h,g),p.l(d,c)])
else if(p.gY()==="ai")B.a.H(s,[A.N("FLINT AI ENGINE",B.bm),p.l(d,m),p.l("/ai#agents","Agents & Workflows"),p.l("/ai#tools","Tool Policies"),p.l("/ai#chat","Streaming Chat"),p.l("https://pub.dev/packages/flint_ai",a0),A.t(B.f,A.a(o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.A,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(j,i),p.l(n,a1),p.l(h,g),p.l(f,e)])
else if(p.gY()==="hardware")B.a.H(s,[A.N("FLINT HARDWARE (R&D)",B.bl),p.l("/hardware",m),p.l("/hardware#sensors","Sensors & IMU"),p.l("/hardware#statemachine","State Machine"),p.l("/hardware#wokwi","Wokwi Simulator"),p.l("https://pub.dev/packages/flint_hardware",a0),A.t(B.f,A.a(o,o,o,o,o,new A.b(a5,o),o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,1,o,o,o,o,o,o,o,o,o,B.A,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o,o)),p.l(j,i),p.l(n,a1),p.l(h,g),p.l(f,e),p.l(d,c)])
else{q=[p.l(j,"Flint Dart"),p.l(n,"Fullstack"),p.l("/guides","Guides"),p.l("/api","API"),p.l(h,"MCP"),p.l(f,"Client"),p.l(d,"AI"),p.l("/examples",k),p.l("/blog","Blog"),p.l(b,a)]
if(p.gbw())q.push(p.l("/blog/write","Write Blog Post"))
B.a.H(s,q)}return A.t([a7,A.t([a8,A.t(s,r)],a9)],a6)},
cN(){var s,r,q=null,p="radius.md",o="color.panel",n=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.m,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,B.S,q,q,0,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,100),m=t.N,l=A.e4("button",B.f,A.aC(["type","button","aria-label","Close guide navigation","onClick",new A.eY(this),"style",B.P],m,t.X)),k=A.Y(new A.f("rgba(71, 85, 105, 0.8)")),j=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a5(18,44,-28,new A.f("rgba(15, 23, 42, 0.22)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
j=A.a(q,q,q,q,q,new A.b(o,q),q,k,q,q,q,q,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a5(18,54,-24,new A.f("rgba(0, 0, 0, 0.58)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,q,q,j,q,q,q,new A.a0("calc(100vh - 104px)"),q,q,q,q,q,q,q,B.am,q,q,q,B.n,B.R,new A.b(p,q),q,16,q,q,q,q,q,q,q,q,q,82,q,q,q,q,q,q,q,q,q)
k=A.a(q,B.d,q,q,q,q,q,q,A.ad(new A.f("rgba(30, 41, 59, 1)"),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,B.u,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.m(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a(q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a4([A.ar(B.ac,B.G,16),A.N("Guides",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,14,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],s)
r=A.a(q,B.d,q,q,q,new A.b(o,q),q,A.Y(new A.f("rgba(51, 65, 85, 0.95)")),q,q,q,q,q,q,q,q,q,new A.b("color.muted",q),q,q,q,q,B.k,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,B.o,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.n,q,new A.b(p,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,q,q)
k=A.a4([s,A.aZ(A.ar(B.H,q,16),B.f,r,new A.eZ(this),B.eg,B.v,B.w)],k)
r=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.m(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=this.d.i(0,"initialSection")
s=s==null?q:J.w(s)
if(s==null)s="introduction"
m=A.a3(m,t.y)
if(B.a.C(B.dr,s))m.j(0,"start",!0)
if(B.a.C(B.dz,s))m.j(0,"routing",!0)
if(B.a.C(B.dv,s))m.j(0,"middleware",!0)
if(B.a.C(B.dg,s))m.j(0,"auth",!0)
if(B.a.C(B.d1,s))m.j(0,"data",!0)
if(B.a.C(B.dh,s))m.j(0,"ui",!0)
if(B.a.C(B.d3,s))m.j(0,"background",!0)
if(B.a.C(B.d9,s))m.j(0,"reference",!0)
return A.t([l,A.t([k,A.t([new A.d2(s,!0,m,q)],r)],j)],n)},
cq(){var s,r,q=null,p="radius.md",o="color.panel",n=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.m,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,B.S,q,q,0,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,100),m=A.e4("button",B.f,A.aC(["type","button","aria-label","Close API navigation","onClick",new A.eS(this),"style",B.P],t.N,t.X)),l=A.Y(new A.f("rgba(71, 85, 105, 0.8)")),k=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a5(18,44,-28,new A.f("rgba(15, 23, 42, 0.22)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
k=A.a(q,q,q,q,q,new A.b(o,q),q,l,q,q,q,q,q,q,q,q,q,q,q,q,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.a5(18,54,-24,new A.f("rgba(0, 0, 0, 0.58)")),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,16,q,q,k,q,q,q,new A.a0("calc(100vh - 104px)"),q,q,q,q,q,q,q,B.am,q,q,q,B.n,B.R,new A.b(p,q),q,16,q,q,q,q,q,q,q,q,q,82,q,q,q,q,q,q,q,q,q)
l=A.a(q,B.d,q,q,q,q,q,q,A.ad(new A.f("rgba(30, 41, 59, 1)"),"solid",1),q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,12,q,q,q,q,q,q,B.u,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.m(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a(q,B.d,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.e,q,q,q,q,q,q,q,q,q,q,q,q,8,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=A.a4([A.ar(B.ab,B.L,16),A.N("API",A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.b("color.text",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,14,900,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],s)
r=A.a(q,B.d,q,q,q,new A.b(o,q),q,A.Y(new A.f("rgba(51, 65, 85, 0.95)")),q,q,q,q,q,q,q,q,q,new A.b("color.muted",q),q,q,q,q,B.k,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,B.o,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.n,q,new A.b(p,q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,34,q,q,q,q)
l=A.a4([s,A.aZ(A.ar(B.H,q,16),B.f,r,new A.eT(this),B.ef,B.v,B.w)],l)
r=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,new A.m(14,14,14,14),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
s=this.d.i(0,"initialSection")
s=s==null?q:J.w(s)
return A.t([m,A.t([l,A.t([new A.cJ(s==null?"flint-class":s,!0,q)],r)],k)],n)},
l(a,b){var s=null
return A.as(b,B.f,A.a(s,s,s,s,s,new A.b("color.panel",s),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.muted",s),s,s,s,s,B.j,s,s,s,s,s,s,s,s,s,s,14,800,s,s,s,s,s,A.a(s,s,s,s,s,new A.f("rgba(255, 255, 255, 0.07)"),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,B.bJ,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),a,s)}}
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
$1(a){var s=null,r=t.W.a(a)===B.r,q=r?"Switch to light mode":"Switch to dark mode",p=A.aC(["aria-label",q,"title",q],t.N,t.X),o=this.a,n=o?B.C:38,m=o?B.a6:B.n,l=A.Y(new A.b("color.line",s)),k=o?8:s
n=A.a(s,B.d,s,s,s,new A.b("color.panel",s),s,l,s,s,s,s,s,s,s,s,s,new A.b("color.text",s),s,s,s,s,B.k,s,s,s,s,s,s,s,s,s,s,s,s,k,s,s,s,38,A.a(s,s,s,s,s,new A.b("color.panelStrong",s),s,s,s,s,s,s,s,s,s,s,s,new A.b("color.primary",s),s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s),s,B.o,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,m,s,new A.b("radius.md",s),s,s,s,s,s,s,s,s,s,s,s,s,s,new A.ay("all 160ms ease"),s,s,n,s,s,s,s)
m=[A.ar(r?B.cn:B.cp,s,17)]
if(o){o=r?"Light mode":"Dark mode"
m.push(A.N(o,A.a(s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,12,800,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s,s)))}return A.aZ(s,m,n,new A.f7(),p,B.v,B.w)},
$S:35}
A.f7.prototype={
$1(a){var s,r,q,p
A.ah(a)
s=$.hF()
r=s.a
q=r.a===B.r?B.B:B.r
r.a=r.$ti.c.a(q)
r.c8()
p=s.c
if(s.b!=null&&p!=null&&p.length!==0)A.e(A.e(v.G.window).localStorage).setItem(p,q.c)
s.bs(q)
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
A.ch.prototype={
aF(a){t.D.a(a)
this.sdJ(a.y)
this.z=a.z},
U(){var s=$.jQ(),r=this.y
return A.t([new A.dp(r,null),new A.cV(r,null),A.t([this.z],B.bf),new A.d_(null)],s)},
sdJ(a){this.y=t.P.a(a)}}
A.hI.prototype={}
A.fF.prototype={}
A.cq.prototype={$ikx:1}
A.fG.prototype={
$1(a){return this.a.$1(A.e(a))},
$S:6}
A.hu.prototype={
$1(a){return new A.bw(t.P.a(a),null)},
$S:36};(function aliases(){var s=J.aR.prototype
s.cm=s.k
s=A.d.prototype
s.bo=s.bi
s=A.V.prototype
s.cl=s.b9
s.ck=s.b1})();(function installTearOffs(){var s=hunkHelpers._static_1,r=hunkHelpers._static_0,q=hunkHelpers._instance_0u,p=hunkHelpers.installStaticTearOff
s(A,"m0","kH",8)
s(A,"m1","kI",8)
s(A,"m2","kJ",8)
r(A,"jn","lS",0)
s(A,"m7","lc",15)
q(A.V.prototype,"gb7","a7",0)
q(A.W.prototype,"gb7","a7",0)
s(A,"ia","mv",38)
q(A.bx.prototype,"gb7","a7",0)
s(A,"jx","lk",39)
p(A,"mt",1,null,["$2$unitlessNumber","$1"],["i",function(a){return A.i(a,!1)}],26,0)})();(function inheritance(){var s=hunkHelpers.mixin,r=hunkHelpers.inherit,q=hunkHelpers.inheritMany
r(A.r,null)
q(A.r,[A.hL,J.d6,A.cf,J.aY,A.d,A.bM,A.H,A.aN,A.K,A.A,A.fe,A.aG,A.c5,A.cl,A.cm,A.af,A.cj,A.aL,A.bO,A.be,A.aS,A.fv,A.f9,A.bR,A.cA,A.eL,A.c3,A.b7,A.c2,A.bW,A.cu,A.dP,A.dB,A.e_,A.ax,A.dU,A.fZ,A.fX,A.dQ,A.aa,A.ap,A.dS,A.bc,A.T,A.dR,A.dA,A.dY,A.fx,A.dX,A.ct,A.cQ,A.cS,A.fU,A.fE,A.dq,A.ci,A.fH,A.eA,A.v,A.a8,A.e0,A.by,A.cU,A.ea,A.en,A.co,A.dN,A.x,A.bS,A.cX,A.cr,A.dy,A.bK,A.f,A.l,A.d0,A.eb,A.d1,A.ab,A.dH,A.b,A.cY,A.ez,A.Z,A.aI,A.fb,A.m,A.a0,A.aq,A.a5,A.am,A.fo,A.cZ,A.ed,A.fd,A.ek,A.dr,A.ft,A.em,A.fu,A.ay,A.hR,A.ak,A.B,A.ey,A.hI,A.cq])
q(J.d6,[J.d8,J.bU,J.bY,J.bX,J.bZ,J.bV,J.b5])
q(J.bY,[J.aR,J.C,A.bu,A.c8])
q(J.aR,[J.ds,J.ba,J.aQ])
r(J.d7,A.cf)
r(J.eG,J.C)
q(J.bV,[J.bT,J.d9])
q(A.d,[A.bB,A.p,A.a_,A.ac,A.bb,A.cs,A.dO,A.dZ,A.bE])
r(A.b_,A.bB)
r(A.cp,A.b_)
q(A.H,[A.b0,A.aF,A.dV])
q(A.aN,[A.cP,A.ef,A.cO,A.dF,A.ho,A.hq,A.fB,A.fA,A.h2,A.fQ,A.fm,A.fz,A.eO,A.et,A.eu,A.ep,A.eq,A.es,A.hw,A.hs,A.ht,A.hB,A.hC,A.ha,A.hb,A.hc,A.hd,A.he,A.hh,A.hi,A.h6,A.h7,A.fk,A.fp,A.fq,A.fc,A.hx,A.hy,A.el,A.fr,A.fs,A.eF,A.eD,A.eE,A.fh,A.ff,A.fg,A.f0,A.eV,A.f2,A.f8,A.f7,A.f5,A.f6,A.eY,A.eZ,A.eS,A.eT,A.fG,A.hu])
q(A.cP,[A.eg,A.ej,A.eH,A.hp,A.h3,A.hf,A.fR,A.eP,A.fV,A.eo,A.hk,A.h1,A.ee])
q(A.K,[A.dc,A.aJ,A.da,A.dK,A.dx,A.dT,A.c_,A.cM,A.aE,A.ck,A.dJ,A.b9,A.cR])
r(A.bA,A.A)
r(A.bN,A.bA)
q(A.p,[A.a7,A.b6,A.eM,A.I])
r(A.b2,A.a_)
q(A.a7,[A.M,A.dW])
q(A.aL,[A.bC,A.bD])
r(A.j,A.bC)
r(A.D,A.bD)
r(A.o,A.bO)
q(A.aS,[A.bP,A.cz])
r(A.bs,A.bP)
r(A.ca,A.aJ)
q(A.dF,[A.dz,A.bq])
q(A.c8,[A.df,A.bv])
q(A.bv,[A.cv,A.cx])
r(A.cw,A.cv)
r(A.c6,A.cw)
r(A.cy,A.cx)
r(A.c7,A.cy)
q(A.c6,[A.dg,A.dh])
q(A.c7,[A.di,A.dj,A.dk,A.dl,A.dm,A.c9,A.dn])
r(A.cB,A.dT)
q(A.cO,[A.fC,A.fD,A.fY,A.fI,A.fM,A.fL,A.fK,A.fJ,A.fP,A.fO,A.fN,A.fn,A.fy,A.h9,A.ex,A.er,A.ew,A.ev,A.hj,A.fl,A.fj,A.eC,A.f_,A.eU,A.f1,A.f4,A.f3,A.eX,A.eW,A.eR,A.eQ])
r(A.cn,A.dS)
r(A.bf,A.cz)
r(A.db,A.c_)
r(A.eI,A.cQ)
q(A.cS,[A.eK,A.eJ])
r(A.fT,A.fU)
q(A.aE,[A.cc,A.d5])
q(A.x,[A.V,A.aO,A.b4,A.a6,A.b3])
q(A.V,[A.W,A.cV,A.dp])
q(A.W,[A.bx,A.cJ,A.d2,A.bw,A.d_,A.ch])
r(A.dM,A.bK)
r(A.de,A.dM)
q(A.fE,[A.aB,A.aj,A.b1,A.cW,A.e8,A.c0,A.cb,A.dI,A.ei,A.bL])
q(A.a6,[A.br,A.fi,A.d3,A.bQ,A.d4,A.dd,A.dw])
r(A.fF,A.dA)
s(A.bA,A.cj)
s(A.cv,A.A)
s(A.cw,A.af)
s(A.cx,A.A)
s(A.cy,A.af)})()
var v={G:typeof self!="undefined"?self:globalThis,typeUniverse:{eC:new Map(),tR:{},eT:{},tPV:{},sEA:[]},mangledGlobalNames:{h:"int",F:"double",bn:"num",c:"String",P:"bool",a8:"Null",y:"List",r:"Object",R:"Map",L:"JSObject"},mangledNames:{},types:["~()","~(r)","P(v<c,r?>)","~(@)","c(v<c,r?>)","P(c)","~(L)","a8(L)","~(~())","a8()","R<c,@>(R<@,@>)","a8(@)","v<c,@>(@,@)","~(r?,r?)","P(x)","@(@)","~(c,r?)","a8(r,aT)","P(c?)","c(c?)","~(h,@)","c(v<aj,l>)","c(v<aB,l>)","aw<~>(bS,h)","aw<~>()","a8(@,aT)","c(r?{unitlessNumber:P})","c(Z)","c(am)","c(ay)","a6(B)","P(+(c,c))","@(c)","@(@,c)","c(@)","br(aj)","bw(R<c,@>)","a8(~())","x(r?)","c(r)","c(v<c,l>)"],interceptorsByTag:null,leafTags:null,arrayRti:Symbol("$ti"),rttc:{"2;":(a,b)=>c=>c instanceof A.j&&a.b(c.a)&&b.b(c.b),"3;":(a,b,c)=>d=>d instanceof A.D&&a.b(d.a)&&b.b(d.b)&&c.b(d.c)}}
A.l0(v.typeUniverse,JSON.parse('{"ds":"aR","ba":"aR","aQ":"aR","mD":"bu","d8":{"P":[],"G":[]},"bU":{"G":[]},"bY":{"L":[]},"aR":{"L":[]},"C":{"y":["1"],"p":["1"],"L":[],"d":["1"]},"d7":{"cf":[]},"eG":{"C":["1"],"y":["1"],"p":["1"],"L":[],"d":["1"]},"aY":{"Q":["1"]},"bV":{"F":[],"bn":[]},"bT":{"F":[],"h":[],"bn":[],"G":[]},"d9":{"F":[],"bn":[],"G":[]},"b5":{"c":[],"fa":[],"G":[]},"bB":{"d":["2"]},"bM":{"Q":["2"]},"b_":{"bB":["1","2"],"d":["2"],"d.E":"2"},"cp":{"b_":["1","2"],"bB":["1","2"],"p":["2"],"d":["2"],"d.E":"2"},"b0":{"H":["3","4"],"R":["3","4"],"H.K":"3","H.V":"4"},"dc":{"K":[]},"bN":{"A":["h"],"cj":["h"],"y":["h"],"p":["h"],"d":["h"],"A.E":"h"},"p":{"d":["1"]},"a7":{"p":["1"],"d":["1"]},"aG":{"Q":["1"]},"a_":{"d":["2"],"d.E":"2"},"b2":{"a_":["1","2"],"p":["2"],"d":["2"],"d.E":"2"},"c5":{"Q":["2"]},"M":{"a7":["2"],"p":["2"],"d":["2"],"d.E":"2","a7.E":"2"},"ac":{"d":["1"],"d.E":"1"},"cl":{"Q":["1"]},"bb":{"d":["1"],"d.E":"1"},"cm":{"Q":["1"]},"bA":{"A":["1"],"cj":["1"],"y":["1"],"p":["1"],"d":["1"]},"j":{"bC":[],"aL":[]},"D":{"bD":[],"aL":[]},"bO":{"R":["1","2"]},"o":{"bO":["1","2"],"R":["1","2"]},"cs":{"d":["1"],"d.E":"1"},"be":{"Q":["1"]},"bP":{"aS":["1"],"cg":["1"],"p":["1"],"d":["1"]},"bs":{"bP":["1"],"aS":["1"],"cg":["1"],"p":["1"],"d":["1"]},"ca":{"aJ":[],"K":[]},"da":{"K":[]},"dK":{"K":[]},"cA":{"aT":[]},"aN":{"aP":[]},"cO":{"aP":[]},"cP":{"aP":[]},"dF":{"aP":[]},"dz":{"aP":[]},"bq":{"aP":[]},"dx":{"K":[]},"aF":{"H":["1","2"],"iC":["1","2"],"R":["1","2"],"H.K":"1","H.V":"2"},"b6":{"p":["1"],"d":["1"],"d.E":"1"},"c3":{"Q":["1"]},"eM":{"p":["1"],"d":["1"],"d.E":"1"},"b7":{"Q":["1"]},"I":{"p":["v<1,2>"],"d":["v<1,2>"],"d.E":"v<1,2>"},"c2":{"Q":["v<1,2>"]},"bC":{"aL":[]},"bD":{"aL":[]},"bW":{"ku":[],"fa":[]},"cu":{"ce":[],"bt":[]},"dO":{"d":["ce"],"d.E":"ce"},"dP":{"Q":["ce"]},"dB":{"bt":[]},"dZ":{"d":["bt"],"d.E":"bt"},"e_":{"Q":["bt"]},"bu":{"L":[],"G":[]},"c8":{"L":[]},"df":{"L":[],"G":[]},"bv":{"al":["1"],"L":[]},"c6":{"A":["F"],"y":["F"],"al":["F"],"p":["F"],"L":[],"d":["F"],"af":["F"]},"c7":{"A":["h"],"y":["h"],"al":["h"],"p":["h"],"L":[],"d":["h"],"af":["h"]},"dg":{"A":["F"],"y":["F"],"al":["F"],"p":["F"],"L":[],"d":["F"],"af":["F"],"G":[],"A.E":"F"},"dh":{"A":["F"],"y":["F"],"al":["F"],"p":["F"],"L":[],"d":["F"],"af":["F"],"G":[],"A.E":"F"},"di":{"A":["h"],"y":["h"],"al":["h"],"p":["h"],"L":[],"d":["h"],"af":["h"],"G":[],"A.E":"h"},"dj":{"A":["h"],"y":["h"],"al":["h"],"p":["h"],"L":[],"d":["h"],"af":["h"],"G":[],"A.E":"h"},"dk":{"A":["h"],"y":["h"],"al":["h"],"p":["h"],"L":[],"d":["h"],"af":["h"],"G":[],"A.E":"h"},"dl":{"A":["h"],"y":["h"],"al":["h"],"p":["h"],"L":[],"d":["h"],"af":["h"],"G":[],"A.E":"h"},"dm":{"A":["h"],"y":["h"],"al":["h"],"p":["h"],"L":[],"d":["h"],"af":["h"],"G":[],"A.E":"h"},"c9":{"A":["h"],"y":["h"],"al":["h"],"p":["h"],"L":[],"d":["h"],"af":["h"],"G":[],"A.E":"h"},"dn":{"A":["h"],"y":["h"],"al":["h"],"p":["h"],"L":[],"d":["h"],"af":["h"],"G":[],"A.E":"h"},"dT":{"K":[]},"cB":{"aJ":[],"K":[]},"aa":{"Q":["1"]},"bE":{"d":["1"],"d.E":"1"},"ap":{"K":[]},"cn":{"dS":["1"]},"T":{"aw":["1"]},"bf":{"aS":["1"],"iD":["1"],"cg":["1"],"p":["1"],"d":["1"]},"ct":{"Q":["1"]},"A":{"y":["1"],"p":["1"],"d":["1"]},"H":{"R":["1","2"]},"aS":{"cg":["1"],"p":["1"],"d":["1"]},"cz":{"aS":["1"],"cg":["1"],"p":["1"],"d":["1"]},"dV":{"H":["c","@"],"R":["c","@"],"H.K":"c","H.V":"@"},"dW":{"a7":["c"],"p":["c"],"d":["c"],"d.E":"c","a7.E":"c"},"c_":{"K":[]},"db":{"K":[]},"F":{"bn":[]},"h":{"bn":[]},"y":{"p":["1"],"d":["1"]},"ce":{"bt":[]},"c":{"fa":[]},"cM":{"K":[]},"aJ":{"K":[]},"aE":{"K":[]},"cc":{"K":[]},"d5":{"K":[]},"ck":{"K":[]},"dJ":{"K":[]},"b9":{"K":[]},"cR":{"K":[]},"dq":{"K":[]},"ci":{"K":[]},"e0":{"aT":[]},"by":{"ky":[]},"V":{"x":[]},"W":{"V":[],"x":[]},"a6":{"x":[]},"aO":{"x":[]},"b4":{"x":[]},"b3":{"x":[]},"bx":{"W":["@"],"V":[],"x":[],"W.0":"@"},"de":{"bK":[]},"dM":{"bK":[]},"br":{"x":[]},"fi":{"x":[]},"d3":{"x":[]},"bQ":{"x":[]},"d4":{"x":[]},"dd":{"x":[]},"dw":{"x":[]},"cJ":{"W":["@"],"V":[],"x":[],"W.0":"@"},"d2":{"W":["@"],"V":[],"x":[],"W.0":"@"},"bw":{"W":["@"],"V":[],"x":[],"W.0":"@"},"cV":{"V":[],"x":[]},"d_":{"W":["@"],"V":[],"x":[],"W.0":"@"},"dp":{"V":[],"x":[]},"ch":{"W":["@"],"V":[],"x":[],"W.0":"@"},"fF":{"dA":["1"]},"cq":{"kx":["1"]},"kg":{"y":["h"],"p":["h"],"d":["h"]},"kF":{"y":["h"],"p":["h"],"d":["h"]},"kE":{"y":["h"],"p":["h"],"d":["h"]},"ke":{"y":["h"],"p":["h"],"d":["h"]},"kC":{"y":["h"],"p":["h"],"d":["h"]},"kf":{"y":["h"],"p":["h"],"d":["h"]},"kD":{"y":["h"],"p":["h"],"d":["h"]},"kc":{"y":["F"],"p":["F"],"d":["F"]},"kd":{"y":["F"],"p":["F"],"d":["F"]}}'))
A.l_(v.typeUniverse,JSON.parse('{"bA":1,"bv":1,"cz":1,"cQ":2,"cS":2}'))
var u={c:"Error handler must accept one Object or one Object and a StackTrace as arguments, and return a value of the returned future's type"}
var t=(function rtii(){var s=A.ag
return{n:s("ap"),E:s("aB"),e8:s("bN"),p:s("o<c,c>"),J:s("o<c,r?>"),R:s("bs<c>"),x:s("l"),V:s("p<@>"),C:s("K"),dH:s("V"),ex:s("V(R<c,@>)"),w:s("x"),W:s("aj"),Z:s("aP"),fd:s("B"),e:s("d<@>"),Y:s("C<x>"),l:s("C<B>"),eO:s("C<L>"),q:s("C<Z>"),f:s("C<r>"),L:s("C<+(c,c)>"),s:s("C<c>"),O:s("C<aI>"),b:s("C<@>"),dC:s("C<h>"),d4:s("C<c?>"),T:s("bU"),m:s("L"),g:s("aQ"),aU:s("al<@>"),fo:s("Z"),U:s("y<x>"),fO:s("y<R<c,@>>"),gk:s("y<+(c,c)>"),dy:s("y<c>"),_:s("y<@>"),ah:s("v<aB,l>"),ce:s("v<aj,l>"),dv:s("v<c,l>"),t:s("v<c,@>"),d:s("v<c,r?>"),A:s("R<c,co>"),P:s("R<c,@>"),G:s("R<@,@>"),I:s("R<c,r?>"),a:s("a8"),K:s("r"),gT:s("mE"),bQ:s("+()"),fz:s("+(c,c)"),g4:s("+(c,c,y<+(c,c)>?)"),cz:s("ce"),cq:s("cg<c>"),D:s("ch"),j:s("aT"),ch:s("bx<aj>"),eh:s("W<@>"),N:s("c"),dl:s("am"),bc:s("ay"),dm:s("G"),eK:s("aJ"),ak:s("ba"),B:s("ac<c>"),cp:s("cn<cr>"),k:s("co"),bJ:s("T<cr>"),c:s("T<@>"),fJ:s("T<h>"),fl:s("T<V(R<c,@>)?>"),y:s("P"),al:s("P(r)"),h:s("P(c)"),i:s("F"),z:s("@"),he:s("@()"),v:s("@(r)"),Q:s("@(r,aT)"),S:s("h"),eH:s("aw<a8>?"),an:s("L?"),bM:s("y<@>?"),X:s("r?"),dk:s("c?"),F:s("bc<@,@>?"),r:s("dX?"),u:s("P?"),cD:s("F?"),h6:s("h?"),cg:s("bn?"),g5:s("~()?"),bX:s("~(L)?"),o:s("bn"),H:s("~"),M:s("~()"),cA:s("~(c,@)"),as:s("~(h,@)")}})();(function constants(){var s=hunkHelpers.makeConstList
B.cW=J.d6.prototype
B.a=J.C.prototype
B.t=J.bT.prototype
B.ad=J.bV.prototype
B.c=J.b5.prototype
B.cX=J.aQ.prototype
B.cY=J.bY.prototype
B.ao=J.ds.prototype
B.U=J.ba.prototype
B.d=new A.e8(2,"center")
B.l=new A.f("transparent")
B.ap=new A.aq(1,B.l,"solid")
B.aJ=new A.f("rgba(0, 0, 0, 0)")
B.aq=new A.aq(0,B.aJ,"solid")
B.au=new A.aB(1024,2,"lg")
B.av=new A.aB(1280,3,"xl")
B.aw=new A.aB(640,0,"sm")
B.ax=new A.aB(768,1,"md")
B.ho=new A.bL(0,"solid")
B.w=new A.bL(2,"outline")
B.ay=new A.bL(3,"ghost")
B.E=new A.de()
B.J=new A.ea()
B.az=new A.ed()
B.p=new A.em()
B.V=function getTagFallback(o) {
  var s = Object.prototype.toString.call(o);
  return s.substring(8, s.length - 1);
}
B.aA=function() {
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
B.aF=function(getTagFallback) {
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
B.aB=function(hooks) {
  if (typeof dartExperimentalFixupGetTag != "function") return hooks;
  hooks.getTag = dartExperimentalFixupGetTag(hooks.getTag);
}
B.aE=function(hooks) {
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
B.aD=function(hooks) {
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
B.aC=function(hooks) {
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
B.aG=new A.dq()
B.aH=new A.fd()
B.K=new A.fe()
B.X=new A.ft()
B.q=new A.fx()
B.F=new A.e0()
B.y=new A.f("#34d399")
B.Y=new A.f("rgba(5, 7, 13, 0.94)")
B.Z=new A.f("#f97316")
B.G=new A.f("#a7f3d0")
B.L=new A.f("#bae6fd")
B.a2=new A.f("#a78bfa")
B.aT=new A.f("#67e8f9")
B.M=new A.f("#38bdf8")
B.a3=new A.f("#10b981")
B.bb=new A.ei(2,"md")
B.bc=new A.ek("pointer")
B.bL=new A.m(14,20,14,20)
B.I=new A.a0("100%")
B.e=new A.b1("flex",3,"flex")
B.u=new A.c0("space-between",5,"between")
B.bM=new A.m(14,36,14,36)
B.bz=new A.l(B.bM,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bN=new A.m(14,56,14,56)
B.bi=new A.l(B.bN,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bO=new A.m(14,80,14,80)
B.bg=new A.l(B.bO,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bd=new A.l(B.bL,null,B.I,null,null,B.I,null,null,B.e,16,B.d,null,B.u,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.bz,B.bi,B.bg,null)
B.be=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.O=new A.cW("column",2,"column")
B.bf=new A.l(null,null,B.I,null,null,null,null,null,B.e,null,B.d,null,null,null,B.O,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.x=new A.m(null,null,4,null)
B.bh=new A.l(null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.M,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.i=new A.b1("grid",5,"grid")
B.bj=new A.l(null,null,null,null,150,null,null,null,B.i,10,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bk=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"scale(1)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bl=new A.l(null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.Z,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bm=new A.l(null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.a2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.N=new A.f("rgba(52, 211, 153, 0.08)")
B.b8=new A.f("rgba(52, 211, 153, 0.24)")
B.at=new A.aq(1,B.b8,"solid")
B.bn=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.N,null,null,B.at,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bo=new A.l(null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bp=new A.l(null,null,null,null,null,null,null,null,B.e,12,B.d,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bZ=new A.m(null,12,null,12)
B.bq=new A.l(B.bZ,null,null,null,null,null,34,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,13,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.br=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(16px)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bs=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bt=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,10,800,null,null,B.y,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bu=new A.l(null,null,null,null,null,null,null,null,B.e,12,B.d,null,null,null,null,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bv=new A.l(null,B.x,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,11,800,null,0.5,B.a3,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bw=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.G,null,null,null,null,null,null,null,null,null,B.N,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bx=new A.l(null,null,null,null,null,null,null,null,B.e,36,null,null,B.u,null,null,B.p,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.c2=new A.m(null,8,null,8)
B.by=new A.l(B.c2,null,null,null,null,null,28,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,12,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.a4=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(0)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,1,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.a_=new A.f("rgba(15, 23, 42, 0.72)")
B.bA=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.L,null,null,null,null,null,null,null,null,null,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aQ=new A.f("rgba(52, 211, 153, 0.1)")
B.aR=new A.f("rgba(52, 211, 153, 0.2)")
B.as=new A.aq(1,B.aR,"solid")
B.a5=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.G,null,null,null,null,null,null,null,null,null,B.aQ,null,null,B.as,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.aV=new A.f("rgba(14, 165, 233, 0.1)")
B.b_=new A.f("rgba(56, 189, 248, 0.32)")
B.ar=new A.aq(1,B.b_,"solid")
B.bB=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.L,null,null,null,null,null,null,null,null,null,B.aV,null,null,B.ar,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bC=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"scale(0.95)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bD=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,B.G,null,null,null,null,null,null,null,null,null,B.a_,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.c0=new A.m(null,18,null,18)
B.bE=new A.l(B.c0,null,null,null,null,null,46,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,15,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.c_=new A.m(null,14,null,14)
B.bF=new A.l(B.c_,null,null,null,null,null,40,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bG=new A.l(null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,"translateY(-16px)",null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bH=new A.l(null,null,null,null,260,380,null,null,B.i,14,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.bI=new A.l(null,null,null,null,null,null,null,null,B.i,2,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null)
B.j=new A.b1("block",0,"block")
B.k=new A.b1("inline-flex",4,"inlineFlex")
B.m=new A.b1("none",6,"none")
B.n=new A.m(0,0,0,0)
B.a6=new A.m(0,12,0,12)
B.bJ=new A.m(11,12,11,12)
B.bK=new A.m(12,null,4,null)
B.a7=new A.m(16,16,16,16)
B.bP=new A.m(18,18,18,18)
B.bQ=new A.m(18,null,null,null)
B.bR=new A.m(1,5,1,5)
B.bS=new A.m(20,null,20,null)
B.bT=new A.m(48,null,0,null)
B.bU=new A.m(4,8,4,8)
B.bV=new A.m(6,12,6,12)
B.bW=new A.m(6,8,6,8)
B.a8=new A.m(7,10,7,10)
B.bX=new A.m(8,10,8,10)
B.z=new A.m(8,12,8,12)
B.A=new A.m(8,null,8,null)
B.C=new A.a0("auto")
B.bY=new A.m(null,B.C,null,B.C)
B.c1=new A.m(null,20,null,20)
B.c3=new A.cW("row",0,"row")
B.r=new A.aj("dark",1,"dark")
B.B=new A.aj("light",0,"light")
B.aj={bg:0,text:1,muted:2,panel:3,panelStrong:4,line:5,primary:6,accent:7,warning:8}
B.b4=new A.f("#f8fafc")
B.a0=new A.f("#0f172a")
B.aU=new A.f("#475569")
B.a1=new A.f("#ffffff")
B.aY=new A.f("#f1f5f9")
B.aZ=new A.f("rgba(148, 163, 184, 0.42)")
B.aM=new A.f("#059669")
B.b6=new A.f("#0284c7")
B.aI=new A.f("#b45309")
B.ee=new A.o(B.aj,[B.b4,B.a0,B.aU,B.a1,B.aY,B.aZ,B.aM,B.b6,B.aI],t.J)
B.el={pageX:0,sectionY:1}
B.hb=new A.a0("min(1152px, calc(100% - 32px))")
B.ah=new A.o(B.el,[B.hb,64],t.J)
B.ek={md:0,pill:1}
B.ag=new A.o(B.ek,[8,9999],t.J)
B.al={sm:0,glow:1}
B.aL=new A.f("rgba(15, 23, 42, 0.18)")
B.h9=new A.a5(14,34,-24,B.aL)
B.aX=new A.f("rgba(2, 132, 199, 0.2)")
B.h7=new A.a5(18,54,-30,B.aX)
B.dJ=new A.o(B.al,[B.h9,B.h7],t.J)
B.en={sans:0,mono:1}
B.c7=new A.cZ('Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif')
B.c8=new A.cZ('ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace')
B.dH=new A.o(B.en,[B.c7,B.c8],t.J)
B.Q={}
B.b=new A.o(B.Q,[],t.J)
B.hq=new A.dH(B.b)
B.c6=new A.cY(B.ee,B.ah,B.ag,B.dJ)
B.aS=new A.f("#05070d")
B.b5=new A.f("#a8b3c5")
B.b7=new A.f("#111827")
B.aK=new A.f("rgba(51, 65, 85, 0.82)")
B.aO=new A.f("#f59e0b")
B.ed=new A.o(B.aj,[B.aS,B.a1,B.b5,B.a0,B.b7,B.aK,B.y,B.M,B.aO],t.J)
B.aN=new A.f("rgba(2, 6, 23, 0.42)")
B.h6=new A.a5(14,34,-24,B.aN)
B.b0=new A.f("rgba(56, 189, 248, 0.42)")
B.h8=new A.a5(18,54,-30,B.b0)
B.dI=new A.o(B.al,[B.h6,B.h8],t.J)
B.c5=new A.cY(B.ed,B.ah,B.ag,B.dI)
B.c4=new A.ez(B.c6,B.c5,B.r)
B.a9=new A.d1("88% 8%")
B.aa=new A.d1("18% 0%")
B.h={d:0}
B.e3=new A.o(B.h,["M11.9922 4.00012V20.0001M19.9922 12.0001H3.99222"],t.J)
B.cN=new A.B(B.e3)
B.d8=s([B.cN],t.l)
B.cm=new A.ak("plus",B.d8)
B.dZ=new A.o(B.h,["M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z"],t.J)
B.cI=new A.B(B.dZ)
B.e5=new A.o(B.h,["M12 2V3.5M12 20.5V22M19.0708 19.0713L18.0101 18.0106M5.98926 5.98926L4.9286 4.9286M22 12H20.5M3.5 12H2M19.0713 4.92871L18.0106 5.98937M5.98975 18.0107L4.92909 19.0714"],t.J)
B.cP=new A.B(B.e5)
B.dx=s([B.cI,B.cP],t.l)
B.cn=new A.ak("sun03",B.dx)
B.e7=new A.o(B.h,["M18.5 12L4.99997 12"],t.J)
B.cR=new A.B(B.e7)
B.e2=new A.o(B.h,["M13 18C13 18 19 13.5811 19 12C19 10.4188 13 6 13 6"],t.J)
B.cM=new A.B(B.e2)
B.ds=s([B.cR,B.cM],t.l)
B.co=new A.ak("arrowRight02",B.ds)
B.dS=new A.o(B.h,["M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z"],t.J)
B.cB=new A.B(B.dS)
B.dU=new A.o(B.h,["M12 22C15.3137 22 18 17.5228 18 12C18 6.47715 15.3137 2 12 2"],t.J)
B.cD=new A.B(B.dU)
B.e4=new A.o(B.h,["M10 14.5C10 15.3284 9.32843 16 8.5 16C7.67157 16 7 15.3284 7 14.5C7 13.6716 7.67157 13 8.5 13C9.32843 13 10 13.6716 10 14.5Z"],t.J)
B.cO=new A.B(B.e4)
B.e9=new A.o(B.h,["M11.125 7H11M11.25 7C11.25 7.13807 11.1381 7.25 11 7.25C10.8619 7.25 10.75 7.13807 10.75 7C10.75 6.86193 10.8619 6.75 11 6.75C11.1381 6.75 11.25 6.86193 11.25 7Z"],t.J)
B.cT=new A.B(B.e9)
B.dA=s([B.cB,B.cD,B.cO,B.cT],t.l)
B.cp=new A.ak("moon",B.dA)
B.dP=new A.o(B.h,["M8.64298 3.14559L6.93816 3.93362C4.31272 5.14719 3 5.75397 3 6.75C3 7.74603 4.31272 8.35281 6.93817 9.56638L8.64298 10.3544C10.2952 11.1181 11.1214 11.5 12 11.5C12.8786 11.5 13.7048 11.1181 15.357 10.3544L17.0618 9.56638C19.6873 8.35281 21 7.74603 21 6.75C21 5.75397 19.6873 5.14719 17.0618 3.93362L15.357 3.14559C13.7048 2.38186 12.8786 2 12 2C11.1214 2 10.2952 2.38186 8.64298 3.14559Z"],t.J)
B.cy=new A.B(B.dP)
B.dX=new A.o(B.h,["M20.788 11.0972C20.9293 11.2959 21 11.5031 21 11.7309C21 12.7127 19.6873 13.3109 17.0618 14.5072L15.357 15.284C13.7048 16.0368 12.8786 16.4133 12 16.4133C11.1214 16.4133 10.2952 16.0368 8.64298 15.284L6.93817 14.5072C4.31272 13.3109 3 12.7127 3 11.7309C3 11.5031 3.07067 11.2959 3.212 11.0972"],t.J)
B.cG=new A.B(B.dX)
B.e0=new A.o(B.h,["M20.3767 16.2661C20.7922 16.5971 21 16.927 21 17.3176C21 18.2995 19.6873 18.8976 17.0618 20.0939L15.357 20.8707C13.7048 21.6236 12.8786 22 12 22C11.1214 22 10.2952 21.6236 8.64298 20.8707L6.93817 20.0939C4.31272 18.8976 3 18.2995 3 17.3176C3 16.927 3.20778 16.5971 3.62334 16.2661"],t.J)
B.cK=new A.B(B.e0)
B.dd=s([B.cy,B.cG,B.cK],t.l)
B.cq=new A.ak("layers01",B.dd)
B.e_=new A.o(B.h,["M8 17H16"],t.J)
B.cJ=new A.B(B.e_)
B.ea=new A.o(B.h,["M8 13H12"],t.J)
B.cU=new A.B(B.ea)
B.e1=new A.o(B.h,["M13 2.5V3C13 5.82843 13 7.24264 13.8787 8.12132C14.7574 9 16.1716 9 19 9H19.5M20 10.6569V14C20 17.7712 20 19.6569 18.8284 20.8284C17.6569 22 15.7712 22 12 22C8.22876 22 6.34315 22 5.17157 20.8284C4 19.6569 4 17.7712 4 14V9.45584C4 6.21082 4 4.58831 4.88607 3.48933C5.06508 3.26731 5.26731 3.06508 5.48933 2.88607C6.58831 2 8.21082 2 11.4558 2C12.1614 2 12.5141 2 12.8372 2.11401C12.9044 2.13772 12.9702 2.165 13.0345 2.19575C13.3436 2.34355 13.593 2.593 14.0919 3.09188L18.8284 7.82843C19.4065 8.40649 19.6955 8.69552 19.8478 9.06306C20 9.4306 20 9.83935 20 10.6569Z"],t.J)
B.cL=new A.B(B.e1)
B.dq=s([B.cJ,B.cU,B.cL],t.l)
B.ab=new A.ak("file02",B.dq)
B.eb=new A.o(B.h,["M15.5 7H8.5M12.499 11H8.49902"],t.J)
B.cV=new A.B(B.eb)
B.dT=new A.o(B.h,["M20 22H6C4.89543 22 4 21.1046 4 20M4 20C4 18.8954 4.89543 18 6 18H20V6C20 4.11438 20 3.17157 19.4142 2.58579C18.8284 2 17.8856 2 16 2H10C7.17157 2 5.75736 2 4.87868 2.87868C4 3.75736 4 5.17157 4 8V20Z"],t.J)
B.cC=new A.B(B.dT)
B.dY=new A.o(B.h,["M19.5 18C19.5 18 18.5 18.7628 18.5 20C18.5 21.2372 19.5 22 19.5 22"],t.J)
B.cH=new A.B(B.dY)
B.da=s([B.cV,B.cC,B.cH],t.l)
B.ac=new A.ak("book02",B.da)
B.dR=new A.o(B.h,["M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9"],t.J)
B.cA=new A.B(B.dR)
B.d7=s([B.cA],t.l)
B.cr=new A.ak("chevronDown",B.d7)
B.dN=new A.o(B.h,["M18 6L12 12M12 12L6 18M12 12L18 18M12 12L6 6"],t.J)
B.cw=new A.B(B.dN)
B.d6=s([B.cw],t.l)
B.H=new A.ak("x",B.d6)
B.dW=new A.o(B.h,["M8 10.1667L12.1232 6.04344C13.2481 4.91858 13.8105 4.35614 14.4312 3.90314C15.7047 2.9737 17.1818 2.36187 18.7395 2.11858C19.4988 2 20.2942 2 21.885 2C21.9681 2 22 2.03812 22 2.11504C22 3.70584 22 4.50125 21.8814 5.26046C21.6381 6.81818 21.0263 8.29527 20.0969 9.56878C19.6439 10.1895 19.0814 10.7519 17.9566 11.8768L13.8333 16"],t.J)
B.cF=new A.B(B.dW)
B.dV=new A.o(B.h,["M10.341 8.09838C8.63808 8.09838 6.49778 7.73765 4.9043 8.39769C3.73671 8.88132 2.87754 10.0012 2 10.8787L5.30597 12.2955C6.18208 12.671 5.64651 13.7766 5.50147 14.5018C5.33985 15.3099 5.34886 15.3397 5.93158 15.9224L8.07758 18.0684C8.6603 18.6511 8.69008 18.6602 9.49816 18.4985C10.2234 18.3535 11.329 17.8179 11.7044 18.694L13.1213 22C13.9988 21.1225 15.1187 20.2633 15.6023 19.0957C16.2624 17.5022 15.9016 15.3619 15.9016 13.659"],t.J)
B.cE=new A.B(B.dV)
B.e8=new A.o(B.h,["M12 20L11 21"],t.J)
B.cS=new A.B(B.e8)
B.dM=new A.o(B.h,["M4 12L3 13"],t.J)
B.cv=new A.B(B.dM)
B.eq={d:0,"stroke-linecap":1}
B.dL=new A.o(B.eq,["M15 4.07996C16.2 4.25996 17.46 4.73996 18.1614 5.45996C19.0576 6.25211 19.68 7.31996 19.92 8.99996","square"],t.J)
B.cu=new A.B(B.dL)
B.e6=new A.o(B.h,["M17.94 6.06006L16.5 7.50006"],t.J)
B.cQ=new A.B(B.e6)
B.d2=s([B.cF,B.cE,B.cS,B.cv,B.cu,B.cQ],t.l)
B.cs=new A.ak("rocket",B.d2)
B.dO=new A.o(B.h,["M5.5 12.002H19"],t.J)
B.cx=new A.B(B.dO)
B.dQ=new A.o(B.h,["M10.9999 18.002C10.9999 18.002 4.99998 13.583 4.99997 12.0019C4.99996 10.4208 11 6.00195 11 6.00195"],t.J)
B.cz=new A.B(B.dQ)
B.dE=s([B.cx,B.cz],t.l)
B.ct=new A.ak("arrowLeft02",B.dE)
B.cZ=new A.eJ(null)
B.d_=new A.eK(null)
B.d0=new A.c0("flex-start",0,"start")
B.o=new A.c0("center",2,"center")
B.d1=s(["models","models-and-database","database","database-api","orm","orm-query","orm-relations","table-sync","seeders","cache","storage"],t.s)
B.d3=s(["websockets","jobs-and-workers","isolate","isolate-tasks","logging"],t.s)
B.fB=new A.D("flint-story","Flint Story",null)
B.eL=new A.j("flint-vs-jaspr","Flint vs Jaspr")
B.dy=s([B.eL],t.L)
B.fR=new A.D("comparisons","Comparisons",B.dy)
B.f7=new A.j("introduction","Introduction")
B.eJ=new A.j("getting-started","Getting Started")
B.f6=new A.j("installation","Install")
B.fg=new A.j("create-run","Create & Run")
B.eZ=new A.j("cli","CLI")
B.es=new A.j("project-structure","Project Structure")
B.f2=new A.j("building-a-feature","Building A Feature")
B.eD=new A.j("common-patterns","Common Patterns")
B.fq=new A.j("testing","Testing")
B.dB=s([B.f7,B.eJ,B.f6,B.fg,B.eZ,B.es,B.f2,B.eD,B.fq],t.L)
B.h2=new A.D("start","Start",B.dB)
B.fj=new A.j("routing","Overview")
B.fz=new A.j("route-params","Route Params")
B.f8=new A.j("query-params","Query Params")
B.fs=new A.j("request-response","Request & Response")
B.eR=new A.j("request-body","Request Body")
B.fa=new A.j("file-uploads","File Uploads")
B.fk=new A.j("route-groups","Route Groups")
B.dp=s([B.fj,B.fz,B.f8,B.fs,B.eR,B.fa,B.fk],t.L)
B.fI=new A.D("routing","Routing",B.dp)
B.fc=new A.j("middleware","Overview")
B.eu=new A.j("validation","Input Validation")
B.dC=s([B.fc,B.eu],t.L)
B.fP=new A.D("middleware","Middleware",B.dC)
B.eU=new A.j("authentication","Overview")
B.eQ=new A.j("sessions","Sessions & Cookies")
B.ew=new A.j("sessions-and-cookies","Session Details")
B.fm=new A.j("security","Security")
B.fh=new A.j("security-and-utilities","Security Utilities")
B.fx=new A.j("errors","Errors & Exceptions")
B.eH=new A.j("helpers","Helpers & Utils")
B.dj=s([B.eU,B.eQ,B.ew,B.fm,B.fh,B.fx,B.eH],t.L)
B.fH=new A.D("authentication","Auth & Security",B.dj)
B.fd=new A.j("models","Overview")
B.eF=new A.j("models-and-database","Models And Database")
B.f0=new A.j("database","Database")
B.fl=new A.j("database-api","Database API")
B.ff=new A.j("orm","ORM")
B.eA=new A.j("orm-query","Query")
B.et=new A.j("orm-relations","Relations")
B.f_=new A.j("table-sync","Table Sync")
B.fn=new A.j("seeders","Seeders")
B.eY=new A.j("cache","Caching")
B.fo=new A.j("storage","Storage")
B.dt=s([B.fd,B.eF,B.f0,B.fl,B.ff,B.eA,B.et,B.f_,B.fn,B.eY,B.fo],t.L)
B.fF=new A.D("data","Data",B.dt)
B.ey=new A.j("build-and-rendering","Build & Rendering")
B.eM=new A.j("frontend-ui","Frontend UI")
B.fi=new A.j("ui-widgets","UI Widgets & State")
B.ft=new A.j("views","Views")
B.ez=new A.j("templates","Template Engine")
B.eN=new A.j("theme-mode","Light & Dark Mode")
B.d5=s([B.ey,B.eM,B.fi,B.ft,B.ez,B.eN],t.L)
B.fE=new A.D("ui","Web UI",B.d5)
B.fv=new A.j("websockets","WebSockets")
B.fr=new A.j("jobs-and-workers","Jobs & Workers")
B.ev=new A.j("isolate","Isolate Tasks")
B.eI=new A.j("isolate-tasks","Isolate Details")
B.f9=new A.j("logging","Logging")
B.dk=s([B.fv,B.fr,B.ev,B.eI,B.f9],t.L)
B.h_=new A.D("background","Realtime & Workers",B.dk)
B.eT=new A.j("architecture","Architecture")
B.fb=new A.j("mail","Mail")
B.fy=new A.j("ai","AI Runtime")
B.eG=new A.j("swagger-docs","Swagger Docs")
B.f4=new A.j("swagger-and-api-docs","Swagger Details")
B.f1=new A.j("deployment","Deployment")
B.de=s([B.eT,B.fb,B.fy,B.eG,B.f4,B.f1],t.L)
B.fV=new A.D("reference","Reference",B.de)
B.d4=s([B.fB,B.fR,B.h2,B.fI,B.fP,B.fH,B.fF,B.fE,B.h_,B.fV],A.ag("C<+(c,c,y<+(c,c)>?)>"))
B.d9=s(["mail","ai","swagger-docs","swagger-and-api-docs","deployment"],t.s)
B.aP=new A.f("rgba(16, 185, 129, 0.12)")
B.c9=new A.ab(B.aP,null)
B.cc=new A.ab(B.l,30)
B.db=s([B.c9,B.cc],t.f)
B.aW=new A.f("rgba(14, 165, 233, 0.14)")
B.ci=new A.ab(B.aW,null)
B.ce=new A.ab(B.l,34)
B.dc=s([B.ci,B.ce],t.f)
B.b1=new A.f("rgba(56, 189, 248, 0.08)")
B.cf=new A.ab(B.b1,null)
B.cj=new A.ab(B.N,null)
B.ca=new A.ab(B.Y,null)
B.df=s([B.cf,B.cj,B.ca],t.f)
B.dg=s(["authentication","sessions","sessions-and-cookies","security","security-and-utilities","errors","helpers"],t.s)
B.dh=s(["build-and-rendering","frontend-ui","ui-widgets","views","templates","theme-mode"],t.s)
B.fJ=new A.D("flint-class","Flint Class","Core Framework")
B.fK=new A.D("request","Request","Core Framework")
B.fX=new A.D("response","Response","Core Framework")
B.fA=new A.D("router","Router","Core Framework")
B.fQ=new A.D("middleware","Middleware","Core Framework")
B.fU=new A.D("model","Model","Database")
B.fC=new A.D("query-builder","Query Builder","Database")
B.fT=new A.D("migration","Migration","Database")
B.fY=new A.D("schema","Schema","Database")
B.fN=new A.D("auth","Auth Manager","Authentication")
B.fM=new A.D("guards","Auth Guards","Authentication")
B.fG=new A.D("providers","Auth Providers","Authentication")
B.fW=new A.D("components","Components","Flint UI")
B.fD=new A.D("layout","Layout","Flint UI")
B.fO=new A.D("forms","Forms","Flint UI")
B.fL=new A.D("cache","Cache","Utilities")
B.fZ=new A.D("session","Session","Utilities")
B.h0=new A.D("storage","Storage","Utilities")
B.fS=new A.D("mail","Mail","Utilities")
B.h1=new A.D("validation","Validation","Utilities")
B.di=s([B.fJ,B.fK,B.fX,B.fA,B.fQ,B.fU,B.fC,B.fT,B.fY,B.fN,B.fM,B.fG,B.fW,B.fD,B.fO,B.fL,B.fZ,B.h0,B.fS,B.h1],A.ag("C<+(c,c,c)>"))
B.dm=s([],A.ag("C<~(cX)>"))
B.ae=s([],t.Y)
B.af=s([],A.ag("C<R<c,@>>"))
B.dn=s([],t.s)
B.hp=s([],t.O)
B.dl=s([],A.ag("C<mG>"))
B.f=s([],A.ag("C<r?>"))
B.dr=s(["introduction","getting-started","installation","create-run","cli","project-structure","building-a-feature","common-patterns","testing"],t.s)
B.b2=new A.f("rgba(56, 189, 248, 0.16)")
B.cg=new A.ab(B.b2,null)
B.cd=new A.ab(B.l,32)
B.du=s([B.cg,B.cd],t.f)
B.dv=s(["middleware","validation"],t.s)
B.b3=new A.f("rgba(56, 189, 248, 0.24)")
B.ch=new A.ab(B.b3,null)
B.b9=new A.f("rgba(52, 211, 153, 0.18)")
B.ck=new A.ab(B.b9,null)
B.dw=s([B.ch,B.ck],t.f)
B.dz=s(["routing","route-params","query-params","request-response","request-body","file-uploads","route-groups"],t.s)
B.ba=new A.f("rgba(52, 211, 153, 0.12)")
B.cl=new A.ab(B.ba,null)
B.cb=new A.ab(B.l,28)
B.dD=s([B.cl,B.cb],t.f)
B.eo={width:0,height:1,"object-fit":2,display:3,background:4}
B.dF=new A.o(B.eo,["100%","100%","cover","block","#020617"],t.p)
B.em={display:0,"max-width":1}
B.dG=new A.o(B.em,["block","100%"],t.J)
B.ei={display:0,"flex-direction":1}
B.dK=new A.o(B.ei,["flex","row"],t.J)
B.ec=new A.o(B.Q,[],A.ag("o<c,l>"))
B.ai=new A.o(B.Q,[],A.ag("o<c,@>"))
B.eh={position:0,inset:1,display:2,width:3,height:4,padding:5,margin:6,border:7,"border-radius":8,background:9,appearance:10,cursor:11}
B.P=new A.o(B.eh,["absolute","0","block","100%","100%","0","0","0","0","rgba(2, 6, 23, 0.78)","none","pointer"],t.p)
B.ak={"aria-label":0}
B.ef=new A.o(B.ak,["Close API navigation"],t.J)
B.eg=new A.o(B.ak,["Close guide navigation"],t.J)
B.am=new A.dr("auto")
B.an=new A.dr("hidden")
B.R=new A.cb("absolute",2,"absolute")
B.S=new A.cb("fixed",3,"fixed")
B.er=new A.cb("sticky",4,"sticky")
B.ex=new A.j("/client","Flint Client SDK")
B.eB=new A.j("/ai","Flint AI Engine")
B.eC=new A.j("/fullstack","Flint Dart (Fullstack)")
B.eE=new A.j("/fullstack/whats-new","What's New")
B.eK=new A.j("https://github.com/flint-dart/flint_dart/discussions","Discussions")
B.eO=new A.j("/fullstack/changelog","Fullstack Changelog")
B.eP=new A.j("/mcp","Flint MCP Server")
B.eS=new A.j("/examples","Examples")
B.eV=new A.j("https://github.com/flint-dart/flint_dart/issues","Issues")
B.eW=new A.j("/fullstack/guides","Guides")
B.eX=new A.j("https://github.com/flint-dart/flint_dart/pulls","Pull requests")
B.f3=new A.j("/showcase","Built with Flint")
B.f5=new A.j("/blog","Blog")
B.fe=new A.j("/fullstack/api","API Reference")
B.fp=new A.j("/dart","Dart Lessons")
B.fu=new A.j("/showcase/submit","Submit a build")
B.fw=new A.j("/questions","Questions")
B.ep={flex:0,"flex-grow":1,"flex-shrink":2,"font-weight":3,"line-height":4,opacity:5,"z-index":6}
B.h3=new A.bs(B.ep,7,t.R)
B.ej={svg:0,path:1,line:2,polyline:3,polygon:4,circle:5,rect:6,ellipse:7,title:8,g:9}
B.h4=new A.bs(B.ej,10,t.R)
B.h5=new A.a5(1,0,0,B.l)
B.ha=new A.a0("100vh")
B.v=new A.dI(0,"neutral")
B.hr=new A.dI(1,"primary")
B.T=new A.fu("ease")
B.hc=A.az("mz")
B.hd=A.az("mA")
B.he=A.az("kc")
B.hf=A.az("kd")
B.hg=A.az("ke")
B.hh=A.az("kf")
B.hi=A.az("kg")
B.hj=A.az("r")
B.hk=A.az("kC")
B.hl=A.az("kD")
B.hm=A.az("kE")
B.hn=A.az("kF")})();(function staticFields(){$.fS=null
$.ao=A.n([],t.f)
$.iI=null
$.ir=null
$.iq=null
$.jr=null
$.jm=null
$.jv=null
$.hm=null
$.hr=null
$.ic=null
$.fW=A.n([],A.ag("C<y<r>?>"))
$.bF=null
$.cG=null
$.cH=null
$.i4=!1
$.O=B.q
$.ji=A.eN(t.N)
$.jh=A.eN(t.N)})();(function lazyInitializers(){var s=hunkHelpers.lazyFinal
s($,"mC","jD",()=>A.hn("_$dart_dartClosure"))
s($,"mB","ij",()=>A.hn("_$dart_dartClosure_dartJSInterop"))
s($,"mW","jP",()=>A.n([new J.d7()],A.ag("C<cf>")))
s($,"mH","jE",()=>A.aK(A.fw({
toString:function(){return"$receiver$"}})))
s($,"mI","jF",()=>A.aK(A.fw({$method$:null,
toString:function(){return"$receiver$"}})))
s($,"mJ","jG",()=>A.aK(A.fw(null)))
s($,"mK","jH",()=>A.aK(function(){var $argumentsExpr$="$arguments$"
try{null.$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"mN","jK",()=>A.aK(A.fw(void 0)))
s($,"mO","jL",()=>A.aK(function(){var $argumentsExpr$="$arguments$"
try{(void 0).$method$($argumentsExpr$)}catch(r){return r.message}}()))
s($,"mM","jJ",()=>A.aK(A.iQ(null)))
s($,"mL","jI",()=>A.aK(function(){try{null.$method$}catch(r){return r.message}}()))
s($,"mQ","jN",()=>A.aK(A.iQ(void 0)))
s($,"mP","jM",()=>A.aK(function(){try{(void 0).$method$}catch(r){return r.message}}()))
s($,"mR","ik",()=>A.kG())
s($,"mV","hE",()=>A.jt(B.hj))
s($,"mT","hD",()=>new A.cU(new WeakMap(),A.ag("cU<R<c,aP>>")))
s($,"n_","jT",()=>{var r=null
return A.a(r,B.d,r,r,r,r,r,A.Y(B.l),r,r,r,r,r,r,r,r,r,r,B.bc,r,r,r,B.k,r,r,r,r,r,r,r,r,r,r,r,600,8,r,r,r,r,r,r,B.o,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,"none",r,r,r,r,r,r,8,r,r,r,r,r,r,r,r,B.X,r,r,r,r,A.kz(A.n([A.hT("color",120,B.T),A.hT("background",120,B.T),A.hT("border-color",120,B.T)],A.ag("C<ay>"))),r,r,r,r,r,r,r)})
s($,"n1","hF",()=>new A.ey(new A.dy(B.B,A.eN(A.ag("~(aj)")),A.ag("dy<aj>"))))
s($,"n0","jU",()=>{var r,q=null,p=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.az,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),o=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.aH,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q),n=A.dG("bg",q),m=t.f,l=A.a(q,q,q,q,q,A.ec(A.n([A.eB(B.aa,B.dc),A.eB(B.a9,B.db),A.hG("#f8fafc")],m)),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
m=A.a(q,q,q,q,q,A.ec(A.n([A.eB(B.aa,B.du),A.eB(B.a9,B.dD),A.hG("#05070d")],m)),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
l=A.a(q,q,q,q,q,n,q,q,q,q,q,q,q,q,q,q,q,A.dG("text",q),q,q,m,q,q,q,q,q,q,q,q,q,q,q,A.kB("font.sans",q),q,q,q,q,q,q,q,q,q,q,q,q,q,q,l,q,B.n,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)
m=A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hG("inherit"),q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,B.X,q,q,q,q,q,q,q,q,q,q,q,q)
n=t.q
r=A.ag("C<am>")
return A.iL(p,l,o,A.n([A.dC("flint-docs-rise",A.n([A.hN(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dE(22),q,q,q,q,q,q,q,q)),A.hO(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,1,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dE(0),q,q,q,q,q,q,q,q))],n)),A.dC("flint-docs-float",A.n([A.c1(0,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hS(A.n([A.dE(0),A.dD(0)],r)),q,q,q,q,q,q,q,q)),A.c1(50,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hS(A.n([A.dE(-16),A.dD("3deg")],r)),q,q,q,q,q,q,q,q)),A.c1(100,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.hS(A.n([A.dE(0),A.dD(0)],r)),q,q,q,q,q,q,q,q))],n)),A.dC("flint-docs-orbit",A.n([A.hN(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dD(0),q,q,q,q,q,q,q,q)),A.hO(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.dD("360deg"),q,q,q,q,q,q,q,q))],n)),A.dC("flint-docs-scan",A.n([A.hN(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.iP(A.iN(-120)),q,q,q,q,q,q,q,q)),A.hO(A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,A.iP(A.iN(120)),q,q,q,q,q,q,q,q))],n)),A.dC("flint-docs-pulse",A.n([A.c1(0,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.42,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.c1(50,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.86,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q)),A.c1(100,A.a(q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,0.42,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q,q))],n))],t.O),m,"flint-docs-root",q,B.c4)})
s($,"mZ","jS",()=>{var r=null,q=A.hH(16,0)
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.i,r,r,r,r,r,r,r,r,r,r,r,r,8,r,r,r,r,r,r,r,r,r,r,r,r,r,A.k9(0,r,16),r,r,1152,r,r,r,r,r,r,r,r,r,r,q,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mY","jR",()=>{var r=null,q=A.hH(16,12),p=A.ad(A.eh(52,211,153,0.4),"solid",1)
return A.a(r,r,r,r,r,A.eh(52,211,153,0.1),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mU","jO",()=>{var r=null,q=A.hH(16,12),p=A.ad(A.eh(248,113,113,0.4),"solid",1)
return A.a(r,r,r,r,r,A.eh(248,113,113,0.1),r,p,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,q,r,12,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mS","il",()=>{var r=null
return A.a(r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.dG("text",r),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,14,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,A.k8(0),r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r)})
s($,"mX","jQ",()=>{var r=null
return A.a(r,r,r,r,r,A.dG("bg",r),r,r,r,r,r,r,r,r,r,r,r,A.dG("text",r),r,r,r,r,B.e,r,r,r,B.O,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.ha,0,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,r,B.I,r,r,r,r)})})();(function nativeSupport(){!function(){var s=function(a){var m={}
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
hunkHelpers.setOrUpdateInterceptorsByTag({ArrayBuffer:A.bu,SharedArrayBuffer:A.bu,ArrayBufferView:A.c8,DataView:A.df,Float32Array:A.dg,Float64Array:A.dh,Int16Array:A.di,Int32Array:A.dj,Int8Array:A.dk,Uint16Array:A.dl,Uint32Array:A.dm,Uint8ClampedArray:A.c9,CanvasPixelArray:A.c9,Uint8Array:A.dn})
hunkHelpers.setOrUpdateLeafTags({ArrayBuffer:true,SharedArrayBuffer:true,ArrayBufferView:false,DataView:true,Float32Array:true,Float64Array:true,Int16Array:true,Int32Array:true,Int8Array:true,Uint16Array:true,Uint32Array:true,Uint8ClampedArray:true,CanvasPixelArray:true,Uint8Array:false})
A.bv.$nativeSuperclassTag="ArrayBufferView"
A.cv.$nativeSuperclassTag="ArrayBufferView"
A.cw.$nativeSuperclassTag="ArrayBufferView"
A.c6.$nativeSuperclassTag="ArrayBufferView"
A.cx.$nativeSuperclassTag="ArrayBufferView"
A.cy.$nativeSuperclassTag="ArrayBufferView"
A.c7.$nativeSuperclassTag="ArrayBufferView"})()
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
//# sourceMappingURL=showcase.2b736e89146d.dart.js.map
