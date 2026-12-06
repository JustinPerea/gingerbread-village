(()=>{var Ai=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var Wf=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function Rt(i,e){let t=Math.hypot(i,e),n=At.terrainRadius,s=Math.min(t/n,1),r=Math.max(0,1-s*s),o=.28*r,a=.29*Math.max(0,(-e+.9)/n)*r,c=(.052*Math.sin(i*.62+.4)*Math.cos(e*.58-.3)+.028*Math.cos((i-e)*.46))*r,l=(i-ht.x)/ht.rx,u=(e-ht.z)/ht.rz,d=l*l+u*u,f=0;d<1.85&&(f=-.37*Math.exp(-d*2.35));let h=o+a+c+f;return Math.max(-.12,Math.min(.55,h))}function tr(i,e,t=.12){let n=(i-ht.x)/(ht.rx+t),s=(e-ht.z)/(ht.rz+t);return n*n+s*s<1}function Xf(){return lu.map(i=>({...i,accent:i.defaultAccent,lightsOn:!0,smokeBoostTimer:0,icingBoostTimer:0}))}function Yf(){return ou+=1,`placed-${Date.now().toString(36)}-${ou}`}function vs(i){let e=pn(i.type);return{id:i.id||Yf(),type:i.type,x:Number(i.x)||0,z:Number(i.z)||0,rotY:Number(i.rotY)||0,scale:Number(i.scale)||1,accent:i.accent||"factory",lightsOn:i.lightsOn!==void 0?!!i.lightsOn:!0,ovenTemp:i.ovenTemp||(e&&e.category==="houses"?345:310),icingHealth:i.icingHealth||95,fromPreset:!!i.fromPreset,smokeBoostTimer:0,icingBoostTimer:0}}function pn(i){return Yr.find(e=>e.id===i)||null}function Ms(i){return D.buildings.find(e=>e.id===i)||null}function Es(i){return D.placedItems.find(e=>e.id===i)||null}function Fn(){let i=0;for(let t of D.buildings)t.lightsOn&&(i+=1);let e=0;for(let t of D.placedItems){let n=pn(t.type);n&&n.hasLights&&t.lightsOn&&(i+=1),t.type==="factory-droid"&&(e+=1)}D.stats.lightsCount=i,D.stats.activeDroids=3+e}function qr(){let i=0;for(let e of hi)D.milestones[e.id]&&(i+=1);return i}function Yi(){let i=[],e=c=>{if(!D.milestones[c]){D.milestones[c]=!0;let l=hi.find(u=>u.id===c);i.push(l||{id:c,title:c})}};D.stats.totalShakes>=1&&e("shakeGlobe");let t=0,n=0,s=0,r=0;for(let c of D.placedItems){if(c.fromPreset)continue;(c.type==="peppermint-lamp"||c.type==="sugar-firepit")&&(t+=1);let l=pn(c.type);l&&l.category==="candy"&&(n+=1),l&&l.category==="houses"&&(s+=1),(c.type==="factory-droid"||c.type==="droid-snowman")&&(r+=1)}t>=2&&e("lightLane"),n>=3&&e("sugarForest"),s>=2&&e("expandVillage"),r>=1&&e("deployDroid"),D.blueprint&&D.selectedId&&e("blueprintInspect");for(let c of i)Ve.emit("milestone:earned",{milestone:c});let o=qr()===hi.length,a=!1;return o&&!D.crownUnlocked&&(D.crownUnlocked=!0,a=!0,Ve.emit("crown:unlocked",{})),(i.length>0||a)&&ln(),{newlyEarned:i,crownJustUnlocked:a}}function ln(){try{if(typeof window>"u"||!window.localStorage)return!1;let i={v:1,lighting:D.lighting,snowfall:D.snowfall,glassVisible:D.glassVisible,activePreset:D.activePreset,buildings:D.buildings.map(e=>({id:e.id,accent:e.accent,lightsOn:e.lightsOn,ovenTemp:e.ovenTemp,icingHealth:e.icingHealth})),placedItems:D.placedItems.slice(0,140).map(e=>({id:e.id,type:e.type,x:Math.round(e.x*1e3)/1e3,z:Math.round(e.z*1e3)/1e3,rotY:Math.round(e.rotY*1e3)/1e3,scale:e.scale,accent:e.accent,lightsOn:e.lightsOn,ovenTemp:e.ovenTemp,icingHealth:e.icingHealth,fromPreset:!!e.fromPreset})),milestones:{...D.milestones},crownUnlocked:!!D.crownUnlocked,totalShakes:Number(D.stats.totalShakes)||0};return window.localStorage.setItem(au,JSON.stringify(i)),!0}catch{return!1}}function hu(){try{if(typeof window>"u"||!window.localStorage)return Fn(),!1;let i=window.localStorage.getItem(au);if(!i)return Fn(),!1;let e=JSON.parse(i);if(!e||typeof e!="object")return Fn(),!1;if((e.lighting==="midnight"||e.lighting==="twilight"||e.lighting==="aurora")&&(D.lighting=e.lighting),(e.snowfall==="flurry"||e.snowfall==="heavy"||e.snowfall==="calm")&&(D.snowfall=e.snowfall),typeof e.glassVisible=="boolean"&&(D.glassVisible=e.glassVisible),typeof e.activePreset=="string"&&ia[e.activePreset]&&(D.activePreset=e.activePreset),Array.isArray(e.buildings))for(let t of e.buildings){let n=D.buildings.find(s=>s.id===t.id);n&&(typeof t.accent=="string"&&(n.accent=t.accent),typeof t.lightsOn=="boolean"&&(n.lightsOn=t.lightsOn),typeof t.ovenTemp=="number"&&(n.ovenTemp=t.ovenTemp),typeof t.icingHealth=="number"&&(n.icingHealth=t.icingHealth))}if(Array.isArray(e.placedItems)){let t=new Set(Yr.map(n=>n.id));D.placedItems=e.placedItems.filter(n=>n&&t.has(n.type)&&Number.isFinite(n.x)&&Number.isFinite(n.z)).slice(0,140).map(n=>vs(n))}if(e.milestones&&typeof e.milestones=="object")for(let t of hi)typeof e.milestones[t.id]=="boolean"&&(D.milestones[t.id]=e.milestones[t.id]);return typeof e.crownUnlocked=="boolean"&&(D.crownUnlocked=e.crownUnlocked),typeof e.totalShakes=="number"&&e.totalShakes>=0&&(D.stats.totalShakes=Math.floor(e.totalShakes)),Fn(),!0}catch{return Fn(),!1}}var au,At,ht,Xi,cu,lu,Yr,hi,ia,ou,D,er,Ve,Zr=Ai(()=>{au="gv_factory_snowglobe_v1",At={domeRadius:9.2,domeCenterY:1.4,terrainRadius:8.55,buildableRadius:7.75,pedestalTopY:0,pedestalHeight:2.35},ht={x:-1.1,z:1.5,rx:1.65,rz:1.15,surfaceY:.085},Xi=[.85,1,1.25],cu=[{key:"factory",label:"FACTORY",hex:"#ef6f2e"},{key:"peppermint",label:"PEPPERMINT",hex:"#d94848"},{key:"mint",label:"MINT",hex:"#a0ca92"},{key:"chalk",label:"CHALK",hex:"#fafafa"}];lu=[{id:"hq",code:"BLDG-01",name:"Droid HQ \xB7 Main Bakery",role:"CORE BAKERY",x:0,z:-2.7,rotY:0,defaultAccent:"factory",footprintRadius:1.65,ovenTemp:385,icingHealth:98,assignedDroid:"D-01",description:"Central guildhall bakery crowned with twin spires, glowing hearth hall, and dispatch roof pad."},{id:"foundry",code:"BLDG-02",name:"Frosting Foundry",role:"ICING SYNTH",x:-4.2,z:-1.3,rotY:.45,defaultAccent:"factory",footprintRadius:1.45,ovenTemp:365,icingHealth:96,assignedDroid:"D-02",description:"Pressurized royal-icing refinery driven by a spinning peppermint flywheel and heated cream vat."},{id:"observatory",code:"BLDG-03",name:"Gumdrop Observatory",role:"WEATHER ARRAY",x:4.2,z:-1.3,rotY:-.48,defaultAccent:"mint",footprintRadius:1.35,ovenTemp:320,icingHealth:95,assignedDroid:"D-03",description:"Candy-glass cupola tower scanning northern aurora curtains, snow density, and dome pressure."},{id:"cottage",code:"BLDG-04",name:"Cocoa Cottage",role:"HEARTH NODE",x:-3.5,z:2.6,rotY:.95,defaultAccent:"peppermint",footprintRadius:1.3,ovenTemp:350,icingHealth:93,assignedDroid:"D-02",description:"Cozy spiced-cocoa hearth cabin tucked beside the frozen sugar-glass skating pond."},{id:"gatehouse",code:"BLDG-05",name:"Peppermint Gatehouse",role:"SOUTH ARCH",x:.2,z:4.7,rotY:0,defaultAccent:"peppermint",footprintRadius:1.35,ovenTemp:330,icingHealth:94,assignedDroid:"D-01",description:"Candy-cane column checkpoint framing the cobblestone lane at the southern snowbank approach."},{id:"mill",code:"BLDG-06",name:"Sugar-Pine Mill",role:"WIND TURBINE",x:3.9,z:2.4,rotY:-.85,defaultAccent:"chalk",footprintRadius:1.35,ovenTemp:340,icingHealth:92,assignedDroid:"D-03",description:"Wafer-lattice gingerbread windmill milling powdered snow-sugar from passing globe gusts."}],Yr=[{id:"ginger-cottage",code:"H-01",category:"houses",name:"Ginger Cottage",shortName:"COTTAGE",footprintRadius:.9,inspectable:!0,hasLights:!0,hasChimney:!0,description:"Cozy pitched gingerbread house with glowing hearth windows, piped icing eaves, and brick chimney."},{id:"cookie-tower",code:"H-02",category:"houses",name:"Cookie Tower",shortName:"TOWER",footprintRadius:.78,inspectable:!0,hasLights:!0,hasChimney:!1,description:"Tall frosted biscuit turret topped with a gumdrop finial and warm vertical window slits."},{id:"candy-chalet",code:"H-03",category:"houses",name:"Candy Chalet",shortName:"CHALET",footprintRadius:.95,inspectable:!0,hasLights:!0,hasChimney:!0,description:"Steep alpine A-frame gingerbread chalet supported by striped candy-cane porch columns."},{id:"bakehouse-stall",code:"H-04",category:"houses",name:"Cocoa Stall",shortName:"STALL",footprintRadius:.75,inspectable:!0,hasLights:!0,hasChimney:!1,description:"Festive striped candy awning market stall with warm counter glow and steaming cocoa mug."},{id:"frosted-pine",code:"C-01",category:"candy",name:"Frosted Pine",shortName:"PINE",footprintRadius:.62,inspectable:!1,hasLights:!0,hasChimney:!1,description:"Tiered snow-dusted evergreen strung with twinkling orange, mint, and chalk bulbs."},{id:"candy-cane",code:"C-02",category:"candy",name:"Candy Cane",shortName:"CANE",footprintRadius:.42,inspectable:!1,hasLights:!1,hasChimney:!1,description:"Tall glossy red-and-white spiral peppermint cane planted upright in fresh snow."},{id:"peppermint-swirl",code:"C-03",category:"candy",name:"Peppermint Swirl",shortName:"SWIRL",footprintRadius:.48,inspectable:!1,hasLights:!1,hasChimney:!1,description:"Oversized swirled peppermint lollipop standing proudly on a frosted sugar stick."},{id:"gumdrop-cluster",code:"C-04",category:"candy",name:"Gumdrop Cluster",shortName:"GUMDROPS",footprintRadius:.55,inspectable:!1,hasLights:!1,hasChimney:!1,description:"Trio of jewel-faceted translucent sugar gumdrops dusted in powdered snow crystals."},{id:"peppermint-lamp",code:"L-01",category:"life",name:"Peppermint Lamp",shortName:"LAMP",footprintRadius:.42,inspectable:!0,hasLights:!0,hasChimney:!1,description:"Striped candy streetlamp casting a warm Signal Orange lantern pool onto the snow."},{id:"droid-snowman",code:"L-02",category:"life",name:"Droid Snowman",shortName:"SNOWMAN",footprintRadius:.55,inspectable:!1,hasLights:!0,hasChimney:!1,description:"Three-tier village snowman fitted with a matte-black Factory visor and glowing orange eyes."},{id:"factory-droid",code:"L-03",category:"life",name:"Factory Droid",shortName:"DROID",footprintRadius:.52,inspectable:!1,hasLights:!0,hasChimney:!1,description:"Deploys a new autonomous 3D Factory Droid patrolling the cobblestone lane."},{id:"sugar-firepit",code:"L-04",category:"life",name:"Marshmallow Brazier",shortName:"BRAZIER",footprintRadius:.72,inspectable:!0,hasLights:!0,hasChimney:!0,description:"Frosted gingerbread bench beside a warm crackling sugar-ember firepit."}],hi=[{id:"shakeGlobe",code:"MS-01",title:"Shake the Snow Globe",description:"Press [SPACE] or click Shake Globe to trigger a 3D snowfall vortex."},{id:"lightLane",code:"MS-02",title:"Light the Village Lane",description:"Place 2 Peppermint Lamps or Marshmallow Braziers in the globe."},{id:"sugarForest",code:"MS-03",title:"Plant a Sugar Grove",description:"Place 3 Frosted Pines or Candy decorations on the snow."},{id:"expandVillage",code:"MS-04",title:"Expand the Bakery Outpost",description:"Build 2 new Gingerbread Houses from the Houses tab."},{id:"deployDroid",code:"MS-05",title:"Deploy Winter Crew",description:"Place a Factory Droid or Droid Snowman into the village."},{id:"blueprintInspect",code:"MS-06",title:"Blueprint CAD Inspection",description:"Enable CAD Wireframe [G] and inspect any village building."}],ia={classic:{id:"classic",label:"Classic Outpost",items:[{type:"frosted-pine",x:-6.35,z:.85,rotY:.5,scale:1.15,accent:"mint"},{type:"frosted-pine",x:-5.65,z:-3.55,rotY:1.1,scale:1.2,accent:"factory"},{type:"frosted-pine",x:6.35,z:.75,rotY:2,scale:1.15,accent:"mint"},{type:"frosted-pine",x:5.65,z:-3.45,rotY:.8,scale:1.2,accent:"chalk"},{type:"peppermint-lamp",x:-1.35,z:5.25,rotY:.25,scale:1,accent:"factory"},{type:"peppermint-lamp",x:1.75,z:5.2,rotY:-.25,scale:1,accent:"factory"},{type:"candy-cane",x:-2.55,z:5.65,rotY:.5,scale:1,accent:"peppermint"},{type:"candy-cane",x:2.85,z:5.55,rotY:-.55,scale:1,accent:"peppermint"},{type:"gumdrop-cluster",x:1.95,z:1.85,rotY:.3,scale:1.05,accent:"mint"},{type:"droid-snowman",x:-2.35,z:3.85,rotY:.55,scale:1,accent:"factory"}]},"candy-forest":{id:"candy-forest",label:"Candy Forest",items:[{type:"frosted-pine",x:-5.6,z:-3.3,rotY:.3,scale:1.25,accent:"mint"},{type:"frosted-pine",x:-2.2,z:-5.4,rotY:1,scale:1.1,accent:"factory"},{type:"frosted-pine",x:2.3,z:-5.3,rotY:2.1,scale:1.2,accent:"chalk"},{type:"frosted-pine",x:5.7,z:-3,rotY:.8,scale:1.15,accent:"mint"},{type:"frosted-pine",x:-5.8,z:.9,rotY:1.6,scale:1,accent:"peppermint"},{type:"frosted-pine",x:5.8,z:.8,rotY:2.4,scale:1,accent:"mint"},{type:"candy-cane",x:-1.4,z:5.2,rotY:.4,scale:1,accent:"peppermint"},{type:"candy-cane",x:1.8,z:5.1,rotY:-.5,scale:1,accent:"peppermint"},{type:"peppermint-swirl",x:-3.1,z:-4.2,rotY:.5,scale:1,accent:"peppermint"},{type:"peppermint-swirl",x:3.2,z:-4.1,rotY:-.3,scale:1,accent:"factory"},{type:"gumdrop-cluster",x:1.4,z:2.5,rotY:.2,scale:1.15,accent:"mint"},{type:"gumdrop-cluster",x:-2.8,z:.3,rotY:1.3,scale:1,accent:"factory"},{type:"peppermint-lamp",x:-.6,z:3.3,rotY:0,scale:1,accent:"factory"},{type:"peppermint-lamp",x:1.9,z:.8,rotY:-.4,scale:1,accent:"factory"},{type:"droid-snowman",x:-2.5,z:4.4,rotY:.6,scale:1,accent:"factory"}]},"winter-market":{id:"winter-market",label:"Winter Market",items:[{type:"bakehouse-stall",x:-2.3,z:.1,rotY:.55,scale:1,accent:"peppermint"},{type:"bakehouse-stall",x:2.35,z:.45,rotY:-.65,scale:1,accent:"factory"},{type:"ginger-cottage",x:-5.4,z:1.1,rotY:1.1,scale:.95,accent:"factory"},{type:"candy-chalet",x:5.5,z:.6,rotY:-1.15,scale:.95,accent:"peppermint"},{type:"cookie-tower",x:2.2,z:-4.6,rotY:-.2,scale:1,accent:"mint"},{type:"sugar-firepit",x:1.65,z:2.85,rotY:-.4,scale:1,accent:"factory"},{type:"peppermint-lamp",x:-.8,z:3.3,rotY:.2,scale:1,accent:"factory"},{type:"peppermint-lamp",x:1.25,z:-.65,rotY:-.3,scale:1,accent:"factory"},{type:"frosted-pine",x:-5.5,z:-3.2,rotY:.5,scale:1.15,accent:"mint"},{type:"frosted-pine",x:5.5,z:-3.1,rotY:1.4,scale:1.1,accent:"chalk"},{type:"droid-snowman",x:-1.7,z:5.1,rotY:.4,scale:1,accent:"factory"},{type:"factory-droid",x:2.9,z:4.1,rotY:0,scale:1,accent:"factory"}]},blank:{id:"blank",label:"Clear Sandbox",items:[]}};ou=1;D={mode:"inspect",selectedId:null,buildCategory:"houses",buildTool:"ginger-cottage",buildRotation:0,buildScaleIndex:1,eraserMode:!1,lighting:"midnight",snowfall:"flurry",blueprint:!1,glassVisible:!0,autoOrbit:!1,audioEnabled:!1,cameraPreset:"overview",activePreset:"classic",buildings:Xf(),placedItems:ia.classic.items.map(i=>vs({...i,fromPreset:!0})),undoStack:[],milestones:{shakeGlobe:!1,lightLane:!1,sugarForest:!1,expandVillage:!1,deployDroid:!1,blueprintInspect:!1},crownUnlocked:!1,stats:{totalShakes:0,lightsCount:lu.length+1,activeDroids:3,snowflakeCount:1280}},er=new Map,Ve={on(i,e){return typeof e!="function"?()=>{}:(er.has(i)||er.set(i,new Set),er.get(i).add(e),()=>{let t=er.get(i);t&&t.delete(e)})},off(i,e){let t=er.get(i);t&&t.delete(e)},emit(i,e={}){let t=er.get(i);if(!(!t||t.size===0))for(let n of Array.from(t))try{n(e)}catch(s){typeof console<"u"&&console.error&&console.error(`[state.events] error in "${i}" listener:`,s)}}}});function fi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function Th(i,e){return(i%e+e)%e}function qf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Zf(i,e,t){return i!==e?(t-i)/(e-i):0}function so(i,e,t){return(1-t)*i+t*e}function $f(i,e,t,n){return so(i,e,1-Math.exp(-t*n))}function Kf(i,e=1){return e-Math.abs(Th(i,e*2)-e)}function Jf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function jf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Qf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function ep(i,e){return i+Math.random()*(e-i)}function tp(i){return i*(.5-Math.random())}function np(i){i!==void 0&&(uu=i);let e=uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ip(i){return i*xr}function sp(i){return i*Er}function rp(i){return(i&i-1)===0&&i!==0}function op(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ap(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function cp(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),h=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*d,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*d,a*l);break;case"ZXZ":i.set(c*d,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*m,c*h,a*l);break;case"YXY":i.set(c*h,a*u,c*m,a*l);break;case"ZYZ":i.set(c*m,c*h,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function wh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ho(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ld(){let i=ho("canvas");return i.style.display="block",i}function ls(i){i in du||(du[i]=!0,console.warn(i))}function Dd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ud(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Nd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function lp(){let i={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Pt&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ki?co:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ps]:{primaries:e,whitePoint:n,transfer:co,toXYZ:fu,fromXYZ:pu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:Pt,toXYZ:fu,fromXYZ:pu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Ml(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ka.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function Sl(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){bs.fromArray(i,r);let a=s.x*Math.abs(bs.x)+s.y*Math.abs(bs.y)+s.z*Math.abs(bs.z),c=e.dot(bs),l=t.dot(bs),u=n.dot(bs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}function Ol(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Ep(i,e,t,n,s,r,o,a){let c;if(e.side===Tn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===si,a),c===null)return null;_a.copy(a),_a.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(_a);return l<t.near||l>t.far?null:{distance:l,point:_a.clone(),object:i}}function xa(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,pa),i.getVertexPosition(c,ma),i.getVertexPosition(l,ga);let u=Ep(i,e,t,n,pa,ma,ga,wu);if(u){let d=new w;ui.getBarycoord(wu,pa,ma,ga,d),s&&(u.uv=ui.getInterpolatedAttribute(s,a,c,l,d,new ne)),r&&(u.uv1=ui.getInterpolatedAttribute(r,a,c,l,d,new ne)),o&&(u.normal=ui.getInterpolatedAttribute(o,a,c,l,d,new w),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new w,materialIndex:0};ui.getNormal(pa,ma,ga,f.normal),u.face=f,u.barycoord=d}return u}function Ws(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function xn(i){let e={};for(let t=0;t<i.length;t++){let n=Ws(i[t]);for(let s in n)e[s]=n[s]}return e}function Sp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ah(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}function Ea(i,e,t,n,s,r){yr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(eo.x=r*yr.x-s*yr.y,eo.y=s*yr.x+r*yr.y):eo.copy(yr),i.copy(e),i.x+=eo.x,i.y+=eo.y,i.applyMatrix4(Bd)}function Ta(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(qa.fromBufferAttribute(a,s),Za.fromBufferAttribute(a,r),t.distanceSqToSegment(qa,Za,kl,Lu)>n)return;kl.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(kl);if(!(l<e.near||l>e.far))return{distance:l,point:Lu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function Ou(i,e,t,n,s,r,o){let a=jl.distanceSqToPoint(i);if(a<t){let c=new w;jl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Rh(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,d){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,h=(a-o)/u-(c-o)/(u+d)+(c-a)/d;f*=u,h*=u,s(o,a,f,h)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}function Fu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Cp(i,e){let t=1-i;return t*t*e}function Ip(i,e){return 2*(1-i)*i*e}function Pp(i,e){return i*i*e}function ro(i,e,t,n){return Cp(i,e)+Ip(i,t)+Pp(i,n)}function Lp(i,e){let t=1-i;return t*t*t*e}function Dp(i,e){let t=1-i;return 3*t*t*i*e}function Up(i,e){return 3*(1-i)*i*i*e}function Np(i,e){return i*i*i*e}function oo(i,e,t,n,s){return Lp(i,e)+Dp(i,t)+Up(i,n)+Np(i,s)}function Hd(i,e,t,n,s){let r,o;if(s===Jp(i,e,t,n)>0)for(r=e;r<t;r+=n)o=Bu(r,i[r],i[r+1],o);else for(r=t-n;r>=e;r-=n)o=Bu(r,i[r],i[r+1],o);return o&&il(o,o.next)&&(Do(o),o=o.next),o}function Os(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(il(t,t.next)||kt(t.prev,t,t.next)===0)){if(Do(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Po(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Xp(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Fp(i,n,s,r):Op(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),Do(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Bp(Os(i),e,t),Po(i,e,t,n,s,r,2)):o===2&&Hp(i,e,t,n,s,r):Po(Os(i),e,t,n,s,r,1);break}}}function Op(i){let e=i.prev,t=i,n=i.next;if(kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=s<r?s<o?s:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,f=s>r?s>o?s:o:r>o?r:o,h=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=h&&_r(s,a,r,c,o,l,m.x,m.y)&&kt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Fp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(kt(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,d=r.y,f=o.y,h=a<c?a<l?a:l:c<l?c:l,m=u<d?u<f?u:f:d<f?d:f,y=a>c?a>l?a:l:c>l?c:l,g=u>d?u>f?u:f:d>f?d:f,p=eh(h,m,e,t,n),M=eh(y,g,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=p&&x&&x.z<=M;){if(_.x>=h&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&_r(a,u,c,d,l,f,_.x,_.y)&&kt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=h&&x.x<=y&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&_r(a,u,c,d,l,f,x.x,x.y)&&kt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=p;){if(_.x>=h&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&_r(a,u,c,d,l,f,_.x,_.y)&&kt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=M;){if(x.x>=h&&x.x<=y&&x.y>=m&&x.y<=g&&x!==s&&x!==o&&_r(a,u,c,d,l,f,x.x,x.y)&&kt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Bp(i,e,t){let n=i;do{let s=n.prev,r=n.next.next;!il(s,r)&&zd(s,n,n.next,r)&&Lo(s,r)&&Lo(r,s)&&(e.push(s.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Do(n),Do(n.next),n=i=r),n=n.next}while(n!==i);return Os(n)}function Hp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Zp(o,a)){let c=kd(o,a);o=Os(o,o.next),c=Os(c,c.next),Po(o,e,t,n,s,r,0),Po(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function zp(i,e,t,n){let s=[],r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=Hd(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(qp(l));for(s.sort(kp),r=0;r<s.length;r++)t=Gp(s[r],t);return t}function kp(i,e){return i.x-e.x}function Gp(i,e){let t=Vp(i,e);if(!t)return e;let n=kd(t,i);return Os(n,n.next),Os(t,t.next)}function Vp(i,e){let t=e,n=-1/0,s,r=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>n&&(n=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let a=s,c=s.x,l=s.y,u=1/0,d;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&_r(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(d=Math.abs(o-t.y)/(r-t.x),Lo(t,i)&&(d<u||d===u&&(t.x>s.x||t.x===s.x&&Wp(s,t)))&&(s=t,u=d)),t=t.next;while(t!==a);return s}function Wp(i,e){return kt(i.prev,i,e.prev)<0&&kt(e.next,i,i.next)<0}function Xp(i,e,t,n){let s=i;do s.z===0&&(s.z=eh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yp(s)}function Yp(i){let e,t,n,s,r,o,a,c,l=1;do{for(t=i,i=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(s=t,t=t.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;t=n}r.nextZ=null,l*=2}while(o>1);return i}function eh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function qp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function _r(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Zp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$p(i,e)&&(Lo(i,e)&&Lo(e,i)&&Kp(i,e)&&(kt(i.prev,i,e.prev)||kt(i,e.prev,e))||il(i,e)&&kt(i.prev,i,i.next)>0&&kt(e.prev,e,e.next)>0)}function kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function il(i,e){return i.x===e.x&&i.y===e.y}function zd(i,e,t,n){let s=Da(kt(i,e,t)),r=Da(kt(i,e,n)),o=Da(kt(t,n,i)),a=Da(kt(t,n,e));return!!(s!==r&&o!==a||s===0&&La(i,t,e)||r===0&&La(i,n,e)||o===0&&La(t,i,n)||a===0&&La(t,e,n))}function La(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Da(i){return i>0?1:i<0?-1:0}function $p(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&zd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Lo(i,e){return kt(i.prev,i,i.next)<0?kt(i,e,i.next)>=0&&kt(i,i.prev,e)>=0:kt(i,e,i.prev)<0||kt(i,i.next,e)<0}function Kp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function kd(i,e){let t=new th(i.i,i.x,i.y),n=new th(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Bu(i,e,t,n){let s=new th(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Do(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function th(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Jp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}function Hu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function zu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function Qp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function ku(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(s)===!0?!1:(t.add(n),t.add(s),!0)}function Ua(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function em(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Yu(i,e){return i.distance-e.distance}function rh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)rh(r[o],e,t,!0)}}function Ph(i,e,t,n){let s=lm(n);switch(t){case mh:return i*e;case yh:return i*e;case _h:return i*e*2;case xh:return i*e/s.components*s.byteLength;case Rc:return i*e/s.components*s.byteLength;case vh:return i*e*2/s.components*s.byteLength;case Cc:return i*e*2/s.components*s.byteLength;case gh:return i*e*3/s.components*s.byteLength;case In:return i*e*4/s.components*s.byteLength;case Ic:return i*e*4/s.components*s.byteLength;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lc:case Uc:return Math.max(i,16)*Math.max(e,8)/4;case Pc:case Dc:return Math.max(i,8)*Math.max(e,8)/2;case Nc:case Oc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case kc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case $c:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zo:case jc:case Qc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mh:case el:return Math.ceil(i/4)*Math.ceil(e/4)*8;case tl:case nl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lm(i){switch(i){case vi:case dh:return{byteLength:1,components:1};case Or:case fh:case Fr:return{byteLength:2,components:1};case wc:case Ac:return{byteLength:2,components:4};case cs:case Tc:case Mi:return{byteLength:4,components:1};case ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}var rs,os,qu,oh,Zu,ah,fc,xi,si,Tn,wn,Hi,Ui,Nr,ch,lh,$u,Qi,Ku,Ju,ju,Qu,ed,td,nd,id,Oa,Fa,sd,rd,od,ad,cd,ld,hd,ud,dd,pc,mc,gc,Cs,yc,_c,xc,vc,hh,fd,pd,zi,md,gd,yd,Mc,_d,xd,vd,uh,ks,Gs,Ec,Sc,Go,Ni,ii,Ba,Cn,Md,Vo,ri,bc,as,vi,dh,fh,Or,Tc,cs,Mi,Fr,wc,Ac,Vs,ph,mh,gh,In,yh,_h,Rs,Is,xh,Rc,vh,Cc,Ic,Wo,Xo,Yo,qo,Pc,Lc,Dc,Uc,Nc,Oc,Fc,Bc,Hc,zc,kc,Gc,Vc,Wc,Xc,Yc,qc,Zc,$c,Kc,Jc,Zo,jc,Qc,Mh,el,tl,nl,ao,Ha,Na,Zl,$l,Kl,Ed,Sd,Eh,bd,ki,rn,Ps,co,Pt,As,Jl,Td,wd,Ad,Sh,Rd,Cd,Id,Pd,za,bh,di,lo,pi,mn,uu,xr,Er,Vt,ne,at,vl,du,fu,pu,Mt,nr,ka,hp,Sr,up,Sn,It,Ga,mi,uo,Va,bn,w,El,mu,gi,Ri,Qn,sa,ir,sr,rr,qi,Zi,Ss,$r,ra,oa,bs,dp,Kr,bl,es,Ci,Tl,aa,$i,wl,ca,Al,Oi,bt,or,ei,fp,pp,Ki,la,Bn,gu,yu,oi,br,mp,_u,ar,Ii,ha,Jr,gp,yp,xu,vu,Mu,Eu,_p,cr,Rl,jt,ti,Pi,Cl,Li,lr,hr,Su,Il,Pl,Ll,Dl,Ul,Nl,ui,Od,Ji,ua,Me,gn,xp,ai,yn,Zt,da,vp,on,fo,po,st,Mp,Wn,Fl,ur,Hn,jr,sn,Tt,bu,Ts,fa,Tu,pa,ma,ga,Bl,ya,wu,_a,Ee,Se,Fd,bp,Tp,ci,mo,ji,Au,Ru,hn,dr,fr,Wa,go,Xa,ut,wp,Tr,yo,_o,Ya,En,xo,wr,pr,Qr,mr,gr,yr,eo,Bd,va,to,Ma,Cu,Hl,Iu,vo,Mo,zl,Ap,Rp,Xn,ws,Sa,Ar,zn,qa,Za,Pu,no,ba,kl,Lu,yi,Du,Uu,Ls,Ds,Nu,jl,wa,Aa,Rr,Fi,Eo,kn,Cr,$a,Ra,Gl,Vl,Wl,_i,So,Ka,bo,Ja,To,wo,Ao,ja,Qa,Ro,Co,Bi,Ye,Yn,Ir,Us,Ca,Ia,Xl,Pa,Io,Ns,Ql,Mr,Pr,jp,Uo,ts,Fs,ns,Ht,Ft,Lr,No,Ke,Bs,ec,tc,Oo,Hs,nc,ic,sc,qn,is,rc,oc,ac,Fo,ss,cc,lc,Gd,hc,Dr,Bo,Yl,Gu,Vu,uc,Wu,io,ql,nh,_n,Ho,ih,zs,dc,Ch,tm,Ih,nm,im,sm,rm,om,am,cm,sh,Ot,Mx,Xu,zo,Ur,ko,Lh=Ai(()=>{rs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},os={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},qu=0,oh=1,Zu=2,ah=1,fc=2,xi=3,si=0,Tn=1,wn=2,Hi=0,Ui=1,Nr=2,ch=3,lh=4,$u=5,Qi=100,Ku=101,Ju=102,ju=103,Qu=104,ed=200,td=201,nd=202,id=203,Oa=204,Fa=205,sd=206,rd=207,od=208,ad=209,cd=210,ld=211,hd=212,ud=213,dd=214,pc=0,mc=1,gc=2,Cs=3,yc=4,_c=5,xc=6,vc=7,hh=0,fd=1,pd=2,zi=0,md=1,gd=2,yd=3,Mc=4,_d=5,xd=6,vd=7,uh=300,ks=301,Gs=302,Ec=303,Sc=304,Go=306,Ni=1e3,ii=1001,Ba=1002,Cn=1003,Md=1004,Vo=1005,ri=1006,bc=1007,as=1008,vi=1009,dh=1010,fh=1011,Or=1012,Tc=1013,cs=1014,Mi=1015,Fr=1016,wc=1017,Ac=1018,Vs=1020,ph=35902,mh=1021,gh=1022,In=1023,yh=1024,_h=1025,Rs=1026,Is=1027,xh=1028,Rc=1029,vh=1030,Cc=1031,Ic=1033,Wo=33776,Xo=33777,Yo=33778,qo=33779,Pc=35840,Lc=35841,Dc=35842,Uc=35843,Nc=36196,Oc=37492,Fc=37496,Bc=37808,Hc=37809,zc=37810,kc=37811,Gc=37812,Vc=37813,Wc=37814,Xc=37815,Yc=37816,qc=37817,Zc=37818,$c=37819,Kc=37820,Jc=37821,Zo=36492,jc=36494,Qc=36495,Mh=36283,el=36284,tl=36285,nl=36286,ao=2300,Ha=2301,Na=2302,Zl=2400,$l=2401,Kl=2402,Ed=3200,Sd=3201,Eh=0,bd=1,ki="",rn="srgb",Ps="srgb-linear",co="linear",Pt="srgb",As=7680,Jl=519,Td=512,wd=513,Ad=514,Sh=515,Rd=516,Cd=517,Id=518,Pd=519,za=35044,bh="300 es",di=2e3,lo=2001,pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uu=1234567,xr=Math.PI/180,Er=180/Math.PI;Vt={DEG2RAD:xr,RAD2DEG:Er,generateUUID:fi,clamp:ot,euclideanModulo:Th,mapLinear:qf,inverseLerp:Zf,lerp:so,damp:$f,pingpong:Kf,smoothstep:Jf,smootherstep:jf,randInt:Qf,randFloat:ep,randFloatSpread:tp,seededRandom:np,degToRad:ip,radToDeg:sp,isPowerOfTwo:rp,ceilPowerOfTwo:op,floorPowerOfTwo:ap,setQuaternionFromProperEuler:cp,normalize:Ct,denormalize:ni},ne=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],h=n[5],m=n[8],y=s[0],g=s[3],p=s[6],M=s[1],_=s[4],x=s[7],I=s[2],T=s[5],R=s[8];return r[0]=o*y+a*M+c*I,r[3]=o*g+a*_+c*T,r[6]=o*p+a*x+c*R,r[1]=l*y+u*M+d*I,r[4]=l*g+u*_+d*T,r[7]=l*p+u*x+d*R,r[2]=f*y+h*M+m*I,r[5]=f*g+h*_+m*T,r[8]=f*p+h*x+m*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*o-a*l,f=a*c-u*r,h=l*r-o*c,m=t*d+n*f+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return e[0]=d*y,e[1]=(s*l-u*n)*y,e[2]=(a*n-s*o)*y,e[3]=f*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-a*t)*y,e[6]=h*y,e[7]=(n*c-l*t)*y,e[8]=(o*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(vl.makeScale(e,t)),this}rotate(e){return this.premultiply(vl.makeRotation(-e)),this}translate(e,t){return this.premultiply(vl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},vl=new at;du={};fu=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Mt=lp();ka=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{nr===void 0&&(nr=ho("canvas")),nr.width=e.width,nr.height=e.height;let n=nr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=nr}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ho("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Di(t[n]/255)*255):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hp=0,Sr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ml(s[o].image)):r.push(Ml(s[o]))}else r=Ml(s);n.url=r}return t||(e.images[this.uuid]=n),n}};up=0,Sn=class i extends pi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ii,s=ii,r=ri,o=as,a=In,c=vi,l=i.DEFAULT_ANISOTROPY,u=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=fi(),this.name="",this.source=new Sr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ni:e.x=e.x-Math.floor(e.x);break;case ii:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ni:e.y=e.y-Math.floor(e.y);break;case ii:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=uh;Sn.DEFAULT_ANISOTROPY=1;It=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],h=c[5],m=c[9],y=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+y)<.1&&Math.abs(m+g)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,x=(h+1)/2,I=(p+1)/2,T=(u+f)/4,R=(d+y)/4,L=(m+g)/4;return _>x&&_>I?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=T/n,r=R/n):x>I?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=L/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=R/r,s=L/r),this.set(n,s,r,t),this}let M=Math.sqrt((g-m)*(g-m)+(d-y)*(d-y)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-y)/M,this.z=(f-u)/M,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends pi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Sn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Sr(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends Ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},uo=class extends Sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Va=class extends Sn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Cn,this.minFilter=Cn,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],f=r[o+0],h=r[o+1],m=r[o+2],y=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=h,e[t+2]=m,e[t+3]=y;return}if(d!==y||c!==f||l!==h||u!==m){let g=1-a,p=c*f+l*h+u*m+d*y,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let I=Math.sqrt(_),T=Math.atan2(I,p*M);g=Math.sin(g*T)/I,a=Math.sin(a*T)/I}let x=a*M;if(c=c*g+f*x,l=l*g+h*x,u=u*g+m*x,d=d*g+y*x,g===1-a){let I=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=I,l*=I,u*=I,d*=I}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[o],f=r[o+1],h=r[o+2],m=r[o+3];return e[t]=a*m+u*d+c*h-l*f,e[t+1]=c*m+u*f+l*d-a*h,e[t+2]=l*m+u*h+a*f-c*d,e[t+3]=u*m-a*d-c*f-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(r/2),f=c(n/2),h=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*u*d+l*h*m,this._y=l*h*d-f*u*m,this._z=l*u*m+f*h*d,this._w=l*u*d-f*h*m;break;case"YXZ":this._x=f*u*d+l*h*m,this._y=l*h*d-f*u*m,this._z=l*u*m-f*h*d,this._w=l*u*d+f*h*m;break;case"ZXY":this._x=f*u*d-l*h*m,this._y=l*h*d+f*u*m,this._z=l*u*m+f*h*d,this._w=l*u*d-f*h*m;break;case"ZYX":this._x=f*u*d-l*h*m,this._y=l*h*d+f*u*m,this._z=l*u*m-f*h*d,this._w=l*u*d+f*h*m;break;case"YZX":this._x=f*u*d+l*h*m,this._y=l*h*d+f*u*m,this._z=l*u*m-f*h*d,this._w=l*u*d-f*h*m;break;case"XZY":this._x=f*u*d-l*h*m,this._y=l*h*d-f*u*m,this._z=l*u*m+f*h*d,this._w=l*u*d+f*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-c)*h,this._y=(r-l)*h,this._z=(o-s)*h}else if(n>a&&n>d){let h=2*Math.sqrt(1+n-a-d);this._w=(u-c)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(r+l)/h}else if(a>d){let h=2*Math.sqrt(1+a-n-d);this._w=(r-l)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+d-n-a);this._w=(o-s)/h,this._x=(r+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*n+t*this._x,this._y=h*s+t*this._y,this._z=h*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},w=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),d=2*(r*n-o*t);return this.x=t+c*l+o*d-a*u,this.y=n+c*u+a*l-r*d,this.z=s+c*d+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return El.copy(this).projectOnVector(e),this.sub(El)}reflect(e){return this.sub(El.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},El=new w,mu=new bn,gi=class{constructor(e=new w(1/0,1/0,1/0),t=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(r,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sa.copy(n.boundingBox)),sa.applyMatrix4(e.matrixWorld),this.union(sa)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($r),ra.subVectors(this.max,$r),ir.subVectors(e.a,$r),sr.subVectors(e.b,$r),rr.subVectors(e.c,$r),qi.subVectors(sr,ir),Zi.subVectors(rr,sr),Ss.subVectors(ir,rr);let t=[0,-qi.z,qi.y,0,-Zi.z,Zi.y,0,-Ss.z,Ss.y,qi.z,0,-qi.x,Zi.z,0,-Zi.x,Ss.z,0,-Ss.x,-qi.y,qi.x,0,-Zi.y,Zi.x,0,-Ss.y,Ss.x,0];return!Sl(t,ir,sr,rr,ra)||(t=[1,0,0,0,1,0,0,0,1],!Sl(t,ir,sr,rr,ra))?!1:(oa.crossVectors(qi,Zi),t=[oa.x,oa.y,oa.z],Sl(t,ir,sr,rr,ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ri=[new w,new w,new w,new w,new w,new w,new w,new w],Qn=new w,sa=new gi,ir=new w,sr=new w,rr=new w,qi=new w,Zi=new w,Ss=new w,$r=new w,ra=new w,oa=new w,bs=new w;dp=new gi,Kr=new w,bl=new w,es=class{constructor(e=new w,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);let t=Kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(bl)),this.expandByPoint(Kr.copy(e.center).sub(bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ci=new w,Tl=new w,aa=new w,$i=new w,wl=new w,ca=new w,Al=new w,Oi=class{constructor(e=new w,t=new w(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Tl.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),$i.copy(this.origin).sub(Tl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(aa),a=$i.dot(this.direction),c=-$i.dot(aa),l=$i.lengthSq(),u=Math.abs(1-o*o),d,f,h,m;if(u>0)if(d=o*c-a,f=o*a-c,m=r*u,d>=0)if(f>=-m)if(f<=m){let y=1/u;d*=y,f*=y,h=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*c)+l;else f<=-m?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),h=-d*d+f*(f+2*c)+l):f<=m?(d=0,f=Math.min(Math.max(-r,-c),r),h=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),h=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Tl).addScaledVector(aa,f),h}intersectSphere(e,t){Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,s,r){wl.subVectors(t,e),ca.subVectors(n,e),Al.crossVectors(wl,ca);let o=this.direction.dot(Al),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;$i.subVectors(this.origin,e);let c=a*this.direction.dot(ca.crossVectors($i,ca));if(c<0)return null;let l=a*this.direction.dot(wl.cross($i));if(l<0||c+l>o)return null;let u=-a*$i.dot(Al);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class i{constructor(e,t,n,s,r,o,a,c,l,u,d,f,h,m,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,d,f,h,m,y,g)}set(e,t,n,s,r,o,a,c,l,u,d,f,h,m,y,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=d,p[14]=f,p[3]=h,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/or.setFromMatrixColumn(e,0).length(),r=1/or.setFromMatrixColumn(e,1).length(),o=1/or.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*u,h=o*d,m=a*u,y=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=h+m*l,t[5]=f-y*l,t[9]=-a*c,t[2]=y-f*l,t[6]=m+h*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,h=c*d,m=l*u,y=l*d;t[0]=f+y*a,t[4]=m*a-h,t[8]=o*l,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-m,t[6]=y+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,h=c*d,m=l*u,y=l*d;t[0]=f-y*a,t[4]=-o*d,t[8]=m+h*a,t[1]=h+m*a,t[5]=o*u,t[9]=y-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,h=o*d,m=a*u,y=a*d;t[0]=c*u,t[4]=m*l-h,t[8]=f*l+y,t[1]=c*d,t[5]=y*l+f,t[9]=h*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,h=o*l,m=a*c,y=a*l;t[0]=c*u,t[4]=y-f*d,t[8]=m*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=h*d+m,t[10]=f-y*d}else if(e.order==="XZY"){let f=o*c,h=o*l,m=a*c,y=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+y,t[5]=o*u,t[9]=h*d-m,t[2]=m*d-h,t[6]=a*u,t[10]=y*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fp,e,pp)}lookAt(e,t,n){let s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Ki.crossVectors(n,Bn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Ki.crossVectors(n,Bn)),Ki.normalize(),la.crossVectors(Bn,Ki),s[0]=Ki.x,s[4]=la.x,s[8]=Bn.x,s[1]=Ki.y,s[5]=la.y,s[9]=Bn.y,s[2]=Ki.z,s[6]=la.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],h=n[13],m=n[2],y=n[6],g=n[10],p=n[14],M=n[3],_=n[7],x=n[11],I=n[15],T=s[0],R=s[4],L=s[8],S=s[12],v=s[1],U=s[5],G=s[9],H=s[13],V=s[2],j=s[6],F=s[10],ie=s[14],W=s[3],ae=s[7],pe=s[11],we=s[15];return r[0]=o*T+a*v+c*V+l*W,r[4]=o*R+a*U+c*j+l*ae,r[8]=o*L+a*G+c*F+l*pe,r[12]=o*S+a*H+c*ie+l*we,r[1]=u*T+d*v+f*V+h*W,r[5]=u*R+d*U+f*j+h*ae,r[9]=u*L+d*G+f*F+h*pe,r[13]=u*S+d*H+f*ie+h*we,r[2]=m*T+y*v+g*V+p*W,r[6]=m*R+y*U+g*j+p*ae,r[10]=m*L+y*G+g*F+p*pe,r[14]=m*S+y*H+g*ie+p*we,r[3]=M*T+_*v+x*V+I*W,r[7]=M*R+_*U+x*j+I*ae,r[11]=M*L+_*G+x*F+I*pe,r[15]=M*S+_*H+x*ie+I*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],h=e[14],m=e[3],y=e[7],g=e[11],p=e[15];return m*(+r*c*d-s*l*d-r*a*f+n*l*f+s*a*h-n*c*h)+y*(+t*c*h-t*l*f+r*o*f-s*o*h+s*l*u-r*c*u)+g*(+t*l*d-t*a*h-r*o*d+n*o*h+r*a*u-n*l*u)+p*(-s*a*u-t*c*d+t*a*f+s*o*d-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],h=e[11],m=e[12],y=e[13],g=e[14],p=e[15],M=d*g*l-y*f*l+y*c*h-a*g*h-d*c*p+a*f*p,_=m*f*l-u*g*l-m*c*h+o*g*h+u*c*p-o*f*p,x=u*y*l-m*d*l+m*a*h-o*y*h-u*a*p+o*d*p,I=m*d*c-u*y*c-m*a*f+o*y*f+u*a*g-o*d*g,T=t*M+n*_+s*x+r*I;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return e[0]=M*R,e[1]=(y*f*r-d*g*r-y*s*h+n*g*h+d*s*p-n*f*p)*R,e[2]=(a*g*r-y*c*r+y*s*l-n*g*l-a*s*p+n*c*p)*R,e[3]=(d*c*r-a*f*r-d*s*l+n*f*l+a*s*h-n*c*h)*R,e[4]=_*R,e[5]=(u*g*r-m*f*r+m*s*h-t*g*h-u*s*p+t*f*p)*R,e[6]=(m*c*r-o*g*r-m*s*l+t*g*l+o*s*p-t*c*p)*R,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*h+t*c*h)*R,e[8]=x*R,e[9]=(m*d*r-u*y*r-m*n*h+t*y*h+u*n*p-t*d*p)*R,e[10]=(o*y*r-m*a*r+m*n*l-t*y*l-o*n*p+t*a*p)*R,e[11]=(u*a*r-o*d*r-u*n*l+t*d*l+o*n*h-t*a*h)*R,e[12]=I*R,e[13]=(u*y*s-m*d*s+m*n*f-t*y*f-u*n*g+t*d*g)*R,e[14]=(m*a*s-o*y*s-m*n*c+t*y*c+o*n*g-t*a*g)*R,e[15]=(o*d*s-u*a*s+u*n*c-t*d*c-o*n*f+t*a*f)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,d=a+a,f=r*l,h=r*u,m=r*d,y=o*u,g=o*d,p=a*d,M=c*l,_=c*u,x=c*d,I=n.x,T=n.y,R=n.z;return s[0]=(1-(y+p))*I,s[1]=(h+x)*I,s[2]=(m-_)*I,s[3]=0,s[4]=(h-x)*T,s[5]=(1-(f+p))*T,s[6]=(g+M)*T,s[7]=0,s[8]=(m+_)*R,s[9]=(g-M)*R,s[10]=(1-(f+y))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ei.copy(this);let l=1/r,u=1/o,d=1/a;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=d,ei.elements[9]*=d,ei.elements[10]*=d,t.setFromRotationMatrix(ei),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=di){let c=this.elements,l=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),h,m;if(a===di)h=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===lo)h=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=h,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=di){let c=this.elements,l=1/(t-e),u=1/(n-s),d=1/(o-r),f=(t+e)*l,h=(n+s)*u,m,y;if(a===di)m=(o+r)*d,y=-2*d;else if(a===lo)m=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-h,c[2]=0,c[6]=0,c[10]=y,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},or=new w,ei=new bt,fp=new w(0,0,0),pp=new w(1,1,1),Ki=new w,la=new w,Bn=new w,gu=new bt,yu=new bn,oi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],h=s[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ot(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ot(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yu.setFromEuler(this),this.setFromQuaternion(yu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mp=0,_u=new w,ar=new bn,Ii=new bt,ha=new w,Jr=new w,gp=new w,yp=new bn,xu=new w(1,0,0),vu=new w(0,1,0),Mu=new w(0,0,1),Eu={type:"added"},_p={type:"removed"},cr={type:"childadded",child:null},Rl={type:"childremoved",child:null},jt=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new w,t=new oi,n=new bn,s=new w(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new at}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.multiply(ar),this}rotateOnWorldAxis(e,t){return ar.setFromAxisAngle(e,t),this.quaternion.premultiply(ar),this}rotateX(e){return this.rotateOnAxis(xu,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(Mu,e)}translateOnAxis(e,t){return _u.copy(e).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xu,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(Mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ha.copy(e):ha.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(Jr,ha,this.up):Ii.lookAt(ha,Jr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Ii),this.quaternion.premultiply(ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eu),cr.child=e,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_p),Rl.child=e,this.dispatchEvent(Rl),Rl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eu),cr.child=e,this.dispatchEvent(cr),cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,e,gp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Jr,yp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),h=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};jt.DEFAULT_UP=new w(0,1,0);jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ti=new w,Pi=new w,Cl=new w,Li=new w,lr=new w,hr=new w,Su=new w,Il=new w,Pl=new w,Ll=new w,Dl=new It,Ul=new It,Nl=new It,ui=class i{constructor(e=new w,t=new w,n=new w){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ti.subVectors(e,t),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ti.subVectors(s,t),Pi.subVectors(n,t),Cl.subVectors(e,t);let o=ti.dot(ti),a=ti.dot(Pi),c=ti.dot(Cl),l=Pi.dot(Pi),u=Pi.dot(Cl),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,h=(l*c-a*u)*f,m=(o*u-a*c)*f;return r.set(1-h-m,m,h)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Li)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Li.x),c.addScaledVector(o,Li.y),c.addScaledVector(a,Li.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Dl.setScalar(0),Ul.setScalar(0),Nl.setScalar(0),Dl.fromBufferAttribute(e,t),Ul.fromBufferAttribute(e,n),Nl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Dl,r.x),o.addScaledVector(Ul,r.y),o.addScaledVector(Nl,r.z),o}static isFrontFacing(e,t,n,s){return ti.subVectors(n,t),Pi.subVectors(e,t),ti.cross(Pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ti.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,n),hr.subVectors(r,n),Il.subVectors(e,n);let c=lr.dot(Il),l=hr.dot(Il);if(c<=0&&l<=0)return t.copy(n);Pl.subVectors(e,s);let u=lr.dot(Pl),d=hr.dot(Pl);if(u>=0&&d<=u)return t.copy(s);let f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(lr,o);Ll.subVectors(e,r);let h=lr.dot(Ll),m=hr.dot(Ll);if(m>=0&&h<=m)return t.copy(r);let y=h*l-c*m;if(y<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(hr,a);let g=u*m-h*d;if(g<=0&&d-u>=0&&h-m>=0)return Su.subVectors(r,s),a=(d-u)/(d-u+(h-m)),t.copy(s).addScaledVector(Su,a);let p=1/(g+y+f);return o=y*p,a=f*p,t.copy(n).addScaledVector(lr,o).addScaledVector(hr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},ua={h:0,s:0,l:0};Me=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=Th(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ol(o,r,e+1/3),this.g=Ol(o,r,e),this.b=Ol(o,r,e-1/3)}return Mt.toWorkingColorSpace(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=Od[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return Mt.fromWorkingColorSpace(gn.copy(this),e),Math.round(ot(gn.r*255,0,255))*65536+Math.round(ot(gn.g*255,0,255))*256+Math.round(ot(gn.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.fromWorkingColorSpace(gn.copy(this),t);let n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=u<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Mt.workingColorSpace){return Mt.fromWorkingColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=rn){Mt.fromWorkingColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,s=gn.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(ua);let n=so(Ji.h,ua.h,t),s=so(Ji.s,ua.s,t),r=so(Ji.l,ua.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Me;Me.NAMES=Od;xp=0,ai=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=Ui,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oa,this.blendDst=Fa,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=Cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=As,this.stencilZFail=As,this.stencilZPass=As,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Oa&&(n.blendSrc=this.blendSrc),this.blendDst!==Fa&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==As&&(n.stencilFail=this.stencilFail),this.stencilZFail!==As&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==As&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},yn=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=hh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Zt=new w,da=new ne,vp=0,on=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=za,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array),r=Ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==za&&(e.usage=this.usage),e}},fo=class extends on{constructor(e,t,n){super(new Uint16Array(e),t,n)}},po=class extends on{constructor(e,t,n){super(new Uint32Array(e),t,n)}},st=class extends on{constructor(e,t,n){super(new Float32Array(e),t,n)}},Mp=0,Wn=new bt,Fl=new jt,ur=new w,Hn=new gi,jr=new gi,sn=new w,Tt=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wh(e)?po:fo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wn.makeRotationFromQuaternion(e),this.applyMatrix4(Wn),this}rotateX(e){return Wn.makeRotationX(e),this.applyMatrix4(Wn),this}rotateY(e){return Wn.makeRotationY(e),this.applyMatrix4(Wn),this}rotateZ(e){return Wn.makeRotationZ(e),this.applyMatrix4(Wn),this}translate(e,t,n){return Wn.makeTranslation(e,t,n),this.applyMatrix4(Wn),this}scale(e,t,n){return Wn.makeScale(e,t,n),this.applyMatrix4(Wn),this}lookAt(e){return Fl.lookAt(e),Fl.updateMatrix(),this.applyMatrix4(Fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new st(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(e){let n=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];jr.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Hn.min,jr.min),Hn.expandByPoint(sn),sn.addVectors(Hn.max,jr.max),Hn.expandByPoint(sn)):(Hn.expandByPoint(jr.min),Hn.expandByPoint(jr.max))}Hn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)sn.fromBufferAttribute(a,l),c&&(ur.fromBufferAttribute(e,l),sn.add(ur)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new w,c[L]=new w;let l=new w,u=new w,d=new w,f=new ne,h=new ne,m=new ne,y=new w,g=new w;function p(L,S,v){l.fromBufferAttribute(n,L),u.fromBufferAttribute(n,S),d.fromBufferAttribute(n,v),f.fromBufferAttribute(r,L),h.fromBufferAttribute(r,S),m.fromBufferAttribute(r,v),u.sub(l),d.sub(l),h.sub(f),m.sub(f);let U=1/(h.x*m.y-m.x*h.y);isFinite(U)&&(y.copy(u).multiplyScalar(m.y).addScaledVector(d,-h.y).multiplyScalar(U),g.copy(d).multiplyScalar(h.x).addScaledVector(u,-m.x).multiplyScalar(U),a[L].add(y),a[S].add(y),a[v].add(y),c[L].add(g),c[S].add(g),c[v].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,S=M.length;L<S;++L){let v=M[L],U=v.start,G=v.count;for(let H=U,V=U+G;H<V;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let _=new w,x=new w,I=new w,T=new w;function R(L){I.fromBufferAttribute(s,L),T.copy(I);let S=a[L];_.copy(S),_.sub(I.multiplyScalar(I.dot(S))).normalize(),x.crossVectors(T,S);let U=x.dot(c[L])<0?-1:1;o.setXYZW(L,_.x,_.y,_.z,U)}for(let L=0,S=M.length;L<S;++L){let v=M[L],U=v.start,G=v.count;for(let H=U,V=U+G;H<V;H+=3)R(e.getX(H+0)),R(e.getX(H+1)),R(e.getX(H+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let s=new w,r=new w,o=new w,a=new w,c=new w,l=new w,u=new w,d=new w;if(e)for(let f=0,h=e.count;f<h;f+=3){let m=e.getX(f+0),y=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,g),a.add(u),c.add(u),l.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,h=t.count;f<h;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(s,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u),h=0,m=0;for(let y=0,g=c.length;y<g;y++){a.isInterleavedBufferAttribute?h=c[y]*a.data.stride+a.offset:h=c[y]*u;for(let p=0;p<u;p++)f[m++]=l[h++]}return new on(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,d=l.length;u<d;u++){let f=l[u],h=e(f,n);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){let h=l[d];u.push(h.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bu=new bt,Ts=new Oi,fa=new es,Tu=new w,pa=new w,ma=new w,ga=new w,Bl=new w,ya=new w,wu=new w,_a=new w,Ee=class extends jt{constructor(e=new Tt,t=new yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ya.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],d=r[c];u!==0&&(Bl.fromBufferAttribute(d,e),o?ya.addScaledVector(Bl,u):ya.addScaledVector(Bl.sub(t),u))}t.add(ya)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),Ts.copy(e.ray).recast(e.near),!(fa.containsPoint(Ts.origin)===!1&&(Ts.intersectSphere(fa,Tu)===null||Ts.origin.distanceToSquared(Tu)>(e.far-e.near)**2))&&(bu.copy(r).invert(),Ts.copy(e.ray).applyMatrix4(bu),!(n.boundingBox!==null&&Ts.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ts)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],p=o[g.materialIndex],M=Math.max(g.start,h.start),_=Math.min(a.count,Math.min(g.start+g.count,h.start+h.count));for(let x=M,I=_;x<I;x+=3){let T=a.getX(x),R=a.getX(x+1),L=a.getX(x+2);s=xa(this,p,e,n,l,u,d,T,R,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,h.start),y=Math.min(a.count,h.start+h.count);for(let g=m,p=y;g<p;g+=3){let M=a.getX(g),_=a.getX(g+1),x=a.getX(g+2);s=xa(this,o,e,n,l,u,d,M,_,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,y=f.length;m<y;m++){let g=f[m],p=o[g.materialIndex],M=Math.max(g.start,h.start),_=Math.min(c.count,Math.min(g.start+g.count,h.start+h.count));for(let x=M,I=_;x<I;x+=3){let T=x,R=x+1,L=x+2;s=xa(this,p,e,n,l,u,d,T,R,L),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,h.start),y=Math.min(c.count,h.start+h.count);for(let g=m,p=y;g<p;g+=3){let M=g,_=g+1,x=g+2;s=xa(this,o,e,n,l,u,d,M,_,x),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};Se=class i extends Tt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],d=[],f=0,h=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(u,3)),this.setAttribute("uv",new st(d,2));function m(y,g,p,M,_,x,I,T,R,L,S){let v=x/R,U=I/L,G=x/2,H=I/2,V=T/2,j=R+1,F=L+1,ie=0,W=0,ae=new w;for(let pe=0;pe<F;pe++){let we=pe*U-H;for(let Je=0;Je<j;Je++){let ct=Je*v-G;ae[y]=ct*M,ae[g]=we*_,ae[p]=V,l.push(ae.x,ae.y,ae.z),ae[y]=0,ae[g]=0,ae[p]=T>0?1:-1,u.push(ae.x,ae.y,ae.z),d.push(Je/R),d.push(1-pe/L),ie+=1}}for(let pe=0;pe<L;pe++)for(let we=0;we<R;we++){let Je=f+we+j*pe,ct=f+we+j*(pe+1),ee=f+(we+1)+j*(pe+1),ge=f+(we+1)+j*pe;c.push(Je,ct,ge),c.push(ct,ee,ge),W+=6}a.addGroup(h,W,S),h+=W,f+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};Fd={clone:Ws,merge:xn},bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=Tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=Sp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},mo=class extends jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=di}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ji=new w,Au=new ne,Ru=new ne,hn=class extends mo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Er*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,Au,Ru),t.subVectors(Ru,Au)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},dr=-90,fr=1,Wa=class extends jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hn(dr,fr,e,t);s.layers=this.layers,this.add(s);let r=new hn(dr,fr,e,t);r.layers=this.layers,this.add(r);let o=new hn(dr,fr,e,t);o.layers=this.layers,this.add(o);let a=new hn(dr,fr,e,t);a.layers=this.layers,this.add(a);let c=new hn(dr,fr,e,t);c.layers=this.layers,this.add(c);let l=new hn(dr,fr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===lo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},go=class extends Sn{constructor(e,t,n,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:ks,super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xa=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new go(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ri}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Se(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:Ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tn,blending:Hi});r.uniforms.tEquirect.value=t;let o=new Ee(s,r),a=t.minFilter;return t.minFilter===as&&(t.minFilter=ri),new Wa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ut=class extends jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},wp={type:"move"},Tr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),p=this._getHandJoint(l,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,m=.005;l.inputState.pinching&&f>h+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=h-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(wp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},yo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Me(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},_o=class extends jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ya=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=za,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=fi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},En=new w,xo=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ni(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ni(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ni(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ni(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),s=Ct(s,this.array),r=Ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new on(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},wr=class extends ai{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qr=new w,mr=new w,gr=new w,yr=new ne,eo=new ne,Bd=new bt,va=new w,to=new w,Ma=new w,Cu=new ne,Hl=new ne,Iu=new ne,vo=class extends jt{constructor(e=new wr){if(super(),this.isSprite=!0,this.type="Sprite",pr===void 0){pr=new Tt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ya(t,5);pr.setIndex([0,1,2,0,2,3]),pr.setAttribute("position",new xo(n,3,0,!1)),pr.setAttribute("uv",new xo(n,2,3,!1))}this.geometry=pr,this.material=e,this.center=new ne(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),mr.setFromMatrixScale(this.matrixWorld),Bd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&mr.multiplyScalar(-gr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ea(va.set(-.5,-.5,0),gr,o,mr,s,r),Ea(to.set(.5,-.5,0),gr,o,mr,s,r),Ea(Ma.set(.5,.5,0),gr,o,mr,s,r),Cu.set(0,0),Hl.set(1,0),Iu.set(1,1);let a=e.ray.intersectTriangle(va,to,Ma,!1,Qr);if(a===null&&(Ea(to.set(-.5,.5,0),gr,o,mr,s,r),Hl.set(0,1),a=e.ray.intersectTriangle(va,Ma,to,!1,Qr),a===null))return;let c=e.ray.origin.distanceTo(Qr);c<e.near||c>e.far||t.push({distance:c,point:Qr.clone(),uv:ui.getInterpolation(Qr,va,to,Ma,Cu,Hl,Iu,new ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};Mo=class extends Sn{constructor(e=null,t=1,n=1,s,r,o,a,c,l=Cn,u=Cn,d,f){super(null,o,a,c,l,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zl=new w,Ap=new w,Rp=new at,Xn=class{constructor(e=new w(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=zl.subVectors(n,t).cross(Ap.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(zl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rp.getNormalMatrix(e),s=this.coplanarPoint(zl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ws=new es,Sa=new w,Ar=class{constructor(e=new Xn,t=new Xn,n=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=di){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],f=s[7],h=s[8],m=s[9],y=s[10],g=s[11],p=s[12],M=s[13],_=s[14],x=s[15];if(n[0].setComponents(c-r,f-l,g-h,x-p).normalize(),n[1].setComponents(c+r,f+l,g+h,x+p).normalize(),n[2].setComponents(c+o,f+u,g+m,x+M).normalize(),n[3].setComponents(c-o,f-u,g-m,x-M).normalize(),n[4].setComponents(c-a,f-d,g-y,x-_).normalize(),t===di)n[5].setComponents(c+a,f+d,g+y,x+_).normalize();else if(t===lo)n[5].setComponents(a,d,y,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){return ws.center.set(0,0,0),ws.radius=.7071067811865476,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Sa.x=s.normal.x>0?e.max.x:e.min.x,Sa.y=s.normal.y>0?e.max.y:e.min.y,Sa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zn=class extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qa=new w,Za=new w,Pu=new bt,no=new Oi,ba=new es,kl=new w,Lu=new w,yi=class extends jt{constructor(e=new Tt,t=new zn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)qa.fromBufferAttribute(t,s-1),Za.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=qa.distanceTo(Za);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),ba.radius+=r,e.ray.intersectsSphere(ba)===!1)return;Pu.copy(s).invert(),no.copy(e.ray).applyMatrix4(Pu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let h=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let y=h,g=m-1;y<g;y+=l){let p=u.getX(y),M=u.getX(y+1),_=Ta(this,e,no,c,p,M,y);_&&t.push(_)}if(this.isLineLoop){let y=u.getX(m-1),g=u.getX(h),p=Ta(this,e,no,c,y,g,m-1);p&&t.push(p)}}else{let h=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let y=h,g=m-1;y<g;y+=l){let p=Ta(this,e,no,c,y,y+1,y);p&&t.push(p)}if(this.isLineLoop){let y=Ta(this,e,no,c,m-1,h,m-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Du=new w,Uu=new w,Ls=class extends yi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Du.fromBufferAttribute(t,s),Uu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Du.distanceTo(Uu);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ds=class extends ai{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Nu=new bt,jl=new Oi,wa=new es,Aa=new w,Rr=class extends jt{constructor(e=new Tt,t=new Ds){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,e.ray.intersectsSphere(wa)===!1)return;Nu.copy(s).invert(),jl.copy(e.ray).applyMatrix4(Nu);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),h=Math.min(l.count,o.start+o.count);for(let m=f,y=h;m<y;m++){let g=l.getX(m);Aa.fromBufferAttribute(d,g),Ou(Aa,g,c,s,e,t,this)}}else{let f=Math.max(0,o.start),h=Math.min(d.count,o.start+o.count);for(let m=f,y=h;m<y;m++)Aa.fromBufferAttribute(d,m),Ou(Aa,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Fi=class extends Sn{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Eo=class extends Sn{constructor(e,t,n,s,r,o,a,c,l,u=Rs){if(u!==Rs&&u!==Is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Rs&&(n=cs),n===void 0&&u===Is&&(n=Vs),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Cn,this.minFilter=c!==void 0?c:Cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Sr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,h=(o-u)/f;return(s+h)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new ne:new w);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new w,s=[],r=[],o=[],a=new w,c=new bt;for(let h=0;h<=e;h++){let m=h/e;s[h]=this.getTangentAt(m,new w)}r[0]=new w,o[0]=new w;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let h=1;h<=e;h++){if(r[h]=r[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(s[h-1],s[h]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ot(s[h-1].dot(s[h]),-1,1));r[h].applyMatrix4(c.makeRotationAxis(a,m))}o[h].crossVectors(s[h],r[h])}if(t===!0){let h=Math.acos(ot(r[0].dot(r[e]),-1,1));h/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(h=-h);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],h*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Cr=class extends kn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ne){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,h=l-this.aY;c=f*u-h*d+this.aX,l=f*d+h*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$a=class extends Cr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};Ra=new w,Gl=new Rh,Vl=new Rh,Wl=new Rh,_i=class extends kn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new w){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(Ra.subVectors(s[0],s[1]).add(s[0]),l=Ra);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Ra.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Ra),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),h),y=Math.pow(d.distanceToSquared(f),h),g=Math.pow(f.distanceToSquared(u),h);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),Gl.initNonuniformCatmullRom(l.x,d.x,f.x,u.x,m,y,g),Vl.initNonuniformCatmullRom(l.y,d.y,f.y,u.y,m,y,g),Wl.initNonuniformCatmullRom(l.z,d.z,f.z,u.z,m,y,g)}else this.curveType==="catmullrom"&&(Gl.initCatmullRom(l.x,d.x,f.x,u.x,this.tension),Vl.initCatmullRom(l.y,d.y,f.y,u.y,this.tension),Wl.initCatmullRom(l.z,d.z,f.z,u.z,this.tension));return n.set(Gl.calc(c),Vl.calc(c),Wl.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new w().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};So=class extends kn{constructor(e=new ne,t=new ne,n=new ne,s=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ne){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(e,s.x,r.x,o.x,a.x),oo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ka=class extends kn{constructor(e=new w,t=new w,n=new w,s=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new w){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(e,s.x,r.x,o.x,a.x),oo(e,s.y,r.y,o.y,a.y),oo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bo=class extends kn{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ja=class extends kn{constructor(e=new w,t=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new w){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new w){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends kn{constructor(e=new ne,t=new ne,n=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ne){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ro(e,s.x,r.x,o.x),ro(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends kn{constructor(e=new w,t=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new w){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ro(e,s.x,r.x,o.x),ro(e,s.y,r.y,o.y),ro(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ao=class extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Fu(a,c.x,l.x,u.x,d.x),Fu(a,c.y,l.y,u.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ne().fromArray(s))}return this}},ja=Object.freeze({__proto__:null,ArcCurve:$a,CatmullRomCurve3:_i,CubicBezierCurve:So,CubicBezierCurve3:Ka,EllipseCurve:Cr,LineCurve:bo,LineCurve3:Ja,QuadraticBezierCurve:To,QuadraticBezierCurve3:wo,SplineCurve:Ao}),Qa=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ja[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ja[s.type]().fromJSON(s))}return this}},Ro=class extends Qa{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new bo(this.currentPoint.clone(),new ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new To(this.currentPoint.clone(),new ne(e,t),new ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new So(this.currentPoint.clone(),new ne(e,t),new ne(n,s),new ne(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ao(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Cr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Co=class i extends Tt{constructor(e=[new ne(0,-.5),new ne(.5,0),new ne(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ot(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],u=1/t,d=new w,f=new ne,h=new w,m=new w,y=new w,g=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,h.x=p*1,h.y=-g,h.z=p*0,y.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case e.length-1:c.push(y.x,y.y,y.z);break;default:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,h.x=p*1,h.y=-g,h.z=p*0,m.copy(h),h.x+=y.x,h.y+=y.y,h.z+=y.z,h.normalize(),c.push(h.x,h.y,h.z),y.copy(m)}for(let M=0;M<=t;M++){let _=n+M*u*s,x=Math.sin(_),I=Math.cos(_);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*x,d.y=e[T].y,d.z=e[T].x*I,o.push(d.x,d.y,d.z),f.x=M/t,f.y=T/(e.length-1),a.push(f.x,f.y);let R=c[3*T+0]*x,L=c[3*T+1],S=c[3*T+0]*I;l.push(R,L,S)}}for(let M=0;M<t;M++)for(let _=0;_<e.length-1;_++){let x=_+M*e.length,I=x,T=x+e.length,R=x+e.length+1,L=x+1;r.push(I,T,L),r.push(R,L,T)}this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("uv",new st(a,2)),this.setAttribute("normal",new st(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Bi=class i extends Tt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],c=[],l=new w,u=new ne;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){let h=n+d/t*s;l.x=e*Math.cos(h),l.y=e*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(a,3)),this.setAttribute("uv",new st(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ye=class i extends Tt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],h=[],m=0,y=[],g=n/2,p=0;M(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(h,2));function M(){let x=new w,I=new w,T=0,R=(t-e)/n;for(let L=0;L<=r;L++){let S=[],v=L/r,U=v*(t-e)+e;for(let G=0;G<=s;G++){let H=G/s,V=H*c+a,j=Math.sin(V),F=Math.cos(V);I.x=U*j,I.y=-v*n+g,I.z=U*F,d.push(I.x,I.y,I.z),x.set(j,R,F).normalize(),f.push(x.x,x.y,x.z),h.push(H,1-v),S.push(m++)}y.push(S)}for(let L=0;L<s;L++)for(let S=0;S<r;S++){let v=y[S][L],U=y[S+1][L],G=y[S+1][L+1],H=y[S][L+1];(e>0||S!==0)&&(u.push(v,U,H),T+=3),(t>0||S!==r-1)&&(u.push(U,G,H),T+=3)}l.addGroup(p,T,0),p+=T}function _(x){let I=m,T=new ne,R=new w,L=0,S=x===!0?e:t,v=x===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,g*v,0),f.push(0,v,0),h.push(.5,.5),m++;let U=m;for(let G=0;G<=s;G++){let V=G/s*c+a,j=Math.cos(V),F=Math.sin(V);R.x=S*F,R.y=g*v,R.z=S*j,d.push(R.x,R.y,R.z),f.push(0,v,0),T.x=j*.5+.5,T.y=F*.5*v+.5,h.push(T.x,T.y),m++}for(let G=0;G<s;G++){let H=I+G,V=U+G;x===!0?u.push(V,V+1,H):u.push(V+1,V,H),L+=3}l.addGroup(p,L,x===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yn=class i extends Ye{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ir=class i extends Tt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new st(r,3)),this.setAttribute("normal",new st(r.slice(),3)),this.setAttribute("uv",new st(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let _=new w,x=new w,I=new w;for(let T=0;T<t.length;T+=3)h(t[T+0],_),h(t[T+1],x),h(t[T+2],I),c(_,x,I,M)}function c(M,_,x,I){let T=I+1,R=[];for(let L=0;L<=T;L++){R[L]=[];let S=M.clone().lerp(x,L/T),v=_.clone().lerp(x,L/T),U=T-L;for(let G=0;G<=U;G++)G===0&&L===T?R[L][G]=S:R[L][G]=S.clone().lerp(v,G/U)}for(let L=0;L<T;L++)for(let S=0;S<2*(T-L)-1;S++){let v=Math.floor(S/2);S%2===0?(f(R[L][v+1]),f(R[L+1][v]),f(R[L][v])):(f(R[L][v+1]),f(R[L+1][v+1]),f(R[L+1][v]))}}function l(M){let _=new w;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(M),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function u(){let M=new w;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];let x=g(M)/2/Math.PI+.5,I=p(M)/Math.PI+.5;o.push(x,1-I)}m(),d()}function d(){for(let M=0;M<o.length;M+=6){let _=o[M+0],x=o[M+2],I=o[M+4],T=Math.max(_,x,I),R=Math.min(_,x,I);T>.9&&R<.1&&(_<.2&&(o[M+0]+=1),x<.2&&(o[M+2]+=1),I<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function h(M,_){let x=M*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function m(){let M=new w,_=new w,x=new w,I=new w,T=new ne,R=new ne,L=new ne;for(let S=0,v=0;S<r.length;S+=9,v+=6){M.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),x.set(r[S+6],r[S+7],r[S+8]),T.set(o[v+0],o[v+1]),R.set(o[v+2],o[v+3]),L.set(o[v+4],o[v+5]),I.copy(M).add(_).add(x).divideScalar(3);let U=g(I);y(T,v+0,M,U),y(R,v+2,_,U),y(L,v+4,x,U)}}function y(M,_,x,I){I<0&&M.x===1&&(o[_]=M.x-1),x.x===0&&x.z===0&&(o[_]=I/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}},Us=class i extends Ir{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ca=new w,Ia=new w,Xl=new w,Pa=new ui,Io=class extends Tt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(xr*t),o=e.getIndex(),a=e.getAttribute("position"),c=o?o.count:a.count,l=[0,0,0],u=["a","b","c"],d=new Array(3),f={},h=[];for(let m=0;m<c;m+=3){o?(l[0]=o.getX(m),l[1]=o.getX(m+1),l[2]=o.getX(m+2)):(l[0]=m,l[1]=m+1,l[2]=m+2);let{a:y,b:g,c:p}=Pa;if(y.fromBufferAttribute(a,l[0]),g.fromBufferAttribute(a,l[1]),p.fromBufferAttribute(a,l[2]),Pa.getNormal(Xl),d[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let M=0;M<3;M++){let _=(M+1)%3,x=d[M],I=d[_],T=Pa[u[M]],R=Pa[u[_]],L=`${x}_${I}`,S=`${I}_${x}`;S in f&&f[S]?(Xl.dot(f[S].normal)<=r&&(h.push(T.x,T.y,T.z),h.push(R.x,R.y,R.z)),f[S]=null):L in f||(f[L]={index0:l[M],index1:l[_],normal:Xl.clone()})}}for(let m in f)if(f[m]){let{index0:y,index1:g}=f[m];Ca.fromBufferAttribute(a,y),Ia.fromBufferAttribute(a,g),h.push(Ca.x,Ca.y,Ca.z),h.push(Ia.x,Ia.y,Ia.z)}this.setAttribute("position",new st(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Ns=class extends Ro{constructor(e){super(e),this.uuid=fi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ro().fromJSON(s))}return this}},Ql=class{static triangulate(e,t,n=2){let s=t&&t.length,r=s?t[0]*n:e.length,o=Hd(e,0,r,n,!0),a=[];if(!o||o.next===o.prev)return a;let c,l,u,d,f,h,m;if(s&&(o=zp(e,t,o,n)),e.length>80*n){c=u=e[0],l=d=e[1];for(let y=n;y<r;y+=n)f=e[y],h=e[y+1],f<c&&(c=f),h<l&&(l=h),f>u&&(u=f),h>d&&(d=h);m=Math.max(u-c,d-l),m=m!==0?32767/m:0}return Po(o,a,n,c,l,m,0),a}};Mr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Hu(e),zu(n,e);let o=e.length;t.forEach(Hu);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,zu(n,t[c]);let a=Ql.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};Pr=class i extends Tt{constructor(e=new Ns([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new st(s,3)),this.setAttribute("uv",new st(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:h-.1,y=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:jp,_,x=!1,I,T,R,L;p&&(_=p.getSpacedPoints(u),x=!0,f=!1,I=p.computeFrenetFrames(u,!1),T=new w,R=new w,L=new w),f||(g=0,h=0,m=0,y=0);let S=a.extractPoints(l),v=S.shape,U=S.holes;if(!Mr.isClockWise(v)){v=v.reverse();for(let he=0,ce=U.length;he<ce;he++){let C=U[he];Mr.isClockWise(C)&&(U[he]=C.reverse())}}let H=Mr.triangulateShape(v,U),V=v;for(let he=0,ce=U.length;he<ce;he++){let C=U[he];v=v.concat(C)}function j(he,ce,C){return ce||console.error("THREE.ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(ce,C)}let F=v.length,ie=H.length;function W(he,ce,C){let ve,ue,Ne,fe=he.x-ce.x,qe=he.y-ce.y,Re=C.x-he.x,A=C.y-he.y,E=fe*fe+qe*qe,X=fe*A-qe*Re;if(Math.abs(X)>Number.EPSILON){let Q=Math.sqrt(E),se=Math.sqrt(Re*Re+A*A),Z=ce.x-qe/Q,Oe=ce.y+fe/Q,ye=C.x-A/se,Ce=C.y+Re/se,Xe=((ye-Z)*A-(Ce-Oe)*Re)/(fe*A-qe*Re);ve=Z+fe*Xe-he.x,ue=Oe+qe*Xe-he.y;let P=ve*ve+ue*ue;if(P<=2)return new ne(ve,ue);Ne=Math.sqrt(P/2)}else{let Q=!1;fe>Number.EPSILON?Re>Number.EPSILON&&(Q=!0):fe<-Number.EPSILON?Re<-Number.EPSILON&&(Q=!0):Math.sign(qe)===Math.sign(A)&&(Q=!0),Q?(ve=-qe,ue=fe,Ne=Math.sqrt(E)):(ve=fe,ue=qe,Ne=Math.sqrt(E/2))}return new ne(ve/Ne,ue/Ne)}let ae=[];for(let he=0,ce=V.length,C=ce-1,ve=he+1;he<ce;he++,C++,ve++)C===ce&&(C=0),ve===ce&&(ve=0),ae[he]=W(V[he],V[C],V[ve]);let pe=[],we,Je=ae.concat();for(let he=0,ce=U.length;he<ce;he++){let C=U[he];we=[];for(let ve=0,ue=C.length,Ne=ue-1,fe=ve+1;ve<ue;ve++,Ne++,fe++)Ne===ue&&(Ne=0),fe===ue&&(fe=0),we[ve]=W(C[ve],C[Ne],C[fe]);pe.push(we),Je=Je.concat(we)}for(let he=0;he<g;he++){let ce=he/g,C=h*Math.cos(ce*Math.PI/2),ve=m*Math.sin(ce*Math.PI/2)+y;for(let ue=0,Ne=V.length;ue<Ne;ue++){let fe=j(V[ue],ae[ue],ve);me(fe.x,fe.y,-C)}for(let ue=0,Ne=U.length;ue<Ne;ue++){let fe=U[ue];we=pe[ue];for(let qe=0,Re=fe.length;qe<Re;qe++){let A=j(fe[qe],we[qe],ve);me(A.x,A.y,-C)}}}let ct=m+y;for(let he=0;he<F;he++){let ce=f?j(v[he],Je[he],ct):v[he];x?(R.copy(I.normals[0]).multiplyScalar(ce.x),T.copy(I.binormals[0]).multiplyScalar(ce.y),L.copy(_[0]).add(R).add(T),me(L.x,L.y,L.z)):me(ce.x,ce.y,0)}for(let he=1;he<=u;he++)for(let ce=0;ce<F;ce++){let C=f?j(v[ce],Je[ce],ct):v[ce];x?(R.copy(I.normals[he]).multiplyScalar(C.x),T.copy(I.binormals[he]).multiplyScalar(C.y),L.copy(_[he]).add(R).add(T),me(L.x,L.y,L.z)):me(C.x,C.y,d/u*he)}for(let he=g-1;he>=0;he--){let ce=he/g,C=h*Math.cos(ce*Math.PI/2),ve=m*Math.sin(ce*Math.PI/2)+y;for(let ue=0,Ne=V.length;ue<Ne;ue++){let fe=j(V[ue],ae[ue],ve);me(fe.x,fe.y,d+C)}for(let ue=0,Ne=U.length;ue<Ne;ue++){let fe=U[ue];we=pe[ue];for(let qe=0,Re=fe.length;qe<Re;qe++){let A=j(fe[qe],we[qe],ve);x?me(A.x,A.y+_[u-1].y,_[u-1].x+C):me(A.x,A.y,d+C)}}}ee(),ge();function ee(){let he=s.length/3;if(f){let ce=0,C=F*ce;for(let ve=0;ve<ie;ve++){let ue=H[ve];He(ue[2]+C,ue[1]+C,ue[0]+C)}ce=u+g*2,C=F*ce;for(let ve=0;ve<ie;ve++){let ue=H[ve];He(ue[0]+C,ue[1]+C,ue[2]+C)}}else{for(let ce=0;ce<ie;ce++){let C=H[ce];He(C[2],C[1],C[0])}for(let ce=0;ce<ie;ce++){let C=H[ce];He(C[0]+F*u,C[1]+F*u,C[2]+F*u)}}n.addGroup(he,s.length/3-he,0)}function ge(){let he=s.length/3,ce=0;Ue(V,ce),ce+=V.length;for(let C=0,ve=U.length;C<ve;C++){let ue=U[C];Ue(ue,ce),ce+=ue.length}n.addGroup(he,s.length/3-he,1)}function Ue(he,ce){let C=he.length;for(;--C>=0;){let ve=C,ue=C-1;ue<0&&(ue=he.length-1);for(let Ne=0,fe=u+g*2;Ne<fe;Ne++){let qe=F*Ne,Re=F*(Ne+1),A=ce+ve+qe,E=ce+ue+qe,X=ce+ue+Re,Q=ce+ve+Re;We(A,E,X,Q)}}}function me(he,ce,C){c.push(he),c.push(ce),c.push(C)}function He(he,ce,C){Ge(he),Ge(ce),Ge(C);let ve=s.length/3,ue=M.generateTopUV(n,s,ve-3,ve-2,ve-1);pt(ue[0]),pt(ue[1]),pt(ue[2])}function We(he,ce,C,ve){Ge(he),Ge(ce),Ge(ve),Ge(ce),Ge(C),Ge(ve);let ue=s.length/3,Ne=M.generateSideWallUV(n,s,ue-6,ue-3,ue-2,ue-1);pt(Ne[0]),pt(Ne[1]),pt(Ne[3]),pt(Ne[1]),pt(Ne[2]),pt(Ne[3])}function Ge(he){s.push(c[he*3+0]),s.push(c[he*3+1]),s.push(c[he*3+2])}function pt(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Qp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ja[s.type]().fromJSON(s)),new i(n,e.options)}},jp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new ne(r,o),new ne(a,c),new ne(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],d=e[n*3+2],f=e[s*3],h=e[s*3+1],m=e[s*3+2],y=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new ne(o,1-c),new ne(l,1-d),new ne(f,1-m),new ne(y,1-p)]:[new ne(a,1-c),new ne(u,1-d),new ne(h,1-m),new ne(g,1-p)]}};Uo=class i extends Ir{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ts=class i extends Ir{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Fs=class i extends Tt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=e/a,f=t/c,h=[],m=[],y=[],g=[];for(let p=0;p<u;p++){let M=p*f-o;for(let _=0;_<l;_++){let x=_*d-r;m.push(x,-M,0),y.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let _=M+l*p,x=M+l*(p+1),I=M+1+l*(p+1),T=M+1+l*p;h.push(_,x,T),h.push(x,I,T)}this.setIndex(h),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(y,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ns=class i extends Tt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],u=[],d=e,f=(t-e)/s,h=new w,m=new ne;for(let y=0;y<=s;y++){for(let g=0;g<=n;g++){let p=r+g/n*o;h.x=d*Math.cos(p),h.y=d*Math.sin(p),c.push(h.x,h.y,h.z),l.push(0,0,1),m.x=(h.x/t+1)/2,m.y=(h.y/t+1)/2,u.push(m.x,m.y)}d+=f}for(let y=0;y<s;y++){let g=y*(n+1);for(let p=0;p<n;p++){let M=p+g,_=M,x=M+n+1,I=M+n+2,T=M+1;a.push(_,x,T),a.push(x,I,T)}}this.setIndex(a),this.setAttribute("position",new st(c,3)),this.setAttribute("normal",new st(l,3)),this.setAttribute("uv",new st(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ht=class i extends Tt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],d=new w,f=new w,h=[],m=[],y=[],g=[];for(let p=0;p<=n;p++){let M=[],_=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let I=0;I<=t;I++){let T=I/t;d.x=-e*Math.cos(s+T*r)*Math.sin(o+_*a),d.y=e*Math.cos(o+_*a),d.z=e*Math.sin(s+T*r)*Math.sin(o+_*a),m.push(d.x,d.y,d.z),f.copy(d).normalize(),y.push(f.x,f.y,f.z),g.push(T+x,1-_),M.push(l++)}u.push(M)}for(let p=0;p<n;p++)for(let M=0;M<t;M++){let _=u[p][M+1],x=u[p][M],I=u[p+1][M],T=u[p+1][M+1];(p!==0||o>0)&&h.push(_,x,T),(p!==n-1||c<Math.PI)&&h.push(x,I,T)}this.setIndex(h),this.setAttribute("position",new st(m,3)),this.setAttribute("normal",new st(y,3)),this.setAttribute("uv",new st(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ft=class i extends Tt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],u=new w,d=new w,f=new w;for(let h=0;h<=n;h++)for(let m=0;m<=s;m++){let y=m/s*r,g=h/n*Math.PI*2;d.x=(e+t*Math.cos(g))*Math.cos(y),d.y=(e+t*Math.cos(g))*Math.sin(y),d.z=t*Math.sin(g),a.push(d.x,d.y,d.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),f.subVectors(d,u).normalize(),c.push(f.x,f.y,f.z),l.push(m/s),l.push(h/n)}for(let h=1;h<=n;h++)for(let m=1;m<=s;m++){let y=(s+1)*h+m-1,g=(s+1)*(h-1)+m-1,p=(s+1)*(h-1)+m,M=(s+1)*h+m;o.push(y,g,M),o.push(g,p,M)}this.setIndex(o),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Lr=class i extends Tt{constructor(e=new wo(new w(-1,-1,0),new w(-1,1,0),new w(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new w,c=new w,l=new ne,u=new w,d=[],f=[],h=[],m=[];y(),this.setIndex(m),this.setAttribute("position",new st(d,3)),this.setAttribute("normal",new st(f,3)),this.setAttribute("uv",new st(h,2));function y(){for(let _=0;_<t;_++)g(_);g(r===!1?t:0),M(),p()}function g(_){u=e.getPointAt(_/t,u);let x=o.normals[_],I=o.binormals[_];for(let T=0;T<=s;T++){let R=T/s*Math.PI*2,L=Math.sin(R),S=-Math.cos(R);c.x=S*x.x+L*I.x,c.y=S*x.y+L*I.y,c.z=S*x.z+L*I.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=u.x+n*c.x,a.y=u.y+n*c.y,a.z=u.z+n*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let x=1;x<=s;x++){let I=(s+1)*(_-1)+(x-1),T=(s+1)*_+(x-1),R=(s+1)*_+x,L=(s+1)*(_-1)+x;m.push(I,T,L),m.push(T,R,L)}}function M(){for(let _=0;_<=t;_++)for(let x=0;x<=s;x++)l.x=_/t,l.y=x/s,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ja[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},No=class extends Tt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new w,r=new w;if(e.index!==null){let o=e.attributes.position,a=e.index,c=e.groups;c.length===0&&(c=[{start:0,count:a.count,materialIndex:0}]);for(let l=0,u=c.length;l<u;++l){let d=c[l],f=d.start,h=d.count;for(let m=f,y=f+h;m<y;m+=3)for(let g=0;g<3;g++){let p=a.getX(m+g),M=a.getX(m+(g+1)%3);s.fromBufferAttribute(o,p),r.fromBufferAttribute(o,M),ku(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,c=o.count/3;a<c;a++)for(let l=0;l<3;l++){let u=3*a+l,d=3*a+(l+1)%3;s.fromBufferAttribute(o,u),r.fromBufferAttribute(o,d),ku(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new st(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};Ke=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Me(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Me(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Eh,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bs=class extends Ke{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ne(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ot(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Me(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Me(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Me(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ec=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tc=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Oo=class extends zn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};Hs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nc=class extends Hs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zl,endingEnd:Zl}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $l:r=e,a=2*t-n;break;case Kl:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case $l:o=e,c=2*n-t;break;case Kl:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,m=(n-t)/(s-t),y=m*m,g=y*m,p=-f*g+2*f*y-f*m,M=(1+f)*g+(-1.5-2*f)*y+(-.5+f)*m+1,_=(-1-h)*g+(1.5+h)*y+.5*m,x=h*g-h*y;for(let I=0;I!==a;++I)r[I]=p*o[u+I]+M*o[l+I]+_*o[c+I]+x*o[d+I];return r}},ic=class extends Hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),d=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*u;return r}},sc=class extends Hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ua(t,this.TimeBufferType),this.values=Ua(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ua(e.times,Array),values:Ua(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ao:t=this.InterpolantFactoryMethodDiscrete;break;case Ha:t=this.InterpolantFactoryMethodLinear;break;case Na:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ao;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return Na}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&em(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Na,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let d=a*n,f=d-n,h=d+n;for(let m=0;m!==n;++m){let y=t[d+m];if(y!==t[f+m]||y!==t[h+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let h=0;h!==n;++h)t[f+h]=t[d+h]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};qn.prototype.TimeBufferType=Float32Array;qn.prototype.ValueBufferType=Float32Array;qn.prototype.DefaultInterpolation=Ha;is=class extends qn{constructor(e,t,n){super(e,t,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=ao;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;rc=class extends qn{};rc.prototype.ValueTypeName="color";oc=class extends qn{};oc.prototype.ValueTypeName="number";ac=class extends Hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)bn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Fo=class extends qn{InterpolantFactoryMethodLinear(e){return new ac(this.times,this.values,this.getValueSize(),e)}};Fo.prototype.ValueTypeName="quaternion";Fo.prototype.InterpolantFactoryMethodSmooth=void 0;ss=class extends qn{constructor(e,t,n){super(e,t,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=ao;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;cc=class extends qn{};cc.prototype.ValueTypeName="vector";lc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){let h=l[d],m=l[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return m}return null}}},Gd=new lc,hc=class{constructor(e){this.manager=e!==void 0?e:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};hc.DEFAULT_MATERIAL_NAME="__DEFAULT";Dr=class extends jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Me(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Bo=class extends Dr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Me(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Yl=new bt,Gu=new w,Vu=new w,uc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Gu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gu),Vu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vu),t.updateMatrixWorld(),Yl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wu=new bt,io=new w,ql=new w,nh=class extends uc{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ne(4,2),this._viewportCount=6,this._viewports=[new It(2,1,1,1),new It(0,1,1,1),new It(3,1,1,1),new It(1,1,1,1),new It(3,0,1,1),new It(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),io.setFromMatrixPosition(e.matrixWorld),n.position.copy(io),ql.copy(n.position),ql.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ql),n.updateMatrixWorld(),s.makeTranslation(-io.x,-io.y,-io.z),Wu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wu)}},_n=class extends Dr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ho=class extends mo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ih=class extends uc{constructor(){super(new Ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Dr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(jt.DEFAULT_UP),this.updateMatrix(),this.target=new jt,this.shadow=new ih}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},dc=class extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}},Ch="\\[\\]\\.:\\/",tm=new RegExp("["+Ch+"]","g"),Ih="[^"+Ch+"]",nm="[^"+Ch.replace("\\.","")+"]",im=/((?:WC+[\/:])*)/.source.replace("WC",Ih),sm=/(WCOD+)?/.source.replace("WCOD",nm),rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ih),om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ih),am=new RegExp("^"+im+sm+rm+om+"$"),cm=["material","materials","bones","map"],sh=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tm,"")}static parseTrackName(e){let t=am.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=sh;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];Mx=new Float32Array(1),Xu=new bt,zo=class{constructor(e,t,n=0,s=1/0){this.ray=new Oi(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new br,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xu),this}intersectObject(e,t=!0,n=[]){return rh(e,this,n,t),n.sort(Yu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)rh(e[s],this,n,t);return n.sort(Yu),n}};Ur=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ot(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(ot(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},ko=class extends pi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"174"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="174")});function ff(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function um(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=i.SHORT;else if(l instanceof Uint32Array)h=i.UNSIGNED_INT;else if(l instanceof Int32Array)h=i.INT;else if(l instanceof Int8Array)h=i.BYTE;else if(l instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((h,m)=>h.start-m.start);let f=0;for(let h=1;h<d.length;h++){let m=d[f],y=d[h];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++f,d[f]=y)}d.length=f+1;for(let h=0,m=d.length;h<m;h++){let y=d[h];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}function Yg(i,e,t,n,s,r,o){let a=new Me(0),c=r===!0?0:1,l,u,d=null,f=0,h=null;function m(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function y(_){let x=!1,I=m(_);I===null?p(a,c):I&&I.isColor&&(p(I,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,x){let I=m(x);I&&(I.isCubeTexture||I.mapping===Go)?(u===void 0&&(u=new Ee(new Se(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Ws(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,R,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Xs.copy(x.backgroundRotation),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),u.material.uniforms.envMap.value=I,u.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(Xs)),u.material.toneMapped=Mt.getTransfer(I.colorSpace)!==Pt,(d!==I||f!==I.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,d=I,f=I.version,h=i.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new Ee(new Fs(2,2),new ci({name:"BackgroundMaterial",uniforms:Ws(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(I.colorSpace)!==Pt,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(d!==I||f!==I.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,d=I,f=I.version,h=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,x){_.getRGB(sl,Ah(i)),n.buffers.color.setClear(sl.r,sl.g,sl.b,x,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:y,addToRenderList:g,dispose:M}}function qg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,U,G,H,V){let j=!1,F=d(H,G,U);r!==F&&(r=F,l(r.object)),j=h(v,H,G,V),j&&m(v,H,G,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,x(v,U,G,H),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function u(v){return i.deleteVertexArray(v)}function d(v,U,G){let H=G.wireframe===!0,V=n[v.id];V===void 0&&(V={},n[v.id]=V);let j=V[U.id];j===void 0&&(j={},V[U.id]=j);let F=j[H];return F===void 0&&(F=f(c()),j[H]=F),F}function f(v){let U=[],G=[],H=[];for(let V=0;V<t;V++)U[V]=0,G[V]=0,H[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:H,object:v,attributes:{},index:null}}function h(v,U,G,H){let V=r.attributes,j=U.attributes,F=0,ie=G.getAttributes();for(let W in ie)if(ie[W].location>=0){let pe=V[W],we=j[W];if(we===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(we=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(we=v.instanceColor)),pe===void 0||pe.attribute!==we||we&&pe.data!==we.data)return!0;F++}return r.attributesNum!==F||r.index!==H}function m(v,U,G,H){let V={},j=U.attributes,F=0,ie=G.getAttributes();for(let W in ie)if(ie[W].location>=0){let pe=j[W];pe===void 0&&(W==="instanceMatrix"&&v.instanceMatrix&&(pe=v.instanceMatrix),W==="instanceColor"&&v.instanceColor&&(pe=v.instanceColor));let we={};we.attribute=pe,pe&&pe.data&&(we.data=pe.data),V[W]=we,F++}r.attributes=V,r.attributesNum=F,r.index=H}function y(){let v=r.newAttributes;for(let U=0,G=v.length;U<G;U++)v[U]=0}function g(v){p(v,0)}function p(v,U){let G=r.newAttributes,H=r.enabledAttributes,V=r.attributeDivisors;G[v]=1,H[v]===0&&(i.enableVertexAttribArray(v),H[v]=1),V[v]!==U&&(i.vertexAttribDivisor(v,U),V[v]=U)}function M(){let v=r.newAttributes,U=r.enabledAttributes;for(let G=0,H=U.length;G<H;G++)U[G]!==v[G]&&(i.disableVertexAttribArray(G),U[G]=0)}function _(v,U,G,H,V,j,F){F===!0?i.vertexAttribIPointer(v,U,G,V,j):i.vertexAttribPointer(v,U,G,H,V,j)}function x(v,U,G,H){y();let V=H.attributes,j=G.getAttributes(),F=U.defaultAttributeValues;for(let ie in j){let W=j[ie];if(W.location>=0){let ae=V[ie];if(ae===void 0&&(ie==="instanceMatrix"&&v.instanceMatrix&&(ae=v.instanceMatrix),ie==="instanceColor"&&v.instanceColor&&(ae=v.instanceColor)),ae!==void 0){let pe=ae.normalized,we=ae.itemSize,Je=e.get(ae);if(Je===void 0)continue;let ct=Je.buffer,ee=Je.type,ge=Je.bytesPerElement,Ue=ee===i.INT||ee===i.UNSIGNED_INT||ae.gpuType===Tc;if(ae.isInterleavedBufferAttribute){let me=ae.data,He=me.stride,We=ae.offset;if(me.isInstancedInterleavedBuffer){for(let Ge=0;Ge<W.locationSize;Ge++)p(W.location+Ge,me.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Ge=0;Ge<W.locationSize;Ge++)g(W.location+Ge);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let Ge=0;Ge<W.locationSize;Ge++)_(W.location+Ge,we/W.locationSize,ee,pe,He*ge,(We+we/W.locationSize*Ge)*ge,Ue)}else{if(ae.isInstancedBufferAttribute){for(let me=0;me<W.locationSize;me++)p(W.location+me,ae.meshPerAttribute);v.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let me=0;me<W.locationSize;me++)g(W.location+me);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let me=0;me<W.locationSize;me++)_(W.location+me,we/W.locationSize,ee,pe,we*ge,we/W.locationSize*me*ge,Ue)}}else if(F!==void 0){let pe=F[ie];if(pe!==void 0)switch(pe.length){case 2:i.vertexAttrib2fv(W.location,pe);break;case 3:i.vertexAttrib3fv(W.location,pe);break;case 4:i.vertexAttrib4fv(W.location,pe);break;default:i.vertexAttrib1fv(W.location,pe)}}}}M()}function I(){L();for(let v in n){let U=n[v];for(let G in U){let H=U[G];for(let V in H)u(H[V].object),delete H[V];delete U[G]}delete n[v]}}function T(v){if(n[v.id]===void 0)return;let U=n[v.id];for(let G in U){let H=U[G];for(let V in H)u(H[V].object),delete H[V];delete U[G]}delete n[v.id]}function R(v){for(let U in n){let G=n[U];if(G[v.id]===void 0)continue;let H=G[v.id];for(let V in H)u(H[V].object),delete H[V];delete G[v.id]}}function L(){S(),o=!0,r!==s&&(r=s,l(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:I,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function Zg(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),t.update(u,n,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let h=0;for(let m=0;m<d;m++)h+=u[m];t.update(h,n,1)}function c(l,u,d,f){if(d===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<l.length;m++)o(l[m],u[m],f[m]);else{h.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,d);let m=0;for(let y=0;y<d;y++)m+=u[y]*f[y];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function $g(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(R){return!(R!==In&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let L=R===Fr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==vi&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Mi&&!L)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:h,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:I,maxSamples:T}}function Kg(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Xn,a=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||n!==0||s;return s=f,n=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){let m=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||m===null||m.length===0||r&&!g)r?u(null):l();else{let M=r?0:n,_=M*4,x=p.clippingState||null;c.value=x,x=u(m,f,_,h);for(let I=0;I!==_;++I)x[I]=t[I];p.clippingState=x,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,h,m){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=c.value,m!==!0||g===null){let p=h+y*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,x=h;_!==y;++_,x+=4)o.copy(d[_]).applyMatrix4(M,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function Jg(i){let e=new WeakMap;function t(o,a){return a===Ec?o.mapping=ks:a===Sc&&(o.mapping=Gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ec||a===Sc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Xa(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}function Qg(i){let e=[],t=[],n=[],s=i,r=i-Hr+1+Vd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-Hr?c=Vd[o-i+Hr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,m=6,y=3,g=2,p=1,M=new Float32Array(y*m*h),_=new Float32Array(g*m*h),x=new Float32Array(p*m*h);for(let T=0;T<h;T++){let R=T%3*2/3-1,L=T>2?0:-1,S=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];M.set(S,y*m*T),_.set(f,g*m*T);let v=[T,T,T,T,T,T];x.set(v,p*m*T)}let I=new Tt;I.setAttribute("position",new on(M,y)),I.setAttribute("uv",new on(_,g)),I.setAttribute("faceIndex",new on(x,p)),e.push(I),s>Hr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Yd(i,e,t){let n=new mi(i,e,t);return n.texture.mapping=Go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rl(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ey(i,e,t){let n=new Float32Array(Zs),s=new w(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:Zs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qh(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function qd(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qh(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function Zd(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function qh(){return`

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
	`}function ty(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ec||c===Sc,u=c===ks||c===Gs;if(l||u){let d=e.get(a),f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new al(i)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{let h=a.image;return l&&h&&h.height>0||u&&h&&s(h)?(t===null&&(t=new al(i)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ny(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ls("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function iy(i,e,t,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete s[f.id];let h=r.get(f);h&&(e.remove(h),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(d){let f=d.attributes;for(let h in f)e.update(f[h],i.ARRAY_BUFFER)}function l(d){let f=[],h=d.index,m=d.attributes.position,y=0;if(h!==null){let M=h.array;y=h.version;for(let _=0,x=M.length;_<x;_+=3){let I=M[_+0],T=M[_+1],R=M[_+2];f.push(I,T,T,R,R,I)}}else if(m!==void 0){let M=m.array;y=m.version;for(let _=0,x=M.length/3-1;_<x;_+=3){let I=_+0,T=_+1,R=_+2;f.push(I,T,T,R,R,I)}}else return;let g=new(wh(f)?po:fo)(f,1);g.version=y;let p=r.get(d);p&&e.remove(p),r.set(d,g)}function u(d){let f=r.get(d);if(f){let h=d.index;h!==null&&f.version<h.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function sy(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,h){i.drawElements(n,h,r,f*o),t.update(h,n,1)}function l(f,h,m){m!==0&&(i.drawElementsInstanced(n,h,r,f*o,m),t.update(h,n,m))}function u(f,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=h[p];t.update(g,n,1)}function d(f,h,m,y){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,h[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(n,h,0,r,f,0,y,0,m);let p=0;for(let M=0;M<m;M++)p+=h[M]*y[M];t.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function ry(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function oy(i,e,t){let n=new WeakMap,s=new It;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let S=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let h=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;h===!0&&(_=1),m===!0&&(_=2),y===!0&&(_=3);let x=a.attributes.position.count*_,I=1;x>e.maxTextureSize&&(I=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let T=new Float32Array(x*I*4*d),R=new uo(T,x,I,d);R.type=Mi,R.needsUpdate=!0;let L=_*4;for(let v=0;v<d;v++){let U=g[v],G=p[v],H=M[v],V=x*I*4*v;for(let j=0;j<U.count;j++){let F=j*L;h===!0&&(s.fromBufferAttribute(U,j),T[V+F+0]=s.x,T[V+F+1]=s.y,T[V+F+2]=s.z,T[V+F+3]=0),m===!0&&(s.fromBufferAttribute(G,j),T[V+F+4]=s.x,T[V+F+5]=s.y,T[V+F+6]=s.z,T[V+F+7]=0),y===!0&&(s.fromBufferAttribute(H,j),T[V+F+8]=s.x,T[V+F+9]=s.y,T[V+F+10]=s.z,T[V+F+11]=H.itemSize===4?s.w:1)}}f={count:d,texture:R,size:new ne(x,I)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let h=0;for(let y=0;y<l.length;y++)h+=l[y];let m=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ay(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}function kr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Kd[s];if(r===void 0&&(r=new Float32Array(s),Kd[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function en(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ll(i,e){let t=Jd[e];t===void 0&&(t=new Int32Array(e),Jd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function cy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),en(t,e)}}function hy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),en(t,e)}}function uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),en(t,e)}}function dy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;ef.set(n),i.uniformMatrix2fv(this.addr,!1,ef),en(t,n)}}function fy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;Qd.set(n),i.uniformMatrix3fv(this.addr,!1,Qd),en(t,n)}}function py(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,n))return;jd.set(n),i.uniformMatrix4fv(this.addr,!1,jd),en(t,n)}}function my(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),en(t,e)}}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),en(t,e)}}function _y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),en(t,e)}}function xy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),en(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),en(t,e)}}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),en(t,e)}}function Sy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?($d.compareFunction=Sh,r=$d):r=pf,t.setTexture2D(e||r,s)}function by(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||gf,s)}function Ty(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||yf,s)}function wy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||mf,s)}function Ay(i){switch(i){case 5126:return cy;case 35664:return ly;case 35665:return hy;case 35666:return uy;case 35674:return dy;case 35675:return fy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return yy;case 35669:case 35673:return _y;case 5125:return xy;case 36294:return vy;case 36295:return My;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return by;case 35680:case 36300:case 36308:case 36293:return Ty;case 36289:case 36303:case 36311:case 36292:return wy}}function Ry(i,e){i.uniform1fv(this.addr,e)}function Cy(i,e){let t=kr(e,this.size,2);i.uniform2fv(this.addr,t)}function Iy(i,e){let t=kr(e,this.size,3);i.uniform3fv(this.addr,t)}function Py(i,e){let t=kr(e,this.size,4);i.uniform4fv(this.addr,t)}function Ly(i,e){let t=kr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Dy(i,e){let t=kr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Uy(i,e){let t=kr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ny(i,e){i.uniform1iv(this.addr,e)}function Oy(i,e){i.uniform2iv(this.addr,e)}function Fy(i,e){i.uniform3iv(this.addr,e)}function By(i,e){i.uniform4iv(this.addr,e)}function Hy(i,e){i.uniform1uiv(this.addr,e)}function zy(i,e){i.uniform2uiv(this.addr,e)}function ky(i,e){i.uniform3uiv(this.addr,e)}function Gy(i,e){i.uniform4uiv(this.addr,e)}function Vy(i,e,t){let n=this.cache,s=e.length,r=ll(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||pf,r[o])}function Wy(i,e,t){let n=this.cache,s=e.length,r=ll(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||gf,r[o])}function Xy(i,e,t){let n=this.cache,s=e.length,r=ll(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||yf,r[o])}function Yy(i,e,t){let n=this.cache,s=e.length,r=ll(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||mf,r[o])}function qy(i){switch(i){case 5126:return Ry;case 35664:return Cy;case 35665:return Iy;case 35666:return Py;case 35674:return Ly;case 35675:return Dy;case 35676:return Uy;case 5124:case 35670:return Ny;case 35667:case 35671:return Oy;case 35668:case 35672:return Fy;case 35669:case 35673:return By;case 5125:return Hy;case 36294:return zy;case 36295:return ky;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return Yy}}function tf(i,e){i.seq.push(e),i.map[e.id]=e}function Zy(i,e,t){let n=i.name,s=n.length;for(Bh.lastIndex=0;;){let r=Bh.exec(n),o=Bh.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){tf(t,l===void 0?new Hh(a,i,e):new zh(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new kh(a),tf(t,d)),t=d}}}function nf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function Jy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function jy(i){Mt._getMatrix(sf,Mt.workingColorSpace,i);let e=`mat3( ${sf.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case co:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Jy(i.getShaderSource(e),o)}else return s}function Qy(i,e){let t=jy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function e_(i,e){let t;switch(e){case md:t="Linear";break;case gd:t="Reinhard";break;case yd:t="Cineon";break;case Mc:t="ACESFilmic";break;case xd:t="AgX";break;case vd:t="Neutral";break;case _d:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function t_(){Mt.getLuminanceCoefficients(ol);let i=ol.x.toFixed(4),e=ol.y.toFixed(4),t=ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($o).join(`
`)}function i_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function s_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $o(i){return i!==""}function of(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function af(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Gh(i){return i.replace(r_,a_)}function a_(i,e){let t=lt[e];if(t===void 0){let n=o_.get(e);if(n!==void 0)t=lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Gh(t)}function cf(i){return i.replace(c_,l_)}function l_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lf(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function h_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ah?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===fc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function u_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ks:case Gs:e="ENVMAP_TYPE_CUBE";break;case Go:e="ENVMAP_TYPE_CUBE_UV";break}return e}function d_(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Gs&&(e="ENVMAP_MODE_REFRACTION"),e}function f_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case hh:e="ENVMAP_BLENDING_MULTIPLY";break;case fd:e="ENVMAP_BLENDING_MIX";break;case pd:e="ENVMAP_BLENDING_ADD";break}return e}function p_(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function m_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=h_(t),l=u_(t),u=d_(t),d=f_(t),f=p_(t),h=n_(t),m=i_(r),y=s.createProgram(),g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($o).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter($o).join(`
`),p.length>0&&(p+=`
`)):(g=[lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($o).join(`
`),p=[lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zi?"#define TONE_MAPPING":"",t.toneMapping!==zi?lt.tonemapping_pars_fragment:"",t.toneMapping!==zi?e_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",lt.colorspace_pars_fragment,Qy("linearToOutputTexel",t.outputColorSpace),t_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($o).join(`
`)),o=Gh(o),o=of(o,t),o=af(o,t),a=Gh(a),a=of(a,t),a=af(a,t),o=cf(o),a=cf(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=M+g+o,x=M+p+a,I=nf(s,s.VERTEX_SHADER,_),T=nf(s,s.FRAGMENT_SHADER,x);s.attachShader(y,I),s.attachShader(y,T),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function R(U){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(y).trim(),H=s.getShaderInfoLog(I).trim(),V=s.getShaderInfoLog(T).trim(),j=!0,F=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,I,T);else{let ie=rf(s,I,"vertex"),W=rf(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+G+`
`+ie+`
`+W)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(H===""||V==="")&&(F=!1);F&&(U.diagnostics={runnable:j,programLog:G,vertexShader:{log:H,prefix:g},fragmentShader:{log:V,prefix:p}})}s.deleteShader(I),s.deleteShader(T),L=new zr(s,y),S=s_(s,y)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(y,$y)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ky++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=T,this}function y_(i,e,t,n,s,r,o){let a=new br,c=new Vh,l=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,h=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,v,U,G,H){let V=G.fog,j=H.geometry,F=S.isMeshStandardMaterial?G.environment:null,ie=(S.isMeshStandardMaterial?t:e).get(S.envMap||F),W=ie&&ie.mapping===Go?ie.image.height:null,ae=m[S.type];S.precision!==null&&(h=s.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));let pe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,we=pe!==void 0?pe.length:0,Je=0;j.morphAttributes.position!==void 0&&(Je=1),j.morphAttributes.normal!==void 0&&(Je=2),j.morphAttributes.color!==void 0&&(Je=3);let ct,ee,ge,Ue;if(ae){let xt=Ei[ae];ct=xt.vertexShader,ee=xt.fragmentShader}else ct=S.vertexShader,ee=S.fragmentShader,c.update(S),ge=c.getVertexShaderID(S),Ue=c.getFragmentShaderID(S);let me=i.getRenderTarget(),He=i.state.buffers.depth.getReversed(),We=H.isInstancedMesh===!0,Ge=H.isBatchedMesh===!0,pt=!!S.map,he=!!S.matcap,ce=!!ie,C=!!S.aoMap,ve=!!S.lightMap,ue=!!S.bumpMap,Ne=!!S.normalMap,fe=!!S.displacementMap,qe=!!S.emissiveMap,Re=!!S.metalnessMap,A=!!S.roughnessMap,E=S.anisotropy>0,X=S.clearcoat>0,Q=S.dispersion>0,se=S.iridescence>0,Z=S.sheen>0,Oe=S.transmission>0,ye=E&&!!S.anisotropyMap,Ce=X&&!!S.clearcoatMap,Xe=X&&!!S.clearcoatNormalMap,P=X&&!!S.clearcoatRoughnessMap,K=se&&!!S.iridescenceMap,_e=se&&!!S.iridescenceThicknessMap,be=Z&&!!S.sheenColorMap,Te=Z&&!!S.sheenRoughnessMap,je=!!S.specularMap,it=!!S.specularColorMap,Et=!!S.specularIntensityMap,B=Oe&&!!S.transmissionMap,Ae=Oe&&!!S.thicknessMap,J=!!S.gradientMap,re=!!S.alphaMap,Le=S.alphaTest>0,Ie=!!S.alphaHash,nt=!!S.extensions,_t=zi;S.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(_t=i.toneMapping);let wt={shaderID:ae,shaderType:S.type,shaderName:S.name,vertexShader:ct,fragmentShader:ee,defines:S.defines,customVertexShaderID:ge,customFragmentShaderID:Ue,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:Ge,batchingColor:Ge&&H._colorsTexture!==null,instancing:We,instancingColor:We&&H.instanceColor!==null,instancingMorph:We&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:me===null?i.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Ps,alphaToCoverage:!!S.alphaToCoverage,map:pt,matcap:he,envMap:ce,envMapMode:ce&&ie.mapping,envMapCubeUVHeight:W,aoMap:C,lightMap:ve,bumpMap:ue,normalMap:Ne,displacementMap:f&&fe,emissiveMap:qe,normalMapObjectSpace:Ne&&S.normalMapType===bd,normalMapTangentSpace:Ne&&S.normalMapType===Eh,metalnessMap:Re,roughnessMap:A,anisotropy:E,anisotropyMap:ye,clearcoat:X,clearcoatMap:Ce,clearcoatNormalMap:Xe,clearcoatRoughnessMap:P,dispersion:Q,iridescence:se,iridescenceMap:K,iridescenceThicknessMap:_e,sheen:Z,sheenColorMap:be,sheenRoughnessMap:Te,specularMap:je,specularColorMap:it,specularIntensityMap:Et,transmission:Oe,transmissionMap:B,thicknessMap:Ae,gradientMap:J,opaque:S.transparent===!1&&S.blending===Ui&&S.alphaToCoverage===!1,alphaMap:re,alphaTest:Le,alphaHash:Ie,combine:S.combine,mapUv:pt&&y(S.map.channel),aoMapUv:C&&y(S.aoMap.channel),lightMapUv:ve&&y(S.lightMap.channel),bumpMapUv:ue&&y(S.bumpMap.channel),normalMapUv:Ne&&y(S.normalMap.channel),displacementMapUv:fe&&y(S.displacementMap.channel),emissiveMapUv:qe&&y(S.emissiveMap.channel),metalnessMapUv:Re&&y(S.metalnessMap.channel),roughnessMapUv:A&&y(S.roughnessMap.channel),anisotropyMapUv:ye&&y(S.anisotropyMap.channel),clearcoatMapUv:Ce&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:P&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:be&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:Te&&y(S.sheenRoughnessMap.channel),specularMapUv:je&&y(S.specularMap.channel),specularColorMapUv:it&&y(S.specularColorMap.channel),specularIntensityMapUv:Et&&y(S.specularIntensityMap.channel),transmissionMapUv:B&&y(S.transmissionMap.channel),thicknessMapUv:Ae&&y(S.thicknessMap.channel),alphaMapUv:re&&y(S.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Ne||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!j.attributes.uv&&(pt||re),fog:!!V,useFog:S.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:He,skinning:H.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Je,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:_t,decodeVideoTexture:pt&&S.map.isVideoTexture===!0&&Mt.getTransfer(S.map.colorSpace)===Pt,decodeVideoTextureEmissive:qe&&S.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(S.emissiveMap.colorSpace)===Pt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===wn,flipSided:S.side===Tn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:nt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&S.extensions.multiDraw===!0||Ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function p(S){let v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(let U in S.defines)v.push(U),v.push(S.defines[U]);return S.isRawShaderMaterial===!1&&(M(v,S),_(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function M(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function _(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let v=m[S.type],U;if(v){let G=Ei[v];U=Fd.clone(G.uniforms)}else U=S.uniforms;return U}function I(S,v){let U;for(let G=0,H=u.length;G<H;G++){let V=u[G];if(V.cacheKey===v){U=V,++U.usedTimes;break}}return U===void 0&&(U=new m_(i,v,S,r),u.push(U)),U}function T(S){if(--S.usedTimes===0){let v=u.indexOf(S);u[v]=u[u.length-1],u.pop(),S.destroy()}}function R(S){c.remove(S)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:I,releaseProgram:T,releaseShaderCache:R,programs:u,dispose:L}}function __(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function x_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function hf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function uf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d,f,h,m,y,g){let p=i[e];return p===void 0?(p={id:d.id,object:d,geometry:f,material:h,groupOrder:m,renderOrder:d.renderOrder,z:y,group:g},i[e]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=h,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=y,p.group=g),e++,p}function a(d,f,h,m,y,g){let p=o(d,f,h,m,y,g);h.transmission>0?n.push(p):h.transparent===!0?s.push(p):t.push(p)}function c(d,f,h,m,y,g){let p=o(d,f,h,m,y,g);h.transmission>0?n.unshift(p):h.transparent===!0?s.unshift(p):t.unshift(p)}function l(d,f){t.length>1&&t.sort(d||x_),n.length>1&&n.sort(f||hf),s.length>1&&s.sort(f||hf)}function u(){for(let d=e,f=i.length;d<f;d++){let h=i[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function v_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new uf,i.set(n,[o])):s>=r.length?(o=new uf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function M_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new w,color:new Me};break;case"SpotLight":t={position:new w,direction:new w,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new w,color:new Me,distance:0,decay:0};break;case"HemisphereLight":t={direction:new w,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":t={color:new Me,position:new w,halfWidth:new w,halfHeight:new w};break}return i[e.id]=t,t}}}function E_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function b_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function T_(i){let e=new M_,t=E_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new w);let s=new w,r=new bt,o=new bt;function a(l){let u=0,d=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let h=0,m=0,y=0,g=0,p=0,M=0,_=0,x=0,I=0,T=0,R=0;l.sort(b_);for(let S=0,v=l.length;S<v;S++){let U=l[S],G=U.color,H=U.intensity,V=U.distance,j=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=G.r*H,d+=G.g*H,f+=G.b*H;else if(U.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(U.sh.coefficients[F],H);R++}else if(U.isDirectionalLight){let F=e.get(U);if(F.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let ie=U.shadow,W=t.get(U);W.shadowIntensity=ie.intensity,W.shadowBias=ie.bias,W.shadowNormalBias=ie.normalBias,W.shadowRadius=ie.radius,W.shadowMapSize=ie.mapSize,n.directionalShadow[h]=W,n.directionalShadowMap[h]=j,n.directionalShadowMatrix[h]=U.shadow.matrix,M++}n.directional[h]=F,h++}else if(U.isSpotLight){let F=e.get(U);F.position.setFromMatrixPosition(U.matrixWorld),F.color.copy(G).multiplyScalar(H),F.distance=V,F.coneCos=Math.cos(U.angle),F.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),F.decay=U.decay,n.spot[y]=F;let ie=U.shadow;if(U.map&&(n.spotLightMap[I]=U.map,I++,ie.updateMatrices(U),U.castShadow&&T++),n.spotLightMatrix[y]=ie.matrix,U.castShadow){let W=t.get(U);W.shadowIntensity=ie.intensity,W.shadowBias=ie.bias,W.shadowNormalBias=ie.normalBias,W.shadowRadius=ie.radius,W.shadowMapSize=ie.mapSize,n.spotShadow[y]=W,n.spotShadowMap[y]=j,x++}y++}else if(U.isRectAreaLight){let F=e.get(U);F.color.copy(G).multiplyScalar(H),F.halfWidth.set(U.width*.5,0,0),F.halfHeight.set(0,U.height*.5,0),n.rectArea[g]=F,g++}else if(U.isPointLight){let F=e.get(U);if(F.color.copy(U.color).multiplyScalar(U.intensity),F.distance=U.distance,F.decay=U.decay,U.castShadow){let ie=U.shadow,W=t.get(U);W.shadowIntensity=ie.intensity,W.shadowBias=ie.bias,W.shadowNormalBias=ie.normalBias,W.shadowRadius=ie.radius,W.shadowMapSize=ie.mapSize,W.shadowCameraNear=ie.camera.near,W.shadowCameraFar=ie.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=j,n.pointShadowMatrix[m]=U.shadow.matrix,_++}n.point[m]=F,m++}else if(U.isHemisphereLight){let F=e.get(U);F.skyColor.copy(U.color).multiplyScalar(H),F.groundColor.copy(U.groundColor).multiplyScalar(H),n.hemi[p]=F,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==h||L.pointLength!==m||L.spotLength!==y||L.rectAreaLength!==g||L.hemiLength!==p||L.numDirectionalShadows!==M||L.numPointShadows!==_||L.numSpotShadows!==x||L.numSpotMaps!==I||L.numLightProbes!==R)&&(n.directional.length=h,n.spot.length=y,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+I-T,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,L.directionalLength=h,L.pointLength=m,L.spotLength=y,L.rectAreaLength=g,L.hemiLength=p,L.numDirectionalShadows=M,L.numPointShadows=_,L.numSpotShadows=x,L.numSpotMaps=I,L.numLightProbes=R,n.version=S_++)}function c(l,u){let d=0,f=0,h=0,m=0,y=0,g=u.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let _=l[p];if(_.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),d++}else if(_.isSpotLight){let x=n.spot[h];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),h++}else if(_.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(_.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let x=n.hemi[y];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(g),y++}}}return{setup:a,setupView:c,state:n}}function df(i){let e=new T_(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function w_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new df(i),e.set(s,[a])):r>=o.length?(a=new df(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function C_(i,e,t){let n=new Ar,s=new ne,r=new ne,o=new It,a=new ec({depthPacking:Sd}),c=new tc,l={},u=t.maxTextureSize,d={[si]:Tn,[Tn]:si,[wn]:wn},f=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:A_,fragmentShader:R_}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let m=new Tt;m.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ee(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ah;let p=this.type;this.render=function(T,R,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;let S=i.getRenderTarget(),v=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Hi),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let H=p!==xi&&this.type===xi,V=p===xi&&this.type!==xi;for(let j=0,F=T.length;j<F;j++){let ie=T[j],W=ie.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ae=W.getFrameExtents();if(s.multiply(ae),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ae.x),s.x=r.x*ae.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ae.y),s.y=r.y*ae.y,W.mapSize.y=r.y)),W.map===null||H===!0||V===!0){let we=this.type!==xi?{minFilter:Cn,magFilter:Cn}:{};W.map!==null&&W.map.dispose(),W.map=new mi(s.x,s.y,we),W.map.texture.name=ie.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let pe=W.getViewportCount();for(let we=0;we<pe;we++){let Je=W.getViewport(we);o.set(r.x*Je.x,r.y*Je.y,r.x*Je.z,r.y*Je.w),G.viewport(o),W.updateMatrices(ie,we),n=W.getFrustum(),x(R,L,W.camera,ie,this.type)}W.isPointLightShadow!==!0&&this.type===xi&&M(W,L),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,v,U)};function M(T,R){let L=e.update(y);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,h.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new mi(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,L,f,y,null),h.uniforms.shadow_pass.value=T.mapPass.texture,h.uniforms.resolution.value=T.mapSize,h.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,L,h,y,null)}function _(T,R,L,S){let v=null,U=L.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)v=U;else if(v=L.isPointLight===!0?c:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let G=v.uuid,H=R.uuid,V=l[G];V===void 0&&(V={},l[G]=V);let j=V[H];j===void 0&&(j=v.clone(),V[H]=j,R.addEventListener("dispose",I)),v=j}if(v.visible=R.visible,v.wireframe=R.wireframe,S===xi?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:d[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let G=i.properties.get(v);G.light=L}return v}function x(T,R,L,S,v){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&v===xi)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,T.matrixWorld);let H=e.update(T),V=T.material;if(Array.isArray(V)){let j=H.groups;for(let F=0,ie=j.length;F<ie;F++){let W=j[F],ae=V[W.materialIndex];if(ae&&ae.visible){let pe=_(T,ae,S,v);T.onBeforeShadow(i,T,R,L,H,pe,W),i.renderBufferDirect(L,null,H,pe,T,W),T.onAfterShadow(i,T,R,L,H,pe,W)}}}else if(V.visible){let j=_(T,V,S,v);T.onBeforeShadow(i,T,R,L,H,j,null),i.renderBufferDirect(L,null,H,j,T,null),T.onAfterShadow(i,T,R,L,H,j,null)}}let G=T.children;for(let H=0,V=G.length;H<V;H++)x(G[H],R,L,S,v)}function I(T){T.target.removeEventListener("dispose",I);for(let L in l){let S=l[L],v=T.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}function P_(i,e){function t(){let B=!1,Ae=new It,J=null,re=new It(0,0,0,0);return{setMask:function(Le){J!==Le&&!B&&(i.colorMask(Le,Le,Le,Le),J=Le)},setLocked:function(Le){B=Le},setClear:function(Le,Ie,nt,_t,wt){wt===!0&&(Le*=_t,Ie*=_t,nt*=_t),Ae.set(Le,Ie,nt,_t),re.equals(Ae)===!1&&(i.clearColor(Le,Ie,nt,_t),re.copy(Ae))},reset:function(){B=!1,J=null,re.set(-1,0,0,0)}}}function n(){let B=!1,Ae=!1,J=null,re=null,Le=null;return{setReversed:function(Ie){if(Ae!==Ie){let nt=e.get("EXT_clip_control");Ae?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT);let _t=Le;Le=null,this.setClear(_t)}Ae=Ie},getReversed:function(){return Ae},setTest:function(Ie){Ie?me(i.DEPTH_TEST):He(i.DEPTH_TEST)},setMask:function(Ie){J!==Ie&&!B&&(i.depthMask(Ie),J=Ie)},setFunc:function(Ie){if(Ae&&(Ie=I_[Ie]),re!==Ie){switch(Ie){case pc:i.depthFunc(i.NEVER);break;case mc:i.depthFunc(i.ALWAYS);break;case gc:i.depthFunc(i.LESS);break;case Cs:i.depthFunc(i.LEQUAL);break;case yc:i.depthFunc(i.EQUAL);break;case _c:i.depthFunc(i.GEQUAL);break;case xc:i.depthFunc(i.GREATER);break;case vc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=Ie}},setLocked:function(Ie){B=Ie},setClear:function(Ie){Le!==Ie&&(Ae&&(Ie=1-Ie),i.clearDepth(Ie),Le=Ie)},reset:function(){B=!1,J=null,re=null,Le=null,Ae=!1}}}function s(){let B=!1,Ae=null,J=null,re=null,Le=null,Ie=null,nt=null,_t=null,wt=null;return{setTest:function(xt){B||(xt?me(i.STENCIL_TEST):He(i.STENCIL_TEST))},setMask:function(xt){Ae!==xt&&!B&&(i.stencilMask(xt),Ae=xt)},setFunc:function(xt,Rn,Dn){(J!==xt||re!==Rn||Le!==Dn)&&(i.stencilFunc(xt,Rn,Dn),J=xt,re=Rn,Le=Dn)},setOp:function(xt,Rn,Dn){(Ie!==xt||nt!==Rn||_t!==Dn)&&(i.stencilOp(xt,Rn,Dn),Ie=xt,nt=Rn,_t=Dn)},setLocked:function(xt){B=xt},setClear:function(xt){wt!==xt&&(i.clearStencil(xt),wt=xt)},reset:function(){B=!1,Ae=null,J=null,re=null,Le=null,Ie=null,nt=null,_t=null,wt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,h=[],m=null,y=!1,g=null,p=null,M=null,_=null,x=null,I=null,T=null,R=new Me(0,0,0),L=0,S=!1,v=null,U=null,G=null,H=null,V=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,ie=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(W)[1]),F=ie>=1):W.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),F=ie>=2);let ae=null,pe={},we=i.getParameter(i.SCISSOR_BOX),Je=i.getParameter(i.VIEWPORT),ct=new It().fromArray(we),ee=new It().fromArray(Je);function ge(B,Ae,J,re){let Le=new Uint8Array(4),Ie=i.createTexture();i.bindTexture(B,Ie),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<J;nt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(Ae,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(Ae+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return Ie}let Ue={};Ue[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(i.DEPTH_TEST),o.setFunc(Cs),ue(!1),Ne(oh),me(i.CULL_FACE),C(Hi);function me(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function He(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function We(B,Ae){return d[B]!==Ae?(i.bindFramebuffer(B,Ae),d[B]=Ae,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ae),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ae),!0):!1}function Ge(B,Ae){let J=h,re=!1;if(B){J=f.get(Ae),J===void 0&&(J=[],f.set(Ae,J));let Le=B.textures;if(J.length!==Le.length||J[0]!==i.COLOR_ATTACHMENT0){for(let Ie=0,nt=Le.length;Ie<nt;Ie++)J[Ie]=i.COLOR_ATTACHMENT0+Ie;J.length=Le.length,re=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,re=!0);re&&i.drawBuffers(J)}function pt(B){return m!==B?(i.useProgram(B),m=B,!0):!1}let he={[Qi]:i.FUNC_ADD,[Ku]:i.FUNC_SUBTRACT,[Ju]:i.FUNC_REVERSE_SUBTRACT};he[ju]=i.MIN,he[Qu]=i.MAX;let ce={[ed]:i.ZERO,[td]:i.ONE,[nd]:i.SRC_COLOR,[Oa]:i.SRC_ALPHA,[cd]:i.SRC_ALPHA_SATURATE,[od]:i.DST_COLOR,[sd]:i.DST_ALPHA,[id]:i.ONE_MINUS_SRC_COLOR,[Fa]:i.ONE_MINUS_SRC_ALPHA,[ad]:i.ONE_MINUS_DST_COLOR,[rd]:i.ONE_MINUS_DST_ALPHA,[ld]:i.CONSTANT_COLOR,[hd]:i.ONE_MINUS_CONSTANT_COLOR,[ud]:i.CONSTANT_ALPHA,[dd]:i.ONE_MINUS_CONSTANT_ALPHA};function C(B,Ae,J,re,Le,Ie,nt,_t,wt,xt){if(B===Hi){y===!0&&(He(i.BLEND),y=!1);return}if(y===!1&&(me(i.BLEND),y=!0),B!==$u){if(B!==g||xt!==S){if((p!==Qi||x!==Qi)&&(i.blendEquation(i.FUNC_ADD),p=Qi,x=Qi),xt)switch(B){case Ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nr:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}M=null,_=null,I=null,T=null,R.set(0,0,0),L=0,g=B,S=xt}return}Le=Le||Ae,Ie=Ie||J,nt=nt||re,(Ae!==p||Le!==x)&&(i.blendEquationSeparate(he[Ae],he[Le]),p=Ae,x=Le),(J!==M||re!==_||Ie!==I||nt!==T)&&(i.blendFuncSeparate(ce[J],ce[re],ce[Ie],ce[nt]),M=J,_=re,I=Ie,T=nt),(_t.equals(R)===!1||wt!==L)&&(i.blendColor(_t.r,_t.g,_t.b,wt),R.copy(_t),L=wt),g=B,S=!1}function ve(B,Ae){B.side===wn?He(i.CULL_FACE):me(i.CULL_FACE);let J=B.side===Tn;Ae&&(J=!J),ue(J),B.blending===Ui&&B.transparent===!1?C(Hi):C(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let re=B.stencilWrite;a.setTest(re),re&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),qe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?me(i.SAMPLE_ALPHA_TO_COVERAGE):He(i.SAMPLE_ALPHA_TO_COVERAGE)}function ue(B){v!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),v=B)}function Ne(B){B!==qu?(me(i.CULL_FACE),B!==U&&(B===oh?i.cullFace(i.BACK):B===Zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):He(i.CULL_FACE),U=B}function fe(B){B!==G&&(F&&i.lineWidth(B),G=B)}function qe(B,Ae,J){B?(me(i.POLYGON_OFFSET_FILL),(H!==Ae||V!==J)&&(i.polygonOffset(Ae,J),H=Ae,V=J)):He(i.POLYGON_OFFSET_FILL)}function Re(B){B?me(i.SCISSOR_TEST):He(i.SCISSOR_TEST)}function A(B){B===void 0&&(B=i.TEXTURE0+j-1),ae!==B&&(i.activeTexture(B),ae=B)}function E(B,Ae,J){J===void 0&&(ae===null?J=i.TEXTURE0+j-1:J=ae);let re=pe[J];re===void 0&&(re={type:void 0,texture:void 0},pe[J]=re),(re.type!==B||re.texture!==Ae)&&(ae!==J&&(i.activeTexture(J),ae=J),i.bindTexture(B,Ae||Ue[B]),re.type=B,re.texture=Ae)}function X(){let B=pe[ae];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Q(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Z(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Oe(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ye(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Xe(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function P(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function K(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _e(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function be(B){ct.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),ct.copy(B))}function Te(B){ee.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ee.copy(B))}function je(B,Ae){let J=l.get(Ae);J===void 0&&(J=new WeakMap,l.set(Ae,J));let re=J.get(B);re===void 0&&(re=i.getUniformBlockIndex(Ae,B.name),J.set(B,re))}function it(B,Ae){let re=l.get(Ae).get(B);c.get(Ae)!==re&&(i.uniformBlockBinding(Ae,re,B.__bindingPointIndex),c.set(Ae,re))}function Et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ae=null,pe={},d={},f=new WeakMap,h=[],m=null,y=!1,g=null,p=null,M=null,_=null,x=null,I=null,T=null,R=new Me(0,0,0),L=0,S=!1,v=null,U=null,G=null,H=null,V=null,ct.set(0,0,i.canvas.width,i.canvas.height),ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:me,disable:He,bindFramebuffer:We,drawBuffers:Ge,useProgram:pt,setBlending:C,setMaterial:ve,setFlipSided:ue,setCullFace:Ne,setLineWidth:fe,setPolygonOffset:qe,setScissorTest:Re,activeTexture:A,bindTexture:E,unbindTexture:X,compressedTexImage2D:Q,compressedTexImage3D:se,texImage2D:K,texImage3D:_e,updateUBOMapping:je,uniformBlockBinding:it,texStorage2D:Xe,texStorage3D:P,texSubImage2D:Z,texSubImage3D:Oe,compressedTexSubImage2D:ye,compressedTexSubImage3D:Ce,scissor:be,viewport:Te,reset:Et}}function L_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ne,u=new WeakMap,d,f=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,E){return h?new OffscreenCanvas(A,E):ho("canvas")}function y(A,E,X){let Q=1,se=Re(A);if((se.width>X||se.height>X)&&(Q=X/Math.max(se.width,se.height)),Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Z=Math.floor(Q*se.width),Oe=Math.floor(Q*se.height);d===void 0&&(d=m(Z,Oe));let ye=E?m(Z,Oe):d;return ye.width=Z,ye.height=Oe,ye.getContext("2d").drawImage(A,0,0,Z,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+Z+"x"+Oe+")."),ye}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),A;return A}function g(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function M(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(A,E,X,Q,se=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=E;if(E===i.RED&&(X===i.FLOAT&&(Z=i.R32F),X===i.HALF_FLOAT&&(Z=i.R16F),X===i.UNSIGNED_BYTE&&(Z=i.R8)),E===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Z=i.R8UI),X===i.UNSIGNED_SHORT&&(Z=i.R16UI),X===i.UNSIGNED_INT&&(Z=i.R32UI),X===i.BYTE&&(Z=i.R8I),X===i.SHORT&&(Z=i.R16I),X===i.INT&&(Z=i.R32I)),E===i.RG&&(X===i.FLOAT&&(Z=i.RG32F),X===i.HALF_FLOAT&&(Z=i.RG16F),X===i.UNSIGNED_BYTE&&(Z=i.RG8)),E===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Z=i.RG8UI),X===i.UNSIGNED_SHORT&&(Z=i.RG16UI),X===i.UNSIGNED_INT&&(Z=i.RG32UI),X===i.BYTE&&(Z=i.RG8I),X===i.SHORT&&(Z=i.RG16I),X===i.INT&&(Z=i.RG32I)),E===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),X===i.UNSIGNED_INT&&(Z=i.RGB32UI),X===i.BYTE&&(Z=i.RGB8I),X===i.SHORT&&(Z=i.RGB16I),X===i.INT&&(Z=i.RGB32I)),E===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),X===i.UNSIGNED_INT&&(Z=i.RGBA32UI),X===i.BYTE&&(Z=i.RGBA8I),X===i.SHORT&&(Z=i.RGBA16I),X===i.INT&&(Z=i.RGBA32I)),E===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),E===i.RGBA){let Oe=se?co:Mt.getTransfer(Q);X===i.FLOAT&&(Z=i.RGBA32F),X===i.HALF_FLOAT&&(Z=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Z=Oe===Pt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(A,E){let X;return A?E===null||E===cs||E===Vs?X=i.DEPTH24_STENCIL8:E===Mi?X=i.DEPTH32F_STENCIL8:E===Or&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===cs||E===Vs?X=i.DEPTH_COMPONENT24:E===Mi?X=i.DEPTH_COMPONENT32F:E===Or&&(X=i.DEPTH_COMPONENT16),X}function I(A,E){return g(A)===!0||A.isFramebufferTexture&&A.minFilter!==Cn&&A.minFilter!==ri?Math.log2(Math.max(E.width,E.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?E.mipmaps.length:1}function T(A){let E=A.target;E.removeEventListener("dispose",T),L(E),E.isVideoTexture&&u.delete(E)}function R(A){let E=A.target;E.removeEventListener("dispose",R),v(E)}function L(A){let E=n.get(A);if(E.__webglInit===void 0)return;let X=A.source,Q=f.get(X);if(Q){let se=Q[E.__cacheKey];se.usedTimes--,se.usedTimes===0&&S(A),Object.keys(Q).length===0&&f.delete(X)}n.remove(A)}function S(A){let E=n.get(A);i.deleteTexture(E.__webglTexture);let X=A.source,Q=f.get(X);delete Q[E.__cacheKey],o.memory.textures--}function v(A){let E=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let se=0;se<E.__webglFramebuffer[Q].length;se++)i.deleteFramebuffer(E.__webglFramebuffer[Q][se]);else i.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)i.deleteFramebuffer(E.__webglFramebuffer[Q]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let X=A.textures;for(let Q=0,se=X.length;Q<se;Q++){let Z=n.get(X[Q]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(X[Q])}n.remove(A)}let U=0;function G(){U=0}function H(){let A=U;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),U+=1,A}function V(A){let E=[];return E.push(A.wrapS),E.push(A.wrapT),E.push(A.wrapR||0),E.push(A.magFilter),E.push(A.minFilter),E.push(A.anisotropy),E.push(A.internalFormat),E.push(A.format),E.push(A.type),E.push(A.generateMipmaps),E.push(A.premultiplyAlpha),E.push(A.flipY),E.push(A.unpackAlignment),E.push(A.colorSpace),E.join()}function j(A,E){let X=n.get(A);if(A.isVideoTexture&&fe(A),A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){let Q=A.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(X,A,E);return}}t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+E)}function F(A,E){let X=n.get(A);if(A.version>0&&X.__version!==A.version){ee(X,A,E);return}t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+E)}function ie(A,E){let X=n.get(A);if(A.version>0&&X.__version!==A.version){ee(X,A,E);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+E)}function W(A,E){let X=n.get(A);if(A.version>0&&X.__version!==A.version){ge(X,A,E);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+E)}let ae={[Ni]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Ba]:i.MIRRORED_REPEAT},pe={[Cn]:i.NEAREST,[Md]:i.NEAREST_MIPMAP_NEAREST,[Vo]:i.NEAREST_MIPMAP_LINEAR,[ri]:i.LINEAR,[bc]:i.LINEAR_MIPMAP_NEAREST,[as]:i.LINEAR_MIPMAP_LINEAR},we={[Td]:i.NEVER,[Pd]:i.ALWAYS,[wd]:i.LESS,[Sh]:i.LEQUAL,[Ad]:i.EQUAL,[Id]:i.GEQUAL,[Rd]:i.GREATER,[Cd]:i.NOTEQUAL};function Je(A,E){if(E.type===Mi&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===ri||E.magFilter===bc||E.magFilter===Vo||E.magFilter===as||E.minFilter===ri||E.minFilter===bc||E.minFilter===Vo||E.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ae[E.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ae[E.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ae[E.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,pe[E.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,pe[E.minFilter]),E.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,we[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Cn||E.minFilter!==Vo&&E.minFilter!==as||E.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function ct(A,E){let X=!1;A.__webglInit===void 0&&(A.__webglInit=!0,E.addEventListener("dispose",T));let Q=E.source,se=f.get(Q);se===void 0&&(se={},f.set(Q,se));let Z=V(E);if(Z!==A.__cacheKey){se[Z]===void 0&&(se[Z]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),se[Z].usedTimes++;let Oe=se[A.__cacheKey];Oe!==void 0&&(se[A.__cacheKey].usedTimes--,Oe.usedTimes===0&&S(E)),A.__cacheKey=Z,A.__webglTexture=se[Z].texture}return X}function ee(A,E,X){let Q=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Q=i.TEXTURE_3D);let se=ct(A,E),Z=E.source;t.bindTexture(Q,A.__webglTexture,i.TEXTURE0+X);let Oe=n.get(Z);if(Z.version!==Oe.__version||se===!0){t.activeTexture(i.TEXTURE0+X);let ye=Mt.getPrimaries(Mt.workingColorSpace),Ce=E.colorSpace===ki?null:Mt.getPrimaries(E.colorSpace),Xe=E.colorSpace===ki||ye===Ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let P=y(E.image,!1,s.maxTextureSize);P=qe(E,P);let K=r.convert(E.format,E.colorSpace),_e=r.convert(E.type),be=_(E.internalFormat,K,_e,E.colorSpace,E.isVideoTexture);Je(Q,E);let Te,je=E.mipmaps,it=E.isVideoTexture!==!0,Et=Oe.__version===void 0||se===!0,B=Z.dataReady,Ae=I(E,P);if(E.isDepthTexture)be=x(E.format===Is,E.type),Et&&(it?t.texStorage2D(i.TEXTURE_2D,1,be,P.width,P.height):t.texImage2D(i.TEXTURE_2D,0,be,P.width,P.height,0,K,_e,null));else if(E.isDataTexture)if(je.length>0){it&&Et&&t.texStorage2D(i.TEXTURE_2D,Ae,be,je[0].width,je[0].height);for(let J=0,re=je.length;J<re;J++)Te=je[J],it?B&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,Te.width,Te.height,K,_e,Te.data):t.texImage2D(i.TEXTURE_2D,J,be,Te.width,Te.height,0,K,_e,Te.data);E.generateMipmaps=!1}else it?(Et&&t.texStorage2D(i.TEXTURE_2D,Ae,be,P.width,P.height),B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,K,_e,P.data)):t.texImage2D(i.TEXTURE_2D,0,be,P.width,P.height,0,K,_e,P.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){it&&Et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,be,je[0].width,je[0].height,P.depth);for(let J=0,re=je.length;J<re;J++)if(Te=je[J],E.format!==In)if(K!==null)if(it){if(B)if(E.layerUpdates.size>0){let Le=Ph(Te.width,Te.height,E.format,E.type);for(let Ie of E.layerUpdates){let nt=Te.data.subarray(Ie*Le/Te.data.BYTES_PER_ELEMENT,(Ie+1)*Le/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,Ie,Te.width,Te.height,1,K,nt)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Te.width,Te.height,P.depth,K,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,be,Te.width,Te.height,P.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Te.width,Te.height,P.depth,K,_e,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,J,be,Te.width,Te.height,P.depth,0,K,_e,Te.data)}else{it&&Et&&t.texStorage2D(i.TEXTURE_2D,Ae,be,je[0].width,je[0].height);for(let J=0,re=je.length;J<re;J++)Te=je[J],E.format!==In?K!==null?it?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Te.width,Te.height,K,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,J,be,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?B&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,Te.width,Te.height,K,_e,Te.data):t.texImage2D(i.TEXTURE_2D,J,be,Te.width,Te.height,0,K,_e,Te.data)}else if(E.isDataArrayTexture)if(it){if(Et&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,be,P.width,P.height,P.depth),B)if(E.layerUpdates.size>0){let J=Ph(P.width,P.height,E.format,E.type);for(let re of E.layerUpdates){let Le=P.data.subarray(re*J/P.data.BYTES_PER_ELEMENT,(re+1)*J/P.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,re,P.width,P.height,1,K,_e,Le)}E.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,P.width,P.height,P.depth,K,_e,P.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,be,P.width,P.height,P.depth,0,K,_e,P.data);else if(E.isData3DTexture)it?(Et&&t.texStorage3D(i.TEXTURE_3D,Ae,be,P.width,P.height,P.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,P.width,P.height,P.depth,K,_e,P.data)):t.texImage3D(i.TEXTURE_3D,0,be,P.width,P.height,P.depth,0,K,_e,P.data);else if(E.isFramebufferTexture){if(Et)if(it)t.texStorage2D(i.TEXTURE_2D,Ae,be,P.width,P.height);else{let J=P.width,re=P.height;for(let Le=0;Le<Ae;Le++)t.texImage2D(i.TEXTURE_2D,Le,be,J,re,0,K,_e,null),J>>=1,re>>=1}}else if(je.length>0){if(it&&Et){let J=Re(je[0]);t.texStorage2D(i.TEXTURE_2D,Ae,be,J.width,J.height)}for(let J=0,re=je.length;J<re;J++)Te=je[J],it?B&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,K,_e,Te):t.texImage2D(i.TEXTURE_2D,J,be,K,_e,Te);E.generateMipmaps=!1}else if(it){if(Et){let J=Re(P);t.texStorage2D(i.TEXTURE_2D,Ae,be,J.width,J.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,K,_e,P)}else t.texImage2D(i.TEXTURE_2D,0,be,K,_e,P);g(E)&&p(Q),Oe.__version=Z.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function ge(A,E,X){if(E.image.length!==6)return;let Q=ct(A,E),se=E.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+X);let Z=n.get(se);if(se.version!==Z.__version||Q===!0){t.activeTexture(i.TEXTURE0+X);let Oe=Mt.getPrimaries(Mt.workingColorSpace),ye=E.colorSpace===ki?null:Mt.getPrimaries(E.colorSpace),Ce=E.colorSpace===ki||Oe===ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce);let Xe=E.isCompressedTexture||E.image[0].isCompressedTexture,P=E.image[0]&&E.image[0].isDataTexture,K=[];for(let re=0;re<6;re++)!Xe&&!P?K[re]=y(E.image[re],!0,s.maxCubemapSize):K[re]=P?E.image[re].image:E.image[re],K[re]=qe(E,K[re]);let _e=K[0],be=r.convert(E.format,E.colorSpace),Te=r.convert(E.type),je=_(E.internalFormat,be,Te,E.colorSpace),it=E.isVideoTexture!==!0,Et=Z.__version===void 0||Q===!0,B=se.dataReady,Ae=I(E,_e);Je(i.TEXTURE_CUBE_MAP,E);let J;if(Xe){it&&Et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,je,_e.width,_e.height);for(let re=0;re<6;re++){J=K[re].mipmaps;for(let Le=0;Le<J.length;Le++){let Ie=J[Le];E.format!==In?be!==null?it?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Le,0,0,Ie.width,Ie.height,be,Ie.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Le,je,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):it?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Le,0,0,Ie.width,Ie.height,be,Te,Ie.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Le,je,Ie.width,Ie.height,0,be,Te,Ie.data)}}}else{if(J=E.mipmaps,it&&Et){J.length>0&&Ae++;let re=Re(K[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,je,re.width,re.height)}for(let re=0;re<6;re++)if(P){it?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,K[re].width,K[re].height,be,Te,K[re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,je,K[re].width,K[re].height,0,be,Te,K[re].data);for(let Le=0;Le<J.length;Le++){let nt=J[Le].image[re].image;it?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Le+1,0,0,nt.width,nt.height,be,Te,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Le+1,je,nt.width,nt.height,0,be,Te,nt.data)}}else{it?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,0,0,be,Te,K[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0,je,be,Te,K[re]);for(let Le=0;Le<J.length;Le++){let Ie=J[Le];it?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Le+1,0,0,be,Te,Ie.image[re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+re,Le+1,je,be,Te,Ie.image[re])}}}g(E)&&p(i.TEXTURE_CUBE_MAP),Z.__version=se.version,E.onUpdate&&E.onUpdate(E)}A.__version=E.version}function Ue(A,E,X,Q,se,Z){let Oe=r.convert(X.format,X.colorSpace),ye=r.convert(X.type),Ce=_(X.internalFormat,Oe,ye,X.colorSpace),Xe=n.get(E),P=n.get(X);if(P.__renderTarget=E,!Xe.__hasExternalTextures){let K=Math.max(1,E.width>>Z),_e=Math.max(1,E.height>>Z);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,Z,Ce,K,_e,E.depth,0,Oe,ye,null):t.texImage2D(se,Z,Ce,K,_e,0,Oe,ye,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Ne(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,se,P.__webglTexture,0,ue(E)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,se,P.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function me(A,E,X){if(i.bindRenderbuffer(i.RENDERBUFFER,A),E.depthBuffer){let Q=E.depthTexture,se=Q&&Q.isDepthTexture?Q.type:null,Z=x(E.stencilBuffer,se),Oe=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=ue(E);Ne(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ye,Z,E.width,E.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,ye,Z,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Z,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,A)}else{let Q=E.textures;for(let se=0;se<Q.length;se++){let Z=Q[se],Oe=r.convert(Z.format,Z.colorSpace),ye=r.convert(Z.type),Ce=_(Z.internalFormat,Oe,ye,Z.colorSpace),Xe=ue(E);X&&Ne(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,Ce,E.width,E.height):Ne(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe,Ce,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Ce,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function He(A,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=n.get(E.depthTexture);Q.__renderTarget=E,(!Q.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),j(E.depthTexture,0);let se=Q.__webglTexture,Z=ue(E);if(E.depthTexture.format===Rs)Ne(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,se,0);else if(E.depthTexture.format===Is)Ne(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function We(A){let E=n.get(A),X=A.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==A.depthTexture){let Q=A.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Q){let se=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Q.removeEventListener("dispose",se)};Q.addEventListener("dispose",se),E.__depthDisposeCallback=se}E.__boundDepthTexture=Q}if(A.depthTexture&&!E.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");He(E.__webglFramebuffer,A)}else if(X){E.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[Q]),E.__webglDepthbuffer[Q]===void 0)E.__webglDepthbuffer[Q]=i.createRenderbuffer(),me(E.__webglDepthbuffer[Q],A,!1);else{let se=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=E.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),me(E.__webglDepthbuffer,A,!1);else{let Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,se),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(A,E,X){let Q=n.get(A);E!==void 0&&Ue(Q.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&We(A)}function pt(A){let E=A.texture,X=n.get(A),Q=n.get(E);A.addEventListener("dispose",R);let se=A.textures,Z=A.isWebGLCubeRenderTarget===!0,Oe=se.length>1;if(Oe||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=E.version,o.memory.textures++),Z){X.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer[ye]=[];for(let Ce=0;Ce<E.mipmaps.length;Ce++)X.__webglFramebuffer[ye][Ce]=i.createFramebuffer()}else X.__webglFramebuffer[ye]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){X.__webglFramebuffer=[];for(let ye=0;ye<E.mipmaps.length;ye++)X.__webglFramebuffer[ye]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let ye=0,Ce=se.length;ye<Ce;ye++){let Xe=n.get(se[ye]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&Ne(A)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ye=0;ye<se.length;ye++){let Ce=se[ye];X.__webglColorRenderbuffer[ye]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[ye]);let Xe=r.convert(Ce.format,Ce.colorSpace),P=r.convert(Ce.type),K=_(Ce.internalFormat,Xe,P,Ce.colorSpace,A.isXRRenderTarget===!0),_e=ue(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,_e,K,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,X.__webglColorRenderbuffer[ye])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),me(X.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Je(i.TEXTURE_CUBE_MAP,E);for(let ye=0;ye<6;ye++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ce=0;Ce<E.mipmaps.length;Ce++)Ue(X.__webglFramebuffer[ye][Ce],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ce);else Ue(X.__webglFramebuffer[ye],A,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);g(E)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let ye=0,Ce=se.length;ye<Ce;ye++){let Xe=se[ye],P=n.get(Xe);t.bindTexture(i.TEXTURE_2D,P.__webglTexture),Je(i.TEXTURE_2D,Xe),Ue(X.__webglFramebuffer,A,Xe,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,0),g(Xe)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let ye=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ye=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ye,Q.__webglTexture),Je(ye,E),E.mipmaps&&E.mipmaps.length>0)for(let Ce=0;Ce<E.mipmaps.length;Ce++)Ue(X.__webglFramebuffer[Ce],A,E,i.COLOR_ATTACHMENT0,ye,Ce);else Ue(X.__webglFramebuffer,A,E,i.COLOR_ATTACHMENT0,ye,0);g(E)&&p(ye),t.unbindTexture()}A.depthBuffer&&We(A)}function he(A){let E=A.textures;for(let X=0,Q=E.length;X<Q;X++){let se=E[X];if(g(se)){let Z=M(A),Oe=n.get(se).__webglTexture;t.bindTexture(Z,Oe),p(Z),t.unbindTexture()}}}let ce=[],C=[];function ve(A){if(A.samples>0){if(Ne(A)===!1){let E=A.textures,X=A.width,Q=A.height,se=i.COLOR_BUFFER_BIT,Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(A),ye=E.length>1;if(ye)for(let Ce=0;Ce<E.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ce=0;Ce<E.length;Ce++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ye){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ce]);let Xe=n.get(E[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xe,0)}i.blitFramebuffer(0,0,X,Q,0,0,X,Q,se,i.NEAREST),c===!0&&(ce.length=0,C.length=0,ce.push(i.COLOR_ATTACHMENT0+Ce),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ce.push(Z),C.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ye)for(let Ce=0;Ce<E.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ce]);let Xe=n.get(E[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){let E=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ue(A){return Math.min(s.maxSamples,A.samples)}function Ne(A){let E=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function fe(A){let E=o.render.frame;u.get(A)!==E&&(u.set(A,E),A.update())}function qe(A,E){let X=A.colorSpace,Q=A.format,se=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||X!==Ps&&X!==ki&&(Mt.getTransfer(X)===Pt?(Q!==In||se!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),E}function Re(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=G,this.setTexture2D=j,this.setTexture2DArray=F,this.setTexture3D=ie,this.setTextureCube=W,this.rebindTextures=Ge,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=he,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Ne}function D_(i,e){function t(n,s=ki){let r,o=Mt.getTransfer(s);if(n===vi)return i.UNSIGNED_BYTE;if(n===wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ac)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return i.BYTE;if(n===fh)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===Tc)return i.INT;if(n===cs)return i.UNSIGNED_INT;if(n===Mi)return i.FLOAT;if(n===Fr)return i.HALF_FLOAT;if(n===mh)return i.ALPHA;if(n===gh)return i.RGB;if(n===In)return i.RGBA;if(n===yh)return i.LUMINANCE;if(n===_h)return i.LUMINANCE_ALPHA;if(n===Rs)return i.DEPTH_COMPONENT;if(n===Is)return i.DEPTH_STENCIL;if(n===xh)return i.RED;if(n===Rc)return i.RED_INTEGER;if(n===vh)return i.RG;if(n===Cc)return i.RG_INTEGER;if(n===Ic)return i.RGBA_INTEGER;if(n===Wo||n===Xo||n===Yo||n===qo)if(o===Pt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pc||n===Lc||n===Dc||n===Uc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nc||n===Oc||n===Fc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nc||n===Oc)return o===Pt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bc||n===Hc||n===zc||n===kc||n===Gc||n===Vc||n===Wc||n===Xc||n===Yc||n===qc||n===Zc||n===$c||n===Kc||n===Jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===kc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$c)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jc)return o===Pt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zo||n===jc||n===Qc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zo)return o===Pt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mh||n===el||n===tl||n===nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function F_(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ah(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,M,_,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&h(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,M,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Tn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Tn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let M=e.get(p),_=M.envMap,x=M.envMapRotation;_&&(g.envMap.value=_,Ys.copy(x),Ys.x*=-1,Ys.y*=-1,Ys.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ys.y*=-1,Ys.z*=-1),g.envMapRotation.value.setFromMatrix4(O_.makeRotationFromEuler(Ys)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,M,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){let M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B_(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,_){let x=_.program;n.uniformBlockBinding(M,x)}function l(M,_){let x=s[M.id];x===void 0&&(m(M),x=u(M),s[M.id]=x,M.addEventListener("dispose",g));let I=_.program;n.updateUBOMapping(M,I);let T=e.render.frame;r[M.id]!==T&&(f(M),r[M.id]=T)}function u(M){let _=d();M.__bindingPointIndex=_;let x=i.createBuffer(),I=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,I,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function d(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){let _=s[M.id],x=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,R=x.length;T<R;T++){let L=Array.isArray(x[T])?x[T]:[x[T]];for(let S=0,v=L.length;S<v;S++){let U=L[S];if(h(U,T,S,I)===!0){let G=U.__offset,H=Array.isArray(U.value)?U.value:[U.value],V=0;for(let j=0;j<H.length;j++){let F=H[j],ie=y(F);typeof F=="number"||typeof F=="boolean"?(U.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,G+V,U.__data)):F.isMatrix3?(U.__data[0]=F.elements[0],U.__data[1]=F.elements[1],U.__data[2]=F.elements[2],U.__data[3]=0,U.__data[4]=F.elements[3],U.__data[5]=F.elements[4],U.__data[6]=F.elements[5],U.__data[7]=0,U.__data[8]=F.elements[6],U.__data[9]=F.elements[7],U.__data[10]=F.elements[8],U.__data[11]=0):(F.toArray(U.__data,V),V+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,_,x,I){let T=M.value,R=_+"_"+x;if(I[R]===void 0)return typeof T=="number"||typeof T=="boolean"?I[R]=T:I[R]=T.clone(),!0;{let L=I[R];if(typeof T=="number"||typeof T=="boolean"){if(L!==T)return I[R]=T,!0}else if(L.equals(T)===!1)return L.copy(T),!0}return!1}function m(M){let _=M.uniforms,x=0,I=16;for(let R=0,L=_.length;R<L;R++){let S=Array.isArray(_[R])?_[R]:[_[R]];for(let v=0,U=S.length;v<U;v++){let G=S[v],H=Array.isArray(G.value)?G.value:[G.value];for(let V=0,j=H.length;V<j;V++){let F=H[V],ie=y(F),W=x%I,ae=W%ie.boundary,pe=W+ae;x+=ae,pe!==0&&I-pe<ie.storage&&(x+=I-pe),G.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=x,x+=ie.storage}}}let T=x%I;return T>0&&(x+=I-T),M.__size=x,M.__cache={},this}function y(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function g(M){let _=M.target;_.removeEventListener("dispose",g);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var dm,fm,pm,mm,gm,ym,_m,xm,vm,Mm,Em,Sm,bm,Tm,wm,Am,Rm,Cm,Im,Pm,Lm,Dm,Um,Nm,Om,Fm,Bm,Hm,zm,km,Gm,Vm,Wm,Xm,Ym,qm,Zm,$m,Km,Jm,jm,Qm,e0,t0,n0,i0,s0,r0,o0,a0,c0,l0,h0,u0,d0,f0,p0,m0,g0,y0,_0,x0,v0,M0,E0,S0,b0,T0,w0,A0,R0,C0,I0,P0,L0,D0,U0,N0,O0,F0,B0,H0,z0,k0,G0,V0,W0,X0,Y0,q0,Z0,$0,K0,J0,j0,Q0,eg,tg,ng,ig,sg,rg,og,ag,cg,lg,hg,ug,dg,fg,pg,mg,gg,yg,_g,xg,vg,Mg,Eg,Sg,bg,Tg,wg,Ag,Rg,Cg,Ig,Pg,Lg,Dg,Ug,Ng,Og,Fg,Bg,Hg,zg,kg,Gg,Vg,Wg,lt,Pe,Ei,sl,Xs,Xg,Hr,Vd,Zs,Dh,Wd,Uh,Nh,Oh,Fh,qs,Br,Xd,jg,al,pf,$d,mf,gf,yf,Kd,Jd,jd,Qd,ef,Hh,zh,kh,Bh,zr,$y,Ky,sf,ol,r_,o_,c_,g_,Vh,Wh,S_,A_,R_,I_,U_,N_,Xh,Yh,Ys,O_,cl,hl=Ai(()=>{Lh();Lh();dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ym=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,xm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vm=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tm=`#ifdef USE_IRIDESCENCE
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
#endif`,wm=`#ifdef USE_BUMPMAP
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
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Nm=`#define PI 3.141592653589793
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
} // validated`,Om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fm=`vec3 transformedNormal = objectNormal;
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
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Km=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,e0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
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
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,l0=`PhysicalMaterial material;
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
#endif`,h0=`struct PhysicalMaterial {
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
}`,u0=`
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,b0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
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
#endif`,N0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,H0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K0=`float getShadowMask() {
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
}`,J0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j0=`#ifdef USE_SKINNING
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
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ng=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ig=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yg=`#include <common>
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
}`,_g=`#if DEPTH_PACKING == 3200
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
}`,vg=`#define DISTANCE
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sg=`uniform float scale;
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
}`,bg=`uniform vec3 diffuse;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Ag=`#define LAMBERT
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
}`,Cg=`#define MATCAP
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
}`,Pg=`#define NORMAL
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define PHONG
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
}`,Ug=`#define PHONG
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
}`,Ng=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,Bg=`#define TOON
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
}`,Hg=`uniform float size;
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
}`,zg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Gg=`uniform vec3 color;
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
}`,Vg=`uniform float rotation;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,lt={alphahash_fragment:dm,alphahash_pars_fragment:fm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:ym,aomap_fragment:_m,aomap_pars_fragment:xm,batching_pars_vertex:vm,batching_vertex:Mm,begin_vertex:Em,beginnormal_vertex:Sm,bsdfs:bm,iridescence_fragment:Tm,bumpmap_pars_fragment:wm,clipping_planes_fragment:Am,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Im,color_fragment:Pm,color_pars_fragment:Lm,color_pars_vertex:Dm,color_vertex:Um,common:Nm,cube_uv_reflection_fragment:Om,defaultnormal_vertex:Fm,displacementmap_pars_vertex:Bm,displacementmap_vertex:Hm,emissivemap_fragment:zm,emissivemap_pars_fragment:km,colorspace_fragment:Gm,colorspace_pars_fragment:Vm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:Ym,envmap_pars_vertex:qm,envmap_physical_pars_fragment:s0,envmap_vertex:Zm,fog_vertex:$m,fog_pars_vertex:Km,fog_fragment:Jm,fog_pars_fragment:jm,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:e0,lights_lambert_fragment:t0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:o0,lights_phong_fragment:a0,lights_phong_pars_fragment:c0,lights_physical_fragment:l0,lights_physical_pars_fragment:h0,lights_fragment_begin:u0,lights_fragment_maps:d0,lights_fragment_end:f0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:y0,map_fragment:_0,map_pars_fragment:x0,map_particle_fragment:v0,map_particle_pars_fragment:M0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:S0,morphinstance_vertex:b0,morphcolor_vertex:T0,morphnormal_vertex:w0,morphtarget_pars_vertex:A0,morphtarget_vertex:R0,normal_fragment_begin:C0,normal_fragment_maps:I0,normal_pars_fragment:P0,normal_pars_vertex:L0,normal_vertex:D0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:N0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:F0,iridescence_pars_fragment:B0,opaque_fragment:H0,packing:z0,premultiplied_alpha_fragment:k0,project_vertex:G0,dithering_fragment:V0,dithering_pars_fragment:W0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:q0,shadowmap_pars_vertex:Z0,shadowmap_vertex:$0,shadowmask_pars_fragment:K0,skinbase_vertex:J0,skinning_pars_vertex:j0,skinning_vertex:Q0,skinnormal_vertex:eg,specularmap_fragment:tg,specularmap_pars_fragment:ng,tonemapping_fragment:ig,tonemapping_pars_fragment:sg,transmission_fragment:rg,transmission_pars_fragment:og,uv_pars_fragment:ag,uv_pars_vertex:cg,uv_vertex:lg,worldpos_vertex:hg,background_vert:ug,background_frag:dg,backgroundCube_vert:fg,backgroundCube_frag:pg,cube_vert:mg,cube_frag:gg,depth_vert:yg,depth_frag:_g,distanceRGBA_vert:xg,distanceRGBA_frag:vg,equirect_vert:Mg,equirect_frag:Eg,linedashed_vert:Sg,linedashed_frag:bg,meshbasic_vert:Tg,meshbasic_frag:wg,meshlambert_vert:Ag,meshlambert_frag:Rg,meshmatcap_vert:Cg,meshmatcap_frag:Ig,meshnormal_vert:Pg,meshnormal_frag:Lg,meshphong_vert:Dg,meshphong_frag:Ug,meshphysical_vert:Ng,meshphysical_frag:Og,meshtoon_vert:Fg,meshtoon_frag:Bg,points_vert:Hg,points_frag:zg,shadow_vert:kg,shadow_frag:Gg,sprite_vert:Vg,sprite_frag:Wg},Pe={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Ei={basic:{uniforms:xn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:lt.meshbasic_vert,fragmentShader:lt.meshbasic_frag},lambert:{uniforms:xn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Me(0)}}]),vertexShader:lt.meshlambert_vert,fragmentShader:lt.meshlambert_frag},phong:{uniforms:xn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:lt.meshphong_vert,fragmentShader:lt.meshphong_frag},standard:{uniforms:xn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag},toon:{uniforms:xn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Me(0)}}]),vertexShader:lt.meshtoon_vert,fragmentShader:lt.meshtoon_frag},matcap:{uniforms:xn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:lt.meshmatcap_vert,fragmentShader:lt.meshmatcap_frag},points:{uniforms:xn([Pe.points,Pe.fog]),vertexShader:lt.points_vert,fragmentShader:lt.points_frag},dashed:{uniforms:xn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lt.linedashed_vert,fragmentShader:lt.linedashed_frag},depth:{uniforms:xn([Pe.common,Pe.displacementmap]),vertexShader:lt.depth_vert,fragmentShader:lt.depth_frag},normal:{uniforms:xn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:lt.meshnormal_vert,fragmentShader:lt.meshnormal_frag},sprite:{uniforms:xn([Pe.sprite,Pe.fog]),vertexShader:lt.sprite_vert,fragmentShader:lt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lt.background_vert,fragmentShader:lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:lt.backgroundCube_vert,fragmentShader:lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lt.cube_vert,fragmentShader:lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lt.equirect_vert,fragmentShader:lt.equirect_frag},distanceRGBA:{uniforms:xn([Pe.common,Pe.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:lt.distanceRGBA_vert,fragmentShader:lt.distanceRGBA_frag},shadow:{uniforms:xn([Pe.lights,Pe.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:lt.shadow_vert,fragmentShader:lt.shadow_frag}};Ei.physical={uniforms:xn([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:lt.meshphysical_vert,fragmentShader:lt.meshphysical_frag};sl={r:0,b:0,g:0},Xs=new oi,Xg=new bt;Hr=4,Vd=[.125,.215,.35,.446,.526,.582],Zs=20,Dh=new Ho,Wd=new Me,Uh=null,Nh=0,Oh=0,Fh=!1,qs=(1+Math.sqrt(5))/2,Br=1/qs,Xd=[new w(-qs,Br,0),new w(qs,Br,0),new w(-Br,0,qs),new w(Br,0,qs),new w(0,qs,-Br),new w(0,qs,Br),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)],jg=new w,al=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=jg}=r;Uh=this._renderer.getRenderTarget(),Nh=this._renderer.getActiveCubeFace(),Oh=this._renderer.getActiveMipmapLevel(),Fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,s,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uh,Nh,Oh),this._renderer.xr.enabled=Fh,e.scissorTest=!1,rl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===Gs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uh=this._renderer.getRenderTarget(),Nh=this._renderer.getActiveCubeFace(),Oh=this._renderer.getActiveMipmapLevel(),Fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:ri,minFilter:ri,generateMipmaps:!1,type:Fr,format:In,colorSpace:Ps,depthBuffer:!1},s=Yd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qg(r)),this._blurMaterial=ey(r,e,t)}return s}_compileMaterial(e){let t=new Ee(this._lodPlanes[0],e);this._renderer.compile(t,Dh)}_sceneToCubeUV(e,t,n,s,r){let c=new hn(90,1,t,n),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,h=d.toneMapping;d.getClearColor(Wd),d.toneMapping=zi,d.autoClear=!1;let m=new yn({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),y=new Ee(new Se,m),g=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,g=!0):(m.color.copy(Wd),g=!0);for(let M=0;M<6;M++){let _=M%3;_===0?(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[M],r.y,r.z)):_===1?(c.up.set(0,0,l[M]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[M],r.z)):(c.up.set(0,l[M],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[M]));let x=this._cubeSize;rl(s,_*x,M>2?x:0,x,x),d.setRenderTarget(s),g&&d.render(y,c),d.render(e,c)}y.geometry.dispose(),y.material.dispose(),d.toneMapping=h,d.autoClear=f,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ks||e.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qd());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ee(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;rl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Dh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Xd[(s-r-1)%Xd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Ee(this._lodPlanes[s],l),f=l.uniforms,h=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*h):2*Math.PI/(2*Zs-1),y=r/m,g=isFinite(r)?1+Math.floor(u*y):Zs;g>Zs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Zs}`);let p=[],M=0;for(let R=0;R<Zs;++R){let L=R/y,S=Math.exp(-L*L/2);p.push(S),R===0?M+=S:R<g&&(M+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let x=this._sizeLods[s],I=3*x*(s>_-Hr?s-_+Hr:0),T=4*(this._cubeSize-x);rl(t,I,T,3*x,2*x),c.setRenderTarget(t),c.render(d,Dh)}};pf=new Sn,$d=new Eo(1,1),mf=new uo,gf=new Va,yf=new go,Kd=[],Jd=[],jd=new Float32Array(16),Qd=new Float32Array(9),ef=new Float32Array(4);Hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ay(t.type)}},zh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qy(t.type)}},kh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Zy(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};$y=37297,Ky=0;sf=new at;ol=new w;r_=/^[ \t]*#include +<([\w\d./]+)>/gm;o_=new Map;c_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;g_=0,Vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wh(e),t.set(e,n)),n}},Wh=class{constructor(e){this.id=g_++,this.code=e,this.usedTimes=0}};S_=0;A_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R_=`uniform sampler2D shadow_pass;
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
}`;I_={[pc]:mc,[gc]:xc,[yc]:vc,[Cs]:_c,[mc]:pc,[xc]:gc,[vc]:yc,[_c]:Cs};U_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N_=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Sn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ci({vertexShader:U_,fragmentShader:N_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ee(new Fs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yh=class extends pi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,h=null,m=null,y=new Xh,g=t.getContextAttributes(),p=null,M=null,_=[],x=[],I=new ne,T=null,R=new hn;R.viewport=new It;let L=new hn;L.viewport=new It;let S=[R,L],v=new dc,U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ge=_[ee];return ge===void 0&&(ge=new Tr,_[ee]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(ee){let ge=_[ee];return ge===void 0&&(ge=new Tr,_[ee]=ge),ge.getGripSpace()},this.getHand=function(ee){let ge=_[ee];return ge===void 0&&(ge=new Tr,_[ee]=ge),ge.getHandSpace()};function H(ee){let ge=x.indexOf(ee.inputSource);if(ge===-1)return;let Ue=_[ge];Ue!==void 0&&(Ue.update(ee.inputSource,ee.frame,l||o),Ue.dispatchEvent({type:ee.type,data:ee.inputSource}))}function V(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",j);for(let ee=0;ee<_.length;ee++){let ge=x[ee];ge!==null&&(x[ee]=null,_[ee].disconnect(ge))}U=null,G=null,y.reset(),e.setRenderTarget(p),h=null,f=null,d=null,s=null,M=null,ct.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ee){l=ee},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",V),s.addEventListener("inputsourceschange",j),g.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(I),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,me=null,He=null;g.depth&&(He=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=g.stencil?Is:Rs,me=g.stencil?Vs:cs);let We={colorFormat:t.RGBA8,depthFormat:He,scaleFactor:r};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(We),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new mi(f.textureWidth,f.textureHeight,{format:In,type:vi,depthTexture:new Eo(f.textureWidth,f.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Ue={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(s,t,Ue),s.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),M=new mi(h.framebufferWidth,h.framebufferHeight,{format:In,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function j(ee){for(let ge=0;ge<ee.removed.length;ge++){let Ue=ee.removed[ge],me=x.indexOf(Ue);me>=0&&(x[me]=null,_[me].disconnect(Ue))}for(let ge=0;ge<ee.added.length;ge++){let Ue=ee.added[ge],me=x.indexOf(Ue);if(me===-1){for(let We=0;We<_.length;We++)if(We>=x.length){x.push(Ue),me=We;break}else if(x[We]===null){x[We]=Ue,me=We;break}if(me===-1)break}let He=_[me];He&&He.connect(Ue)}}let F=new w,ie=new w;function W(ee,ge,Ue){F.setFromMatrixPosition(ge.matrixWorld),ie.setFromMatrixPosition(Ue.matrixWorld);let me=F.distanceTo(ie),He=ge.projectionMatrix.elements,We=Ue.projectionMatrix.elements,Ge=He[14]/(He[10]-1),pt=He[14]/(He[10]+1),he=(He[9]+1)/He[5],ce=(He[9]-1)/He[5],C=(He[8]-1)/He[0],ve=(We[8]+1)/We[0],ue=Ge*C,Ne=Ge*ve,fe=me/(-C+ve),qe=fe*-C;if(ge.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(qe),ee.translateZ(fe),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),He[10]===-1)ee.projectionMatrix.copy(ge.projectionMatrix),ee.projectionMatrixInverse.copy(ge.projectionMatrixInverse);else{let Re=Ge+fe,A=pt+fe,E=ue-qe,X=Ne+(me-qe),Q=he*pt/A*Re,se=ce*pt/A*Re;ee.projectionMatrix.makePerspective(E,X,Q,se,Re,A),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function ae(ee,ge){ge===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ge.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let ge=ee.near,Ue=ee.far;y.texture!==null&&(y.depthNear>0&&(ge=y.depthNear),y.depthFar>0&&(Ue=y.depthFar)),v.near=L.near=R.near=ge,v.far=L.far=R.far=Ue,(U!==v.near||G!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),U=v.near,G=v.far),R.layers.mask=ee.layers.mask|2,L.layers.mask=ee.layers.mask|4,v.layers.mask=R.layers.mask|L.layers.mask;let me=ee.parent,He=v.cameras;ae(v,me);for(let We=0;We<He.length;We++)ae(He[We],me);He.length===2?W(v,R,L):v.projectionMatrix.copy(R.projectionMatrix),pe(ee,v,me)};function pe(ee,ge,Ue){Ue===null?ee.matrix.copy(ge.matrixWorld):(ee.matrix.copy(Ue.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ge.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ge.projectionMatrix),ee.projectionMatrixInverse.copy(ge.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Er*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&h===null))return c},this.setFoveation=function(ee){c=ee,f!==null&&(f.fixedFoveation=ee),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ee)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(v)};let we=null;function Je(ee,ge){if(u=ge.getViewerPose(l||o),m=ge,u!==null){let Ue=u.views;h!==null&&(e.setRenderTargetFramebuffer(M,h.framebuffer),e.setRenderTarget(M));let me=!1;Ue.length!==v.cameras.length&&(v.cameras.length=0,me=!0);for(let Ge=0;Ge<Ue.length;Ge++){let pt=Ue[Ge],he=null;if(h!==null)he=h.getViewport(pt);else{let C=d.getViewSubImage(f,pt);he=C.viewport,Ge===0&&(e.setRenderTargetTextures(M,C.colorTexture,f.ignoreDepthValues?void 0:C.depthStencilTexture),e.setRenderTarget(M))}let ce=S[Ge];ce===void 0&&(ce=new hn,ce.layers.enable(Ge),ce.viewport=new It,S[Ge]=ce),ce.matrix.fromArray(pt.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(pt.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(he.x,he.y,he.width,he.height),Ge===0&&(v.matrix.copy(ce.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),me===!0&&v.cameras.push(ce)}let He=s.enabledFeatures;if(He&&He.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){let Ge=d.getDepthInformation(Ue[0]);Ge&&Ge.isValid&&Ge.texture&&y.init(e,Ge,s.renderState)}}for(let Ue=0;Ue<_.length;Ue++){let me=x[Ue],He=_[Ue];me!==null&&He!==void 0&&He.update(me,ge,l||o)}we&&we(ee,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),m=null}let ct=new ff;ct.setAnimationLoop(Je),this.setAnimationLoop=function(ee){we=ee},this.dispose=function(){}}},Ys=new oi,O_=new bt;cl=class{constructor(e={}){let{canvas:t=Ld(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let m=new Uint32Array(4),y=new Int32Array(4),g=null,p=null,M=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=rn,this.toneMapping=zi,this.toneMappingExposure=1;let x=this,I=!1,T=0,R=0,L=null,S=-1,v=null,U=new It,G=new It,H=null,V=new Me(0),j=0,F=t.width,ie=t.height,W=1,ae=null,pe=null,we=new It(0,0,F,ie),Je=new It(0,0,F,ie),ct=!1,ee=new Ar,ge=!1,Ue=!1;this.transmissionResolutionScale=1;let me=new bt,He=new bt,We=new w,Ge=new It,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function ce(){return L===null?W:1}let C=n;function ve(b,z){return t.getContext(b,z)}try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"174"}`),t.addEventListener("webglcontextlost",re,!1),t.addEventListener("webglcontextrestored",Le,!1),t.addEventListener("webglcontextcreationerror",Ie,!1),C===null){let z="webgl2";if(C=ve(z,b),C===null)throw ve(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let ue,Ne,fe,qe,Re,A,E,X,Q,se,Z,Oe,ye,Ce,Xe,P,K,_e,be,Te,je,it,Et,B;function Ae(){ue=new ny(C),ue.init(),it=new D_(C,ue),Ne=new $g(C,ue,e,it),fe=new P_(C,ue),Ne.reverseDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),qe=new ry(C),Re=new __,A=new L_(C,ue,fe,Re,Ne,it,qe),E=new Jg(x),X=new ty(x),Q=new um(C),Et=new qg(C,Q),se=new iy(C,Q,qe,Et),Z=new ay(C,se,Q,qe),be=new oy(C,Ne,A),P=new Kg(Re),Oe=new y_(x,E,X,ue,Ne,Et,P),ye=new F_(x,Re),Ce=new v_,Xe=new w_(ue),_e=new Yg(x,E,X,fe,Z,h,c),K=new C_(x,Z,Ne),B=new B_(C,qe,Ne,fe),Te=new Zg(C,ue,qe),je=new sy(C,ue,qe),qe.programs=Oe.programs,x.capabilities=Ne,x.extensions=ue,x.properties=Re,x.renderLists=Ce,x.shadowMap=K,x.state=fe,x.info=qe}Ae();let J=new Yh(x,C);this.xr=J,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let b=ue.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ue.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(b){b!==void 0&&(W=b,this.setSize(F,ie,!1))},this.getSize=function(b){return b.set(F,ie)},this.setSize=function(b,z,Y=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=b,ie=z,t.width=Math.floor(b*W),t.height=Math.floor(z*W),Y===!0&&(t.style.width=b+"px",t.style.height=z+"px"),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(F*W,ie*W).floor()},this.setDrawingBufferSize=function(b,z,Y){F=b,ie=z,W=Y,t.width=Math.floor(b*Y),t.height=Math.floor(z*Y),this.setViewport(0,0,b,z)},this.getCurrentViewport=function(b){return b.copy(U)},this.getViewport=function(b){return b.copy(we)},this.setViewport=function(b,z,Y,q){b.isVector4?we.set(b.x,b.y,b.z,b.w):we.set(b,z,Y,q),fe.viewport(U.copy(we).multiplyScalar(W).round())},this.getScissor=function(b){return b.copy(Je)},this.setScissor=function(b,z,Y,q){b.isVector4?Je.set(b.x,b.y,b.z,b.w):Je.set(b,z,Y,q),fe.scissor(G.copy(Je).multiplyScalar(W).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(b){fe.setScissorTest(ct=b)},this.setOpaqueSort=function(b){ae=b},this.setTransparentSort=function(b){pe=b},this.getClearColor=function(b){return b.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor(...arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,Y=!0){let q=0;if(b){let k=!1;if(L!==null){let de=L.texture.format;k=de===Ic||de===Cc||de===Rc}if(k){let de=L.texture.type,De=de===vi||de===cs||de===Or||de===Vs||de===wc||de===Ac,Be=_e.getClearColor(),ze=_e.getClearAlpha(),et=Be.r,tt=Be.g,Ze=Be.b;De?(m[0]=et,m[1]=tt,m[2]=Ze,m[3]=ze,C.clearBufferuiv(C.COLOR,0,m)):(y[0]=et,y[1]=tt,y[2]=Ze,y[3]=ze,C.clearBufferiv(C.COLOR,0,y))}else q|=C.COLOR_BUFFER_BIT}z&&(q|=C.DEPTH_BUFFER_BIT),Y&&(q|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",re,!1),t.removeEventListener("webglcontextrestored",Le,!1),t.removeEventListener("webglcontextcreationerror",Ie,!1),_e.dispose(),Ce.dispose(),Xe.dispose(),Re.dispose(),E.dispose(),X.dispose(),Z.dispose(),Et.dispose(),B.dispose(),Oe.dispose(),J.dispose(),J.removeEventListener("sessionstart",Vi),J.removeEventListener("sessionend",gs),Un.stop()};function re(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Le(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;let b=qe.autoReset,z=K.enabled,Y=K.autoUpdate,q=K.needsUpdate,k=K.type;Ae(),qe.autoReset=b,K.enabled=z,K.autoUpdate=Y,K.needsUpdate=q,K.type=k}function Ie(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function nt(b){let z=b.target;z.removeEventListener("dispose",nt),_t(z)}function _t(b){wt(b),Re.remove(b)}function wt(b){let z=Re.get(b).programs;z!==void 0&&(z.forEach(function(Y){Oe.releaseProgram(Y)}),b.isShaderMaterial&&Oe.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,Y,q,k,de){z===null&&(z=pt);let De=k.isMesh&&k.matrixWorld.determinant()<0,Be=Qo(b,z,Y,q,k);fe.setMaterial(q,De);let ze=Y.index,et=1;if(q.wireframe===!0){if(ze=se.getWireframeAttribute(Y),ze===void 0)return;et=2}let tt=Y.drawRange,Ze=Y.attributes.position,gt=tt.start*et,vt=(tt.start+tt.count)*et;de!==null&&(gt=Math.max(gt,de.start*et),vt=Math.min(vt,(de.start+de.count)*et)),ze!==null?(gt=Math.max(gt,0),vt=Math.min(vt,ze.count)):Ze!=null&&(gt=Math.max(gt,0),vt=Math.min(vt,Ze.count));let Gt=vt-gt;if(Gt<0||Gt===1/0)return;Et.setup(k,q,Be,Y,ze);let Bt,yt=Te;if(ze!==null&&(Bt=Q.get(ze),yt=je,yt.setIndex(Bt)),k.isMesh)q.wireframe===!0?(fe.setLineWidth(q.wireframeLinewidth*ce()),yt.setMode(C.LINES)):yt.setMode(C.TRIANGLES);else if(k.isLine){let $e=q.linewidth;$e===void 0&&($e=1),fe.setLineWidth($e*ce()),k.isLineSegments?yt.setMode(C.LINES):k.isLineLoop?yt.setMode(C.LINE_LOOP):yt.setMode(C.LINE_STRIP)}else k.isPoints?yt.setMode(C.POINTS):k.isSprite&&yt.setMode(C.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ls("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),yt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ue.get("WEBGL_multi_draw"))yt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let $e=k._multiDrawStarts,$t=k._multiDrawCounts,St=k._multiDrawCount,dn=ze?Q.get(ze).bytesPerElement:1,jn=Re.get(q).currentProgram.getUniforms();for(let fn=0;fn<St;fn++)jn.setValue(C,"_gl_DrawID",fn),yt.render($e[fn]/dn,$t[fn])}else if(k.isInstancedMesh)yt.renderInstances(gt,Gt,k.count);else if(Y.isInstancedBufferGeometry){let $e=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,$t=Math.min(Y.instanceCount,$e);yt.renderInstances(gt,Gt,$t)}else yt.render(gt,Gt)};function xt(b,z,Y){b.transparent===!0&&b.side===wn&&b.forceSinglePass===!1?(b.side=Tn,b.needsUpdate=!0,_s(b,z,Y),b.side=si,b.needsUpdate=!0,_s(b,z,Y),b.side=wn):_s(b,z,Y)}this.compile=function(b,z,Y=null){Y===null&&(Y=b),p=Xe.get(Y),p.init(z),_.push(p),Y.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),b!==Y&&b.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let q=new Set;return b.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let de=k.material;if(de)if(Array.isArray(de))for(let De=0;De<de.length;De++){let Be=de[De];xt(Be,Y,k),q.add(Be)}else xt(de,Y,k),q.add(de)}),p=_.pop(),q},this.compileAsync=function(b,z,Y=null){let q=this.compile(b,z,Y);return new Promise(k=>{function de(){if(q.forEach(function(De){Re.get(De).currentProgram.isReady()&&q.delete(De)}),q.size===0){k(b);return}setTimeout(de,10)}ue.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Rn=null;function Dn(b){Rn&&Rn(b)}function Vi(){Un.stop()}function gs(){Un.start()}let Un=new ff;Un.setAnimationLoop(Dn),typeof self<"u"&&Un.setContext(self),this.setAnimationLoop=function(b){Rn=b,J.setAnimationLoop(b),b===null?Un.stop():Un.start()},J.addEventListener("sessionstart",Vi),J.addEventListener("sessionend",gs),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(z),z=J.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,z,L),p=Xe.get(b,_.length),p.init(z),_.push(p),He.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),ee.setFromProjectionMatrix(He),Ue=this.localClippingEnabled,ge=P.init(this.clippingPlanes,Ue),g=Ce.get(b,M.length),g.init(),M.push(g),J.enabled===!0&&J.isPresenting===!0){let de=x.xr.getDepthSensingMesh();de!==null&&Wi(de,z,-1/0,x.sortObjects)}Wi(b,z,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(ae,pe),he=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,he&&_e.addToRenderList(g,b),this.info.render.frame++,ge===!0&&P.beginShadows();let Y=p.state.shadowsArray;K.render(Y,b,z),ge===!0&&P.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,k=g.transmissive;if(p.setupLights(),z.isArrayCamera){let de=z.cameras;if(k.length>0)for(let De=0,Be=de.length;De<Be;De++){let ze=de[De];Jn(q,k,b,ze)}he&&_e.render(b);for(let De=0,Be=de.length;De<Be;De++){let ze=de[De];ys(g,b,ze,ze.viewport)}}else k.length>0&&Jn(q,k,b,z),he&&_e.render(b),ys(g,b,z);L!==null&&R===0&&(A.updateMultisampleRenderTarget(L),A.updateRenderTargetMipmap(L)),b.isScene===!0&&b.onAfterRender(x,b,z),Et.resetDefaultState(),S=-1,v=null,_.pop(),_.length>0?(p=_[_.length-1],ge===!0&&P.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Wi(b,z,Y,q){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ee.intersectsSprite(b)){q&&Ge.setFromMatrixPosition(b.matrixWorld).applyMatrix4(He);let De=Z.update(b),Be=b.material;Be.visible&&g.push(b,De,Be,Y,Ge.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ee.intersectsObject(b))){let De=Z.update(b),Be=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ge.copy(b.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Ge.copy(De.boundingSphere.center)),Ge.applyMatrix4(b.matrixWorld).applyMatrix4(He)),Array.isArray(Be)){let ze=De.groups;for(let et=0,tt=ze.length;et<tt;et++){let Ze=ze[et],gt=Be[Ze.materialIndex];gt&&gt.visible&&g.push(b,De,gt,Y,Ge.z,Ze)}}else Be.visible&&g.push(b,De,Be,Y,Ge.z,null)}}let de=b.children;for(let De=0,Be=de.length;De<Be;De++)Wi(de[De],z,Y,q)}function ys(b,z,Y,q){let k=b.opaque,de=b.transmissive,De=b.transparent;p.setupLightsView(Y),ge===!0&&P.setGlobalState(x.clippingPlanes,Y),q&&fe.viewport(U.copy(q)),k.length>0&&Js(k,z,Y),de.length>0&&Js(de,z,Y),De.length>0&&Js(De,z,Y),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Jn(b,z,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new mi(1,1,{generateMipmaps:!0,type:ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float")?Fr:vi,minFilter:as,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Mt.workingColorSpace}));let de=p.state.transmissionRenderTarget[q.id],De=q.viewport||U;de.setSize(De.z*x.transmissionResolutionScale,De.w*x.transmissionResolutionScale);let Be=x.getRenderTarget();x.setRenderTarget(de),x.getClearColor(V),j=x.getClearAlpha(),j<1&&x.setClearColor(16777215,.5),x.clear(),he&&_e.render(Y);let ze=x.toneMapping;x.toneMapping=zi;let et=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),ge===!0&&P.setGlobalState(x.clippingPlanes,q),Js(b,Y,q),A.updateMultisampleRenderTarget(de),A.updateRenderTargetMipmap(de),ue.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let Ze=0,gt=z.length;Ze<gt;Ze++){let vt=z[Ze],Gt=vt.object,Bt=vt.geometry,yt=vt.material,$e=vt.group;if(yt.side===wn&&Gt.layers.test(q.layers)){let $t=yt.side;yt.side=Tn,yt.needsUpdate=!0,Wr(Gt,Y,q,Bt,yt,$e),yt.side=$t,yt.needsUpdate=!0,tt=!0}}tt===!0&&(A.updateMultisampleRenderTarget(de),A.updateRenderTargetMipmap(de))}x.setRenderTarget(Be),x.setClearColor(V,j),et!==void 0&&(q.viewport=et),x.toneMapping=ze}function Js(b,z,Y){let q=z.isScene===!0?z.overrideMaterial:null;for(let k=0,de=b.length;k<de;k++){let De=b[k],Be=De.object,ze=De.geometry,et=q===null?De.material:q,tt=De.group;Be.layers.test(Y.layers)&&Wr(Be,z,Y,ze,et,tt)}}function Wr(b,z,Y,q,k,de){b.onBeforeRender(x,z,Y,q,k,de),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),k.onBeforeRender(x,z,Y,q,b,de),k.transparent===!0&&k.side===wn&&k.forceSinglePass===!1?(k.side=Tn,k.needsUpdate=!0,x.renderBufferDirect(Y,z,q,k,b,de),k.side=si,k.needsUpdate=!0,x.renderBufferDirect(Y,z,q,k,b,de),k.side=wn):x.renderBufferDirect(Y,z,q,k,b,de),b.onAfterRender(x,z,Y,q,k,de)}function _s(b,z,Y){z.isScene!==!0&&(z=pt);let q=Re.get(b),k=p.state.lights,de=p.state.shadowsArray,De=k.state.version,Be=Oe.getParameters(b,k.state,de,z,Y),ze=Oe.getProgramCacheKey(Be),et=q.programs;q.environment=b.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(b.isMeshStandardMaterial?X:E).get(b.envMap||q.environment),q.envMapRotation=q.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,et===void 0&&(b.addEventListener("dispose",nt),et=new Map,q.programs=et);let tt=et.get(ze);if(tt!==void 0){if(q.currentProgram===tt&&q.lightsStateVersion===De)return Xr(b,Be),tt}else Be.uniforms=Oe.getUniforms(b),b.onBeforeCompile(Be,x),tt=Oe.acquireProgram(Be,ze),et.set(ze,tt),q.uniforms=Be.uniforms;let Ze=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ze.clippingPlanes=P.uniform),Xr(b,Be),q.needsLights=ta(b),q.lightsStateVersion=De,q.needsLights&&(Ze.ambientLightColor.value=k.state.ambient,Ze.lightProbe.value=k.state.probe,Ze.directionalLights.value=k.state.directional,Ze.directionalLightShadows.value=k.state.directionalShadow,Ze.spotLights.value=k.state.spot,Ze.spotLightShadows.value=k.state.spotShadow,Ze.rectAreaLights.value=k.state.rectArea,Ze.ltc_1.value=k.state.rectAreaLTC1,Ze.ltc_2.value=k.state.rectAreaLTC2,Ze.pointLights.value=k.state.point,Ze.pointLightShadows.value=k.state.pointShadow,Ze.hemisphereLights.value=k.state.hemi,Ze.directionalShadowMap.value=k.state.directionalShadowMap,Ze.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ze.spotShadowMap.value=k.state.spotShadowMap,Ze.spotLightMatrix.value=k.state.spotLightMatrix,Ze.spotLightMap.value=k.state.spotLightMap,Ze.pointShadowMap.value=k.state.pointShadowMap,Ze.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=tt,q.uniformsList=null,tt}function xs(b){if(b.uniformsList===null){let z=b.currentProgram.getUniforms();b.uniformsList=zr.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function Xr(b,z){let Y=Re.get(b);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function Qo(b,z,Y,q,k){z.isScene!==!0&&(z=pt),A.resetTextureUnits();let de=z.fog,De=q.isMeshStandardMaterial?z.environment:null,Be=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ps,ze=(q.isMeshStandardMaterial?X:E).get(q.envMap||De),et=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,tt=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ze=!!Y.morphAttributes.position,gt=!!Y.morphAttributes.normal,vt=!!Y.morphAttributes.color,Gt=zi;q.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Gt=x.toneMapping);let Bt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,yt=Bt!==void 0?Bt.length:0,$e=Re.get(q),$t=p.state.lights;if(ge===!0&&(Ue===!0||b!==v)){let Kt=b===v&&q.id===S;P.setState(q,b,Kt)}let St=!1;q.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==$t.state.version||$e.outputColorSpace!==Be||k.isBatchedMesh&&$e.batching===!1||!k.isBatchedMesh&&$e.batching===!0||k.isBatchedMesh&&$e.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&$e.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&$e.instancing===!1||!k.isInstancedMesh&&$e.instancing===!0||k.isSkinnedMesh&&$e.skinning===!1||!k.isSkinnedMesh&&$e.skinning===!0||k.isInstancedMesh&&$e.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&$e.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&$e.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&$e.instancingMorph===!1&&k.morphTexture!==null||$e.envMap!==ze||q.fog===!0&&$e.fog!==de||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==P.numPlanes||$e.numIntersection!==P.numIntersection)||$e.vertexAlphas!==et||$e.vertexTangents!==tt||$e.morphTargets!==Ze||$e.morphNormals!==gt||$e.morphColors!==vt||$e.toneMapping!==Gt||$e.morphTargetsCount!==yt)&&(St=!0):(St=!0,$e.__version=q.version);let dn=$e.currentProgram;St===!0&&(dn=_s(q,z,k));let jn=!1,fn=!1,bi=!1,Dt=dn.getUniforms(),zt=$e.uniforms;if(fe.useProgram(dn.program)&&(jn=!0,fn=!0,bi=!0),q.id!==S&&(S=q.id,fn=!0),jn||v!==b){fe.buffers.depth.getReversed()?(me.copy(b.projectionMatrix),Ud(me),Nd(me),Dt.setValue(C,"projectionMatrix",me)):Dt.setValue(C,"projectionMatrix",b.projectionMatrix),Dt.setValue(C,"viewMatrix",b.matrixWorldInverse);let cn=Dt.map.cameraPosition;cn!==void 0&&cn.setValue(C,We.setFromMatrixPosition(b.matrixWorld)),Ne.logarithmicDepthBuffer&&Dt.setValue(C,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Dt.setValue(C,"isOrthographic",b.isOrthographicCamera===!0),v!==b&&(v=b,fn=!0,bi=!0)}if(k.isSkinnedMesh){Dt.setOptional(C,k,"bindMatrix"),Dt.setOptional(C,k,"bindMatrixInverse");let Kt=k.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Dt.setValue(C,"boneTexture",Kt.boneTexture,A))}k.isBatchedMesh&&(Dt.setOptional(C,k,"batchingTexture"),Dt.setValue(C,"batchingTexture",k._matricesTexture,A),Dt.setOptional(C,k,"batchingIdTexture"),Dt.setValue(C,"batchingIdTexture",k._indirectTexture,A),Dt.setOptional(C,k,"batchingColorTexture"),k._colorsTexture!==null&&Dt.setValue(C,"batchingColorTexture",k._colorsTexture,A));let On=Y.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&be.update(k,Y,dn),(fn||$e.receiveShadow!==k.receiveShadow)&&($e.receiveShadow=k.receiveShadow,Dt.setValue(C,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(zt.envMap.value=ze,zt.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(zt.envMapIntensity.value=z.environmentIntensity),fn&&(Dt.setValue(C,"toneMappingExposure",x.toneMappingExposure),$e.needsLights&&ea(zt,bi),de&&q.fog===!0&&ye.refreshFogUniforms(zt,de),ye.refreshMaterialUniforms(zt,q,W,ie,p.state.transmissionRenderTarget[b.id]),zr.upload(C,xs($e),zt,A)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(zr.upload(C,xs($e),zt,A),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Dt.setValue(C,"center",k.center),Dt.setValue(C,"modelViewMatrix",k.modelViewMatrix),Dt.setValue(C,"normalMatrix",k.normalMatrix),Dt.setValue(C,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Kt=q.uniformsGroups;for(let cn=0,N=Kt.length;cn<N;cn++){let O=Kt[cn];B.update(O,dn),B.bind(O,dn)}}return dn}function ea(b,z){b.ambientLightColor.needsUpdate=z,b.lightProbe.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function ta(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,z,Y){Re.get(b.texture).__webglTexture=z,Re.get(b.depthTexture).__webglTexture=Y;let q=Re.get(b);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=Y===void 0,q.__autoAllocateDepthBuffer||ue.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,z){let Y=Re.get(b);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0};let Lt=C.createFramebuffer();this.setRenderTarget=function(b,z=0,Y=0){L=b,T=z,R=Y;let q=!0,k=null,de=!1,De=!1;if(b){let ze=Re.get(b);if(ze.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(C.FRAMEBUFFER,null),q=!1;else if(ze.__webglFramebuffer===void 0)A.setupRenderTarget(b);else if(ze.__hasExternalTextures)A.rebindTextures(b,Re.get(b.texture).__webglTexture,Re.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ze=b.depthTexture;if(ze.__boundDepthTexture!==Ze){if(Ze!==null&&Re.has(Ze)&&(b.width!==Ze.image.width||b.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(b)}}let et=b.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(De=!0);let tt=Re.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(tt[z])?k=tt[z][Y]:k=tt[z],de=!0):b.samples>0&&A.useMultisampledRTT(b)===!1?k=Re.get(b).__webglMultisampledFramebuffer:Array.isArray(tt)?k=tt[Y]:k=tt,U.copy(b.viewport),G.copy(b.scissor),H=b.scissorTest}else U.copy(we).multiplyScalar(W).floor(),G.copy(Je).multiplyScalar(W).floor(),H=ct;if(Y!==0&&(k=Lt),fe.bindFramebuffer(C.FRAMEBUFFER,k)&&q&&fe.drawBuffers(b,k),fe.viewport(U),fe.scissor(G),fe.setScissorTest(H),de){let ze=Re.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+z,ze.__webglTexture,Y)}else if(De){let ze=Re.get(b.texture),et=z;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,ze.__webglTexture,Y,et)}else if(b!==null&&Y!==0){let ze=Re.get(b.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ze.__webglTexture,Y)}S=-1},this.readRenderTargetPixels=function(b,z,Y,q,k,de,De){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Re.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&De!==void 0&&(Be=Be[De]),Be){fe.bindFramebuffer(C.FRAMEBUFFER,Be);try{let ze=b.texture,et=ze.format,tt=ze.type;if(!Ne.textureFormatReadable(et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ne.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-q&&Y>=0&&Y<=b.height-k&&C.readPixels(z,Y,q,k,it.convert(et),it.convert(tt),de)}finally{let ze=L!==null?Re.get(L).__webglFramebuffer:null;fe.bindFramebuffer(C.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(b,z,Y,q,k,de,De){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Re.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&De!==void 0&&(Be=Be[De]),Be){let ze=b.texture,et=ze.format,tt=ze.type;if(!Ne.textureFormatReadable(et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ne.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=b.width-q&&Y>=0&&Y<=b.height-k){fe.bindFramebuffer(C.FRAMEBUFFER,Be);let Ze=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ze),C.bufferData(C.PIXEL_PACK_BUFFER,de.byteLength,C.STREAM_READ),C.readPixels(z,Y,q,k,it.convert(et),it.convert(tt),0);let gt=L!==null?Re.get(L).__webglFramebuffer:null;fe.bindFramebuffer(C.FRAMEBUFFER,gt);let vt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Dd(C,vt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ze),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,de),C.deleteBuffer(Ze),C.deleteSync(vt),de}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,z=null,Y=0){b.isTexture!==!0&&(ls("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,b=arguments[1]);let q=Math.pow(2,-Y),k=Math.floor(b.image.width*q),de=Math.floor(b.image.height*q),De=z!==null?z.x:0,Be=z!==null?z.y:0;A.setTexture2D(b,0),C.copyTexSubImage2D(C.TEXTURE_2D,Y,0,0,De,Be,k,de),fe.unbindTexture()};let Nn=C.createFramebuffer(),na=C.createFramebuffer();this.copyTextureToTexture=function(b,z,Y=null,q=null,k=0,de=null){b.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,b=arguments[1],z=arguments[2],de=arguments[3]||0,Y=null),de===null&&(k!==0?(ls("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),de=k,k=0):de=0);let De,Be,ze,et,tt,Ze,gt,vt,Gt,Bt=b.isCompressedTexture?b.mipmaps[de]:b.image;if(Y!==null)De=Y.max.x-Y.min.x,Be=Y.max.y-Y.min.y,ze=Y.isBox3?Y.max.z-Y.min.z:1,et=Y.min.x,tt=Y.min.y,Ze=Y.isBox3?Y.min.z:0;else{let On=Math.pow(2,-k);De=Math.floor(Bt.width*On),Be=Math.floor(Bt.height*On),b.isDataArrayTexture?ze=Bt.depth:b.isData3DTexture?ze=Math.floor(Bt.depth*On):ze=1,et=0,tt=0,Ze=0}q!==null?(gt=q.x,vt=q.y,Gt=q.z):(gt=0,vt=0,Gt=0);let yt=it.convert(z.format),$e=it.convert(z.type),$t;z.isData3DTexture?(A.setTexture3D(z,0),$t=C.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(A.setTexture2DArray(z,0),$t=C.TEXTURE_2D_ARRAY):(A.setTexture2D(z,0),$t=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,z.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,z.unpackAlignment);let St=C.getParameter(C.UNPACK_ROW_LENGTH),dn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),jn=C.getParameter(C.UNPACK_SKIP_PIXELS),fn=C.getParameter(C.UNPACK_SKIP_ROWS),bi=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Bt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Bt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,et),C.pixelStorei(C.UNPACK_SKIP_ROWS,tt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ze);let Dt=b.isDataArrayTexture||b.isData3DTexture,zt=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){let On=Re.get(b),Kt=Re.get(z),cn=Re.get(On.__renderTarget),N=Re.get(Kt.__renderTarget);fe.bindFramebuffer(C.READ_FRAMEBUFFER,cn.__webglFramebuffer),fe.bindFramebuffer(C.DRAW_FRAMEBUFFER,N.__webglFramebuffer);for(let O=0;O<ze;O++)Dt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Re.get(b).__webglTexture,k,Ze+O),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Re.get(z).__webglTexture,de,Gt+O)),C.blitFramebuffer(et,tt,De,Be,gt,vt,De,Be,C.DEPTH_BUFFER_BIT,C.NEAREST);fe.bindFramebuffer(C.READ_FRAMEBUFFER,null),fe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(k!==0||b.isRenderTargetTexture||Re.has(b)){let On=Re.get(b),Kt=Re.get(z);fe.bindFramebuffer(C.READ_FRAMEBUFFER,Nn),fe.bindFramebuffer(C.DRAW_FRAMEBUFFER,na);for(let cn=0;cn<ze;cn++)Dt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,On.__webglTexture,k,Ze+cn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,On.__webglTexture,k),zt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Kt.__webglTexture,de,Gt+cn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Kt.__webglTexture,de),k!==0?C.blitFramebuffer(et,tt,De,Be,gt,vt,De,Be,C.COLOR_BUFFER_BIT,C.NEAREST):zt?C.copyTexSubImage3D($t,de,gt,vt,Gt+cn,et,tt,De,Be):C.copyTexSubImage2D($t,de,gt,vt,et,tt,De,Be);fe.bindFramebuffer(C.READ_FRAMEBUFFER,null),fe.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else zt?b.isDataTexture||b.isData3DTexture?C.texSubImage3D($t,de,gt,vt,Gt,De,Be,ze,yt,$e,Bt.data):z.isCompressedArrayTexture?C.compressedTexSubImage3D($t,de,gt,vt,Gt,De,Be,ze,yt,Bt.data):C.texSubImage3D($t,de,gt,vt,Gt,De,Be,ze,yt,$e,Bt):b.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,de,gt,vt,De,Be,yt,$e,Bt.data):b.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,de,gt,vt,Bt.width,Bt.height,yt,Bt.data):C.texSubImage2D(C.TEXTURE_2D,de,gt,vt,De,Be,yt,$e,Bt);C.pixelStorei(C.UNPACK_ROW_LENGTH,St),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,dn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,jn),C.pixelStorei(C.UNPACK_SKIP_ROWS,fn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,bi),de===0&&z.generateMipmaps&&C.generateMipmap($t),fe.unbindTexture()},this.copyTextureToTexture3D=function(b,z,Y=null,q=null,k=0){return b.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,q=arguments[1]||null,b=arguments[2],z=arguments[3],k=arguments[4]||0),ls('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,z,Y,q,k)},this.initRenderTarget=function(b){Re.get(b).__webglFramebuffer===void 0&&A.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),fe.unbindTexture()},this.resetState=function(){T=0,R=0,L=null,fe.reset(),Et.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}}});function z_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function k_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function G_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Mf),this.state=Ut.NONE;break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function V_(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case rs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ut.DOLLY;break;case rs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ut.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ut.ROTATE}break;case rs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ut.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ut.PAN}break;default:this.state=Ut.NONE}this.state!==Ut.NONE&&this.dispatchEvent($h)}function W_(i){switch(this.state){case Ut.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ut.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ut.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function X_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ut.NONE||(i.preventDefault(),this.dispatchEvent($h),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Mf))}function Y_(i){this.enabled!==!1&&this._handleKeyDown(i)}function q_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case os.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Ut.TOUCH_ROTATE;break;case os.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Ut.TOUCH_PAN;break;default:this.state=Ut.NONE}break;case 2:switch(this.touches.TWO){case os.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ut.TOUCH_DOLLY_PAN;break;case os.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ut.TOUCH_DOLLY_ROTATE;break;default:this.state=Ut.NONE}break;default:this.state=Ut.NONE}this.state!==Ut.NONE&&this.dispatchEvent($h)}function Z_(i){switch(this._trackPointer(i),this.state){case Ut.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ut.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ut.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ut.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ut.NONE}}function $_(i){this.enabled!==!1&&i.preventDefault()}function K_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function J_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var xf,$h,Mf,ul,vf,H_,tn,Pn,Ut,Zh,dl,Ef=Ai(()=>{hl();xf={type:"change"},$h={type:"start"},Mf={type:"end"},ul=new Oi,vf=new Xn,H_=Math.cos(70*Vt.DEG2RAD),tn=new w,Pn=2*Math.PI,Ut={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zh=1e-6,dl=class extends ko{constructor(e,t=null){super(e,t),this.state=Ut.NONE,this.enabled=!0,this.target=new w,this.cursor=new w,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:rs.ROTATE,MIDDLE:rs.DOLLY,RIGHT:rs.PAN},this.touches={ONE:os.ROTATE,TWO:os.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new w,this._lastQuaternion=new bn,this._lastTargetPosition=new w,this._quat=new bn().setFromUnitVectors(e.up,new w(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ur,this._sphericalDelta=new Ur,this._scale=1,this._panOffset=new w,this._rotateStart=new ne,this._rotateEnd=new ne,this._rotateDelta=new ne,this._panStart=new ne,this._panEnd=new ne,this._panDelta=new ne,this._dollyStart=new ne,this._dollyEnd=new ne,this._dollyDelta=new ne,this._dollyDirection=new w,this._mouse=new ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=k_.bind(this),this._onPointerDown=z_.bind(this),this._onPointerUp=G_.bind(this),this._onContextMenu=$_.bind(this),this._onMouseWheel=X_.bind(this),this._onKeyDown=Y_.bind(this),this._onTouchStart=q_.bind(this),this._onTouchMove=Z_.bind(this),this._onMouseDown=V_.bind(this),this._onMouseMove=W_.bind(this),this._interceptControlDown=K_.bind(this),this._interceptControlUp=J_.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xf),this.update(),this.state=Ut.NONE}update(e=null){let t=this.object.position;tn.copy(t).sub(this.target),tn.applyQuaternion(this._quat),this._spherical.setFromVector3(tn),this.autoRotate&&this.state===Ut.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Pn:n>Math.PI&&(n-=Pn),s<-Math.PI?s+=Pn:s>Math.PI&&(s-=Pn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(tn.setFromSpherical(this._spherical),tn.applyQuaternion(this._quatInverse),t.copy(this.target).add(tn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=tn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new w(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new w(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=tn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(ul.origin.copy(this.object.position),ul.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(ul.direction))<H_?this.object.lookAt(this.target):(vf.setFromNormalAndCoplanarPoint(this.object.up,this.target),ul.intersectPlane(vf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Zh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zh||this._lastTargetPosition.distanceToSquared(this.target)>Zh?(this.dispatchEvent(xf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Pn/60*this.autoRotateSpeed*e:Pn/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){tn.setFromMatrixColumn(t,0),tn.multiplyScalar(-e),this._panOffset.add(tn)}_panUp(e,t){this.screenSpacePanning===!0?tn.setFromMatrixColumn(t,1):(tn.setFromMatrixColumn(t,0),tn.crossVectors(this.object.up,tn)),tn.multiplyScalar(e),this._panOffset.add(tn)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;tn.copy(s).sub(this.target);let r=tn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=e-n.left,r=t-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panStart.set(n,s)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let n=this._getSecondPointerPosition(e),s=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/t.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),s=.5*(e.pageY+t.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,s=e.pageY-t.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});function hs(i,e){if(typeof document>"u")return null;let t=document.createElement("canvas");return t.width=i,t.height=e,t}function us(i,e=!0){let t=new Me(i),n=new Uint8Array([Math.round(t.r*255),Math.round(t.g*255),Math.round(t.b*255),255]),s=new Mo(n,1,1,In);return e&&(s.colorSpace=rn),s.wrapS=Ni,s.wrapT=Ni,s.needsUpdate=!0,s}function ds(i,{repeatX:e=1,repeatY:t=1,srgb:n=!0,clamp:s=!1}={}){let r=new Fi(i);return r.wrapS=s?ii:Ni,r.wrapT=s?ii:Ni,r.repeat.set(e,t),r.anisotropy=4,n&&(r.colorSpace=rn),r.needsUpdate=!0,r}function fl(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Vr(){if(Gr)return Gr;if(typeof document>"u")return Gr={gingerbread:us(9328685,!0),gingerbreadBump:us(8421504,!1),chocolateRoof:us(3809812,!0),candyStripe:us(14041656,!0),peppermintSwirl:us(16448250,!0),plaque:us(2039068,!0),snowflake:us(16777215,!0),cobblestone:us(8146216,!0)},Gr;let i=hs(512,512),e=i.getContext("2d"),t=hs(512,512),n=t.getContext("2d"),s=e.createLinearGradient(0,0,512,512);s.addColorStop(0,"#b27440"),s.addColorStop(.5,"#a16635"),s.addColorStop(1,"#8e5629"),e.fillStyle=s,e.fillRect(0,0,512,512),n.fillStyle="#808080",n.fillRect(0,0,512,512);let r=fl(1225);for(let F=0;F<420;F++){let ie=r()*512,W=r()*512,ae=8+r()*24,pe=r()>.4;e.fillStyle=pe?"rgba(206, 144, 78, 0.11)":"rgba(98, 52, 20, 0.08)",e.beginPath(),e.arc(ie,W,ae,0,Math.PI*2),e.fill()}for(let F=0;F<6200;F++){let ie=r()*512,W=r()*512,ae=.8+r()*2.2,pe=r();pe<.38?(e.fillStyle="rgba(78, 38, 15, 0.32)",n.fillStyle="rgba(40, 40, 40, 0.55)"):pe<.76?(e.fillStyle="rgba(210, 150, 86, 0.32)",n.fillStyle="rgba(210, 210, 210, 0.45)"):(e.fillStyle="rgba(248, 224, 188, 0.28)",n.fillStyle="rgba(240, 240, 240, 0.55)"),e.fillRect(ie,W,ae,ae),n.fillRect(ie,W,ae,ae)}e.strokeStyle="rgba(80, 40, 14, 0.22)",e.lineWidth=10,e.strokeRect(5,5,502,502);let o=hs(512,512),a=o.getContext("2d");a.fillStyle="#331d10",a.fillRect(0,0,512,512);let c=fl(404),l=8,u=8,d=512/l,f=512/u;for(let F=-1;F<=l;F++){let ie=F%2===0?0:f*.5;for(let W=-1;W<=u+1;W++){let ae=W*f+ie,pe=F*d,we=.92+c()*.16,Je=Math.min(255,Math.round(62*we)),ct=Math.min(255,Math.round(37*we)),ee=Math.min(255,Math.round(22*we));a.beginPath(),a.moveTo(ae-f*.52,pe),a.lineTo(ae+f*.52,pe),a.lineTo(ae+f*.52,pe+d*.55),a.arc(ae,pe+d*.55,f*.52,0,Math.PI,!1),a.closePath(),a.fillStyle=`rgb(${Je},${ct},${ee})`,a.fill(),a.lineWidth=2.4,a.strokeStyle="#1e1008",a.stroke(),a.beginPath(),a.arc(ae,pe+d*.53,f*.45,.25,Math.PI-.25,!1),a.lineWidth=1.6,a.strokeStyle="rgba(246, 244, 240, 0.28)",a.stroke()}}for(let F=0;F<1400;F++)a.fillStyle=`rgba(250, 250, 250, ${.05+c()*.18})`,a.fillRect(c()*512,c()*512,1.5,1.5);let h=hs(256,256),m=h.getContext("2d");m.fillStyle="#fafafa",m.fillRect(0,0,256,256),m.save(),m.translate(128,128),m.rotate(-Math.PI/4);for(let F=-360;F<360;F+=64)m.fillStyle="#d64238",m.fillRect(F,-360,28,720),m.fillStyle="#eb8d86",m.fillRect(F+33,-360,4,720);m.restore();let y=hs(256,256),g=y.getContext("2d");g.fillStyle="#fafafa",g.fillRect(0,0,256,256),g.save(),g.translate(128,128);let p=6;for(let F=0;F<p;F++){let ie=F*Math.PI*2/p;g.beginPath(),g.moveTo(0,0);for(let W=0;W<=24;W++){let ae=W/24,pe=ae*124,we=ie+ae*1.15;g.lineTo(Math.cos(we)*pe,Math.sin(we)*pe)}for(let W=24;W>=0;W--){let ae=W/24,pe=ae*124,we=ie+ae*1.15+.44;g.lineTo(Math.cos(we)*pe,Math.sin(we)*pe)}g.closePath(),g.fillStyle="#d64238",g.fill()}g.beginPath(),g.arc(0,0,18,0,Math.PI*2),g.fillStyle="#fafafa",g.fill(),g.beginPath(),g.arc(0,0,120,0,Math.PI*2),g.lineWidth=8,g.strokeStyle="#fafafa",g.stroke(),g.restore();let M=hs(1024,256),_=M.getContext("2d");_.fillStyle="#181615",_.fillRect(0,0,1024,256);let x=fl(77);for(let F=0;F<256;F+=2)_.fillStyle=`rgba(255,255,255,${.01+x()*.015})`,_.fillRect(0,F,1024,1);_.strokeStyle="#3d3a39",_.lineWidth=4,_.strokeRect(14,14,996,228),_.strokeStyle="#2e2c2b",_.lineWidth=2,_.strokeRect(26,26,972,204);let I=[[52,52],[972,52],[52,204],[972,204]];for(let[F,ie]of I)_.beginPath(),_.arc(F,ie,9,0,Math.PI*2),_.fillStyle="#262423",_.fill(),_.lineWidth=2,_.strokeStyle="#5c5754",_.stroke(),_.beginPath(),_.moveTo(F-5,ie),_.lineTo(F+5,ie),_.strokeStyle="#101010",_.stroke();_.beginPath(),_.arc(166,86,10,0,Math.PI*2),_.fillStyle="#ef6f2e",_.fill(),_.fillStyle="#fafafa",_.font='500 38px "Geist Mono", "JetBrains Mono", ui-monospace, monospace',_.textAlign="left",_.textBaseline="middle",_.fillText("FACTORY // SECTOR 12",194,88),_.fillStyle="#fafafa",_.font='400 60px "Geist", "Inter", system-ui, sans-serif',_.textAlign="center",_.fillText("GINGERBREAD VILLAGE",512,168),_.beginPath(),_.arc(858,86,8,0,Math.PI*2),_.fillStyle="#a0ca92",_.fill();let T=hs(128,128),R=T.getContext("2d"),L=R.createRadialGradient(64,64,4,64,64,58);L.addColorStop(0,"rgba(255, 255, 255, 1.0)"),L.addColorStop(.28,"rgba(242, 249, 255, 0.72)"),L.addColorStop(.65,"rgba(220, 238, 255, 0.18)"),L.addColorStop(1,"rgba(220, 238, 255, 0.0)"),R.fillStyle=L,R.fillRect(0,0,128,128),R.save(),R.translate(64,64),R.strokeStyle="rgba(255, 255, 255, 0.92)",R.lineCap="round";for(let F=0;F<6;F++)R.save(),R.rotate(F*Math.PI/3),R.lineWidth=3.2,R.beginPath(),R.moveTo(0,0),R.lineTo(0,-44),R.stroke(),R.lineWidth=2.1,R.beginPath(),R.moveTo(0,-22),R.lineTo(-10,-32),R.moveTo(0,-22),R.lineTo(10,-32),R.moveTo(0,-34),R.lineTo(-7,-41),R.moveTo(0,-34),R.lineTo(7,-41),R.stroke(),R.restore();R.restore();let S=hs(512,512),v=S.getContext("2d");v.fillStyle="#dde5ee",v.fillRect(0,0,512,512);let U=fl(909),G=8,H=6,V=512/G,j=512/H;for(let F=0;F<G;F++){let ie=F%2*(j*.5);for(let W=-1;W<=H;W++){let ae=W*j+ie+5+(U()-.5)*4,pe=F*V+5+(U()-.5)*3,we=j-10,Je=V-10,ct=U();v.fillStyle=ct<.35?"#86532c":ct<.72?"#734422":"#976238",v.beginPath(),v.roundRect(ae,pe,we,Je,10),v.fill(),v.lineWidth=2,v.strokeStyle="rgba(255, 250, 245, 0.35)",v.stroke()}}return Gr={gingerbread:ds(i,{repeatX:1,repeatY:1,srgb:!0}),gingerbreadBump:ds(t,{repeatX:1,repeatY:1,srgb:!1}),chocolateRoof:ds(o,{repeatX:2,repeatY:2,srgb:!0}),candyStripe:ds(h,{repeatX:1,repeatY:2,srgb:!0}),peppermintSwirl:ds(y,{repeatX:1,repeatY:1,srgb:!0,clamp:!0}),plaque:ds(M,{repeatX:1,repeatY:1,srgb:!0,clamp:!0}),snowflake:ds(T,{repeatX:1,repeatY:1,srgb:!0,clamp:!0}),cobblestone:ds(S,{repeatX:3,repeatY:3,srgb:!0})},Gr}function bf(i="factory"){let e=Vr(),t=pl[i]||pl.factory;return{gingerbread:new Ke({map:e.gingerbread,bumpMap:e.gingerbreadBump,bumpScale:.032,roughness:.74,metalness:.02}),gingerbreadDark:new Ke({map:e.gingerbread,color:13674114,bumpMap:e.gingerbreadBump,bumpScale:.036,roughness:.78,metalness:.03}),roof:new Ke({map:e.chocolateRoof,roughness:.72,metalness:.05}),icing:new Ke({color:16447474,roughness:.34,metalness:.02}),snow:new Ke({color:16054524,roughness:.55,metalness:.02}),candyStripe:new Ke({map:e.candyStripe,roughness:.24,metalness:.06}),peppermint:new Ke({map:e.peppermintSwirl,roughness:.22,metalness:.06}),darkMetal:new Ke({color:2499362,roughness:.42,metalness:.55}),pretzel:new Ke({color:6042392,roughness:.62,metalness:.04}),windowLit:new Ke({color:16765084,emissive:new Me(15691566),emissiveIntensity:1.85,roughness:.18,metalness:.05}),accentPrimary:new Ke({color:t.primary,roughness:.28,metalness:.06}),accentSecondary:new Ke({color:t.secondary,roughness:.32,metalness:.04}),accentGem:new Ke({color:t.gem,roughness:.2,metalness:.05})}}function Kh(i,e=!0,t=!0){i.traverse(n=>{n.isMesh&&(n.castShadow=e,n.receiveShadow=t)})}function te(i,e,t,n=0,s=0,r=0,o=0,a=0,c=0){let l=new Ee(e,t);return l.position.set(n,s,r),l.rotation.set(o,a,c),l.castShadow=!0,l.receiveShadow=!0,i.add(l),l}function fs(i,e,t,n,s,r=0,o=0,a=0,c=0,l=0,u=0){let d=te(i,e,t,r,o,a,c,l,u);return d.userData.accentRole=n,s.push(d),d}function Zn(i,e,t,n,s,r){let o=new Ht(s,8,6);for(let a=0;a<n;a++){let c=n===1?.5:a/(n-1),l=Vt.lerp(e[0],t[0],c),u=Vt.lerp(e[1],t[1],c),d=Vt.lerp(e[2],t[2],c),f=new Ee(o,r);f.position.set(l,u,d),f.scale.set(1,.88,1),f.castShadow=!1,f.receiveShadow=!0,i.add(f)}}function Gi(i,e,t,n,s,r,o,a=7){let c=new ut;c.position.set(t,n,s),c.rotation.y=r;let l=new Ee(new Se(e,.1,.14),o);l.castShadow=!1,l.receiveShadow=!0,c.add(l);let u=new Ht(.068,7,6);for(let d=0;d<a;d++){let h=((a===1?.5:d/(a-1))-.5)*(e-.12),m=d%2===0?1.45:1.05,y=new Ee(u,o);y.position.set(h,-.055*m,.02),y.scale.set(.95,m,.85),c.add(y)}return i.add(c),c}function Xt(i,e,t,n,s,r,o,a,c,l,u={}){let d=new ut;d.position.set(n,s,r),d.rotation.y=o;let f=new Ee(new Se(e,t,.05),a);f.castShadow=!1,d.add(f);let h=.045,m=new Ee(new Se(e+h*2.2,h,.09),c);m.position.set(0,t/2+h*.3,.015);let y=new Ee(new Se(e+h*2.8,h*1.25,.13),c);y.position.set(0,-t/2-h*.35,.035);let g=new Ee(new Se(h,t+h,.085),c);g.position.set(-e/2-h*.35,0,.015);let p=new Ee(new Se(h,t+h,.085),c);if(p.position.set(e/2+h*.35,0,.015),d.add(m,y,g,p),u.pretzelCross){let M=Math.hypot(e,t)*.96,_=Math.atan2(t,e),x=new Ee(new Se(M,.032,.07),l);x.rotation.z=_,x.position.z=.018;let I=new Ee(new Se(M,.032,.07),l);I.rotation.z=-_,I.position.z=.018,d.add(x,I)}else{let M=new Ee(new Se(.032,t,.07),c);M.position.z=.018;let _=new Ee(new Se(e,.032,.07),c);_.position.z=.018,d.add(M,_)}return i.add(d),d}function Si(i,e,t,n,s,r,o,a){let c=new Ee(new Ht(s,10,8),r);return c.position.set(e,t+s*.65,n),c.scale.set(1,1.15,1),c.castShadow=!0,c.receiveShadow=!0,c.userData.accentRole=o,a.push(c),i.add(c),c}function $n(i,e,t,n,s,r,o,a){let c=new ut;c.position.set(e,t,n);let l=new Ee(new Ye(r,r,s,12),o);l.position.y=s/2,l.castShadow=!0,l.receiveShadow=!0;let u=new Ee(new Ye(r*1.4,r*1.25,.09,12),a);u.position.y=s-.02;let d=new Ee(new Ye(r*1.35,r*1.5,.09,12),a);return d.position.y=.045,c.add(l,u,d),i.add(c),c}function Ko(i,e,t){let n=new Ns;n.moveTo(-i/2,0),n.lineTo(0,e),n.lineTo(i/2,0),n.closePath();let s=new Pr(n,{depth:t,bevelEnabled:!1});return s.translate(0,0,-t/2),s.computeVertexNormals(),s}function Jh(i,e=15691566,t=15658734){let n=new ut;n.name="blueprint-wireframe",n.visible=!1;let s=new zn({color:e,transparent:!0,opacity:.9}),r=new zn({color:t,transparent:!0,opacity:.55});i.updateMatrixWorld(!0);let o=new bt().copy(i.matrixWorld).invert(),a=new bt,c=0;return i.traverse(l=>{if(!l.isMesh||!l.geometry)return;l.geometry.computeBoundingSphere();let u=l.geometry.boundingSphere;if(u&&u.radius<.055)return;let d=new Io(l.geometry,26),f=c%3===0?s:r,h=new Ls(d,f);a.multiplyMatrices(o,l.matrixWorld),h.matrixAutoUpdate=!1,h.matrix.copy(a),h.raycast=()=>{},n.add(h),c+=1}),i.add(n),n}function Tf(i=9.2,e=8.55){let t=Vr(),n=new ut;n.name="snowglobe-pedestal";let s=new Ke({color:1841689,roughness:.44,metalness:.52}),r=new Ke({color:3091498,roughness:.34,metalness:.68}),o=new Ke({color:5722702,roughness:.28,metalness:.78}),a=Math.max(i+.14,e+.78),c=e+.03,l=[new ne(0,-2.35),new ne(a+.45,-2.35),new ne(a+.45,-2.18),new ne(a+.22,-2.02),new ne(a+.05,-1.96),new ne(a-.14,-1.84),new ne(a-.16,-.44),new ne(a+.04,-.26),new ne(a+.12,-.04),new ne(a+.04,.24),new ne(c,.24),new ne(c-.05,0),new ne(0,0)],u=new Co(l,72),d=new Ee(u,s);d.castShadow=!0,d.receiveShadow=!0,n.add(d);let f=[{r:a+.34,tube:.045,y:-2.1,mat:o},{r:a-.12,tube:.035,y:-1.84,mat:r},{r:a-.12,tube:.035,y:-.44,mat:o},{r:a+.09,tube:.04,y:.15,mat:o}];for(let G of f){let H=new Ee(new Ft(G.r,G.tube,12,72),G.mat);H.rotation.x=Math.PI/2,H.position.y=G.y,n.add(H)}let h=a-.11,m=new Ye(h,h,.82,36,1,!0,-.25,.5),y=new Ke({map:t.plaque,emissiveMap:t.plaque,emissive:new Me(16777215),emissiveIntensity:.28,roughness:.42,metalness:.24}),g=new Ee(m,y);g.position.y=-1.14,n.add(g);for(let G of[-.71,-1.57]){let H=new Ye(h+.03,h+.03,.045,28,1,!0,-.26,.52),V=new Ee(H,o);V.position.y=G,n.add(V)}let p=[],M=16,_=a+.11,x=new Ht(.055,10,8),I=new Ye(.08,.085,.05,10);for(let G=0;G<M;G++){let H=G/M*Math.PI*2+Math.PI/M,V=G%2===0,j=V?15691566:10537618,F=new Ee(I,r);F.position.set(Math.sin(H)*(_-.02),-.02,Math.cos(H)*(_-.02)),F.rotation.z=-Math.sin(H)*(Math.PI/2),F.rotation.x=Math.cos(H)*(Math.PI/2),n.add(F);let ie=new Ke({color:j,emissive:new Me(j),emissiveIntensity:1.5,roughness:.2,metalness:.1}),W=new Ee(x,ie);W.position.set(Math.sin(H)*_,-.02,Math.cos(H)*_),W.userData.ledIndex=G,W.userData.isOrange=V,n.add(W),p.push(W)}let T=1.4,R=Math.acos(-T/i)+.035,L=new Ht(i,64,40,0,Math.PI*2,0,R),S=new Bs({color:15660799,transparent:!0,opacity:.14,roughness:.06,metalness:.05,reflectivity:.94,clearcoat:1,clearcoatRoughness:.04,depthWrite:!1,side:si}),v=new Ee(L,S);v.name="snowglobe-glass-dome",v.position.y=T,v.renderOrder=10,v.raycast=()=>{};function U(G,H="midnight"){let V=H==="aurora"?2.8:1.7;for(let j=0;j<p.length;j++){let F=p[j],ie=.5+.5*Math.sin(G*V-j*.42),W=H==="aurora"&&!F.userData.isOrange?1.45:.95;F.material.emissiveIntensity=W+ie*1.15}}return{pedestalGroup:n,glassDomeMesh:v,ringLedMeshes:p,updatePedestal:U}}function wf(i){let e=i.defaultAccent||"factory",t=bf(e),n=new ut;n.name=`hero-${i.id}`;let s=[],r=[],o=[t.windowLit],a=[],c=null;function l(f,h){let m=new Ee(new Ye(f,f*1.07,.24,16),t.snow);m.scale.set(1,1,h/f),m.position.y=-.02,m.receiveShadow=!0,n.add(m)}function u(f,h,m,y=.72,g=.26){te(n,new Se(g,y,g),t.gingerbreadDark,f,h+y/2,m),te(n,new Se(g+.08,.1,g+.08),t.icing,f,h+y+.02,m),Zn(n,[f-g*.35,h+y+.07,m],[f+g*.35,h+y+.07,m],3,.048,t.icing),s.push({x:f,y:h+y+.14,z:m})}if(i.id==="hq"){l(1.55,1.4),te(n,new Se(2.2,1.38,1.9),t.gingerbread,0,.74,0);for(let p of[-1.08,1.08])for(let M of[-.93,.93])te(n,new Se(.11,1.36,.11),t.icing,p,.74,M);let f=Ko(2.58,1.48,2.16);te(n,f,t.roof,0,1.4,0),Gi(n,2.22,-1.26,1.42,0,Math.PI/2,t.icing,9),Gi(n,2.22,1.26,1.42,0,Math.PI/2,t.icing,9),Zn(n,[-1.26,1.43,1.08],[0,2.88,1.08],10,.062,t.icing),Zn(n,[1.26,1.43,1.08],[0,2.88,1.08],10,.062,t.icing),Zn(n,[0,2.9,-1.04],[0,2.9,1.04],11,.065,t.icing),te(n,new Ye(.14,.22,.24,12),t.icing,0,3,0),n.userData.crownAnchor={x:0,y:3.16,z:0};for(let p of[-1.22,1.22])te(n,new Ye(.24,.28,1.56,12),t.gingerbreadDark,p,.82,.78),te(n,new Ft(.26,.045,8,16),t.icing,p,1.6,.78,Math.PI/2,0,0),te(n,new Yn(.32,.72,12),t.roof,p,1.98,.78),Si(n,p,2.34,.78,.1,t.accentPrimary,"primary",a),Xt(n,.2,.34,p,1.02,1.04,0,t.windowLit,t.icing,t.pretzel);te(n,new Se(.84,.12,.42),t.snow,0,.1,1.12),te(n,new Se(.56,.78,.12),t.windowLit,0,.54,.94),te(n,new Ft(.32,.065,8,16,Math.PI),t.icing,0,.92,.98),$n(n,-.36,.14,1.02,.82,.055,t.candyStripe,t.icing),$n(n,.36,.14,1.02,.82,.055,t.candyStripe,t.icing);let h=new ut;h.position.set(0,2.02,1.11);let m=new Ee(new Ye(.34,.34,.09,20),t.peppermint);m.rotation.x=Math.PI/2,h.add(m);let y=new Se(.11,.11,.09);for(let p=0;p<8;p++){let M=p*Math.PI*2/8,_=fs(h,y,t.accentPrimary,"primary",a,Math.cos(M)*.37,Math.sin(M)*.37,0,0,0,M);_.castShadow=!1}let g=new Ee(new Ye(.1,.1,.14,12),t.darkMetal);g.rotation.x=Math.PI/2,h.add(g),n.add(h),r.push({mesh:h,axis:"z",speed:.55});for(let p of[-.42,.32])Xt(n,.36,.42,-1.11,.82,p,-Math.PI/2,t.windowLit,t.icing,t.pretzel),Xt(n,.36,.42,1.11,.82,p,Math.PI/2,t.windowLit,t.icing,t.pretzel);Xt(n,.48,.48,0,.84,-.96,Math.PI,t.windowLit,t.icing,t.pretzel);for(let p=-3;p<=3;p++)Si(n,0,2.93,p*.28,.072,p%2===0?t.accentPrimary:t.accentGem,p%2===0?"primary":"gem",a);u(-.68,2.02,-.52,.72,.26),u(.68,2.02,-.52,.66,.24),c=new _n(16749128,2.4,5.8,2),c.position.set(0,1.25,1.65),c.userData.baseIntensity=2.4,n.add(c)}else if(i.id==="foundry"){l(1.38,1.22),te(n,new Se(1.86,1.24,1.48),t.gingerbread,-.1,.66,0);let f=Ko(1.06,.76,1.66);te(n,f,t.roof,-.56,1.26,0),te(n,f,t.roof,.36,1.26,0),Gi(n,1.68,-1.08,1.26,0,Math.PI/2,t.icing,7),Gi(n,1.68,.88,1.26,0,Math.PI/2,t.icing,7),Zn(n,[-.56,2.04,-.78],[-.56,2.04,.78],8,.052,t.icing),Zn(n,[.36,2.04,-.78],[.36,2.04,.78],8,.052,t.icing);for(let g of[-.42,.22]){te(n,new Ye(.32,.34,1.54,16),t.icing,-1.16,.8,g),te(n,new Ht(.32,16,10,0,Math.PI*2,0,Math.PI/2),t.snow,-1.16,1.56,g);for(let p of[.46,.96,1.38])te(n,new Ft(.33,.032,8,20),t.darkMetal,-1.16,p,g,Math.PI/2,0,0);Si(n,-1.16,1.88,g,.075,t.accentGem,"gem",a)}let h=new ut;h.position.set(.95,.74,0);let m=new Ee(new Ft(.56,.06,10,24),t.candyStripe);m.rotation.y=Math.PI/2,h.add(m);let y=new Ee(new Ye(.22,.22,.16,16),t.peppermint);y.rotation.z=Math.PI/2,h.add(y);for(let g=0;g<8;g++){let p=g*Math.PI*2/8,M=new Ee(new Se(.06,1.08,.055),t.pretzel);M.rotation.x=p,h.add(M);let _=fs(h,new Se(.22,.13,.045),t.accentPrimary,"primary",a,0,Math.cos(p)*.56,Math.sin(p)*.56,p,0,0);_.castShadow=!1}n.add(h),r.push({mesh:h,axis:"x",speed:1.05}),te(n,new Se(.56,.44,.14),t.darkMetal,-.35,.36,.74),te(n,new Se(.42,.28,.16),t.windowLit,-.35,.34,.75),Xt(n,.4,.4,.38,.78,.75,0,t.windowLit,t.icing,t.pretzel),Xt(n,.4,.4,-.35,.9,.75,0,t.windowLit,t.icing,t.pretzel),Xt(n,.44,.38,-.1,.78,-.75,Math.PI,t.windowLit,t.icing,t.pretzel),u(.45,1.65,-.32,.96,.3),c=new _n(16748098,2,5.2,2),c.position.set(.1,.95,1.35),c.userData.baseIntensity=2,n.add(c)}else if(i.id==="observatory"){l(1.06,1.06),te(n,new Ye(.76,.92,1.92,16),t.gingerbread,0,1,0),te(n,new Ft(.86,.055,8,24),t.icing,0,.92,0,Math.PI/2,0,0),te(n,new Ye(.92,.84,.16,16),t.roof,0,1.98,0),te(n,new Ft(.92,.055,8,24),t.icing,0,2.08,0,Math.PI/2,0,0);for(let M=0;M<10;M++){let _=M/10*Math.PI*2;te(n,new Ye(.032,.032,.24,8),t.candyStripe,Math.cos(_)*.86,2.18,Math.sin(_)*.86)}let f=new ut;f.position.set(0,2.08,0);let h=new Ee(new Ht(.74,20,14,0,Math.PI*2,0,Math.PI/2),t.icing);h.castShadow=!0,f.add(h);let m=new Ee(new Se(.22,.56,.66),t.darkMetal);m.position.set(0,.34,.38),f.add(m);let y=new Ee(new Ye(.11,.14,.92,12),t.darkMetal);y.rotation.x=Math.PI/2-.38,y.position.set(0,.44,.64),f.add(y);let g=fs(f,new Ye(.125,.125,.08,12),t.accentGem,"gem",a,0,.61,1.04,Math.PI/2-.38,0,0);g.castShadow=!1,te(f,new Ye(.04,.06,.34,8),t.darkMetal,0,.88,0);let p=new Ee(new Ht(.12,12,10),t.windowLit);p.position.set(0,1.1,0),f.add(p);for(let M=0;M<8;M++){let _=M/8*Math.PI*2;Si(f,Math.cos(_)*.74,.02,Math.sin(_)*.74,.075,M%2===0?t.accentGem:t.accentPrimary,M%2===0?"gem":"primary",a)}n.add(f),r.push({mesh:f,axis:"y",speed:.42}),te(n,new Se(.42,.64,.14),t.pretzel,0,.38,.86),te(n,new Se(.28,.46,.16),t.windowLit,0,.4,.87);for(let M=0;M<4;M++){let _=M*Math.PI/2+Math.PI/4;Xt(n,.28,.42,Math.sin(_)*.82,1.42,Math.cos(_)*.82,_,t.windowLit,t.icing,t.pretzel)}u(-.76,1.1,-.35,.62,.2),c=new _n(16751186,2,5.2,2),c.position.set(0,2.95,.5),c.userData.baseIntensity=2,n.add(c)}else if(i.id==="cottage"){l(1.24,1.18),te(n,new Se(1.56,1.06,1.38),t.gingerbread,0,.58,-.05);let f=Ko(2.04,1.28,1.88);te(n,f,t.roof,0,1.05,.08),Gi(n,1.92,-.99,1.07,.08,Math.PI/2,t.icing,8),Gi(n,1.92,.99,1.07,.08,Math.PI/2,t.icing,8),Zn(n,[-.99,1.09,1.02],[0,2.34,1.02],9,.056,t.icing),Zn(n,[.99,1.09,1.02],[0,2.34,1.02],9,.056,t.icing),Zn(n,[0,2.36,-.82],[0,2.36,.98],9,.058,t.icing),te(n,new Se(1.52,.12,.48),t.snow,0,.1,.8),$n(n,-.66,.14,.92,.94,.058,t.candyStripe,t.icing),$n(n,.66,.14,.92,.94,.058,t.candyStripe,t.icing),te(n,new Se(.42,.68,.1),t.pretzel,-.26,.46,.65),te(n,new Bi(.11,12),t.windowLit,-.26,.58,.71),Xt(n,.44,.44,.34,.64,.66,0,t.windowLit,t.icing,t.pretzel,{pretzelCross:!0}),Xt(n,.36,.36,0,1.56,.99,0,t.windowLit,t.icing,t.pretzel,{pretzelCross:!0}),Xt(n,.44,.42,-.79,.62,-.05,-Math.PI/2,t.windowLit,t.icing,t.pretzel,{pretzelCross:!0}),Xt(n,.44,.42,.79,.62,-.05,Math.PI/2,t.windowLit,t.icing,t.pretzel,{pretzelCross:!0});for(let h=-2;h<=2;h++)Si(n,0,2.39,h*.32+.08,.072,h%2===0?t.accentPrimary:t.accentGem,h%2===0?"primary":"gem",a);u(.56,1.52,-.22,.86,.28),c=new _n(16749128,2.1,4.8,2),c.position.set(0,.85,1.25),c.userData.baseIntensity=2.1,n.add(c)}else if(i.id==="gatehouse"){l(1.75,.92);for(let y of[-1.14,1.14])te(n,new Ye(.46,.52,1.58,12),t.gingerbread,y,.82,0),te(n,new Ft(.48,.055,8,18),t.icing,y,1.62,0,Math.PI/2,0,0),te(n,new Yn(.62,.88,12),t.roof,y,2.08,0),Si(n,y,2.52,0,.11,t.accentPrimary,"primary",a),Xt(n,.26,.42,y,1.02,.49,0,t.windowLit,t.icing,t.pretzel),Xt(n,.26,.42,y,1.02,-.49,Math.PI,t.windowLit,t.icing,t.pretzel),$n(n,y*.64,.06,.22,1.32,.06,t.candyStripe,t.icing),$n(n,y*.64,.06,-.22,1.32,.06,t.candyStripe,t.icing);let f=new Ee(new Ft(1.06,.15,14,32,Math.PI),t.candyStripe);f.position.set(0,1.24,0),f.castShadow=!0,f.receiveShadow=!0,n.add(f);let h=new Ee(new Ft(1.22,.048,8,28,Math.PI),t.icing);h.position.set(0,1.24,0),n.add(h);let m=new Ee(new Ye(.28,.28,.12,20),t.peppermint);m.rotation.x=Math.PI/2,m.position.set(0,2.34,.04),n.add(m),te(n,new Ye(.025,.025,.36,8),t.darkMetal,0,2.02,0),te(n,new Ye(.14,.11,.24,6),t.windowLit,0,1.76,0),te(n,new Yn(.18,.1,6),t.darkMetal,0,1.92,0),u(-1.38,1.38,-.22,.56,.18),c=new _n(16749128,2.2,5.4,2),c.position.set(0,1.65,.15),c.userData.baseIntensity=2.2,n.add(c)}else{l(1.12,1.12),te(n,new Ye(.86,.96,.38,10),t.gingerbreadDark,0,.22,0),te(n,new Ye(.62,.88,1.88,10),t.gingerbread,0,1.32,0),te(n,new Ft(.76,.048,8,20),t.icing,0,1.24,0,Math.PI/2,0,0),te(n,new Ht(.68,16,12,0,Math.PI*2,0,Math.PI/2),t.roof,0,2.24,0),te(n,new Ft(.68,.055,8,20),t.icing,0,2.24,0,Math.PI/2,0,0),Si(n,0,2.92,0,.11,t.accentPrimary,"primary",a);let f=new ut;f.position.set(0,2.16,.72);let h=new Ee(new Ye(.18,.2,.18,16),t.peppermint);h.rotation.x=Math.PI/2,f.add(h);for(let m=0;m<4;m++){let y=new ut;y.rotation.z=m*Math.PI/2+Math.PI/4;let g=new Ee(new Se(.065,1.32,.05),t.pretzel);g.position.y=.68,y.add(g);let p=new Ee(new Se(.34,1.02,.032),t.icing);p.position.set(.19,.78,-.01),p.rotation.y=.14,y.add(p);for(let M=0;M<4;M++){let _=new Ee(new Se(.36,.032,.05),t.pretzel);_.position.set(.19,.4+M*.26,.01),y.add(_)}fs(y,new Ht(.06,8,6),t.accentPrimary,"primary",a,0,1.35,0),f.add(y)}n.add(f),r.push({mesh:f,axis:"z",speed:.92}),te(n,new Se(.4,.64,.12),t.pretzel,0,.42,.84),te(n,new Se(.24,.42,.14),t.windowLit,0,.44,.85),Xt(n,.3,.36,-.76,1.38,.12,-Math.PI/2,t.windowLit,t.icing,t.pretzel),Xt(n,.3,.36,.76,1.38,.12,Math.PI/2,t.windowLit,t.icing,t.pretzel),Xt(n,.34,.38,0,1.38,-.78,Math.PI,t.windowLit,t.icing,t.pretzel),u(-.74,1.35,-.28,.68,.22),c=new _n(16750156,1.9,4.8,2),c.position.set(0,1.1,1.3),c.userData.baseIntensity=1.9,n.add(c)}Kh(n,!0,!0);let d=Jh(n,15691566,15658734);return n.userData={...n.userData,entityType:"hero",id:i.id,code:i.code,name:i.name,accent:e,lightsOn:!0,chimneyOffsets:s,rotatingParts:r,windowMaterials:o,pointLight:c,accentMeshes:a,wireframeGroup:d},n}function Jo(i="D-01",e=0){let t=new ut;t.name=`droid-${i}`;let n=new ut;t.add(n);let s=new Ke({color:3683378,roughness:.42,metalness:.38}),r=new Ke({color:1315345,roughness:.38,metalness:.45}),o=new Ke({color:15658734,roughness:.32,metalness:.12}),a=new Ke({color:6051668,roughness:.36,metalness:.48}),c=new Ke({color:16757632,emissive:new Me(15691566),emissiveIntensity:1.95,roughness:.16,metalness:.08}),l=e%3===1?10537618:15691566,u=new Ke({color:l,emissive:new Me(l),emissiveIntensity:1.9,roughness:.2}),d=[],f=new Ye(.11,.11,.08,10);f.rotateZ(Math.PI/2);for(let M of[-.21,.21]){te(n,new Se(.09,.16,.36),s,M,.13,0),te(n,new Se(.098,.028,.34),o,M,.215,0);for(let _ of[-.11,.11]){let x=new Ee(f,a);x.position.set(M*1.15,.11,_),x.castShadow=!0,n.add(x),d.push(x)}}te(n,new Se(.36,.28,.3),s,0,.28,0),te(n,new Se(.39,.055,.33),o,0,.43,0),te(n,new Se(.34,.22,.28),o,0,.56,0),te(n,new Se(.36,.028,.3),o,0,.675,0),te(n,new Se(.28,.09,.04),r,0,.56,.135);let h=new Ee(new Se(.23,.046,.05),c);h.position.set(0,.56,.145),n.add(h),te(n,new Ye(.012,.016,.16,6),a,.11,.74,-.02);let m=new Ee(new Ht(.036,8,6),u);m.position.set(.11,.83,-.02),n.add(m);let y=[15691566,10537618,14041656],g=new Ke({color:y[e%y.length],roughness:.38,metalness:.06});for(let M of[-.21,.21])te(n,new Se(.055,.055,.22),a,M,.33,.14);te(n,new Se(.24,.15,.18),g,0,.34,.25),te(n,new Se(.255,.035,.195),o,0,.42,.25),Kh(t,!0,!0);let p=Jh(t,15691566,15658734);return t.userData={entityType:"droid",id:i,variant:e,visorMat:c,antennaLightMat:u,wheelMeshes:d,bodyGroup:n,wireframeGroup:p},t}function jh(i,e={}){let t=e.accent||"factory",n=!!e.isGhost;if(i==="factory-droid"){let h=Jo(e.id||"D-UNIT",e.variant||0);return h.userData.pieceType="factory-droid",h.userData.chimneyOffsets=[],h.userData.windowMaterials=[],h.userData.pointLight=null,h.userData.accentMeshes=[],h.userData.twinkleMeshes=[],h.userData.rotatingParts=[],n&&Sf(h),h}let s=bf(t),r=new ut;r.name=`piece-${i}`;let o=[],a=[],c=[],l=[],u=[],d=null;if(i==="ginger-cottage"){a.push(s.windowLit),te(r,new Se(.92,.66,.82),s.gingerbread,0,.33,0);let h=Ko(1.16,.62,.98);te(r,h,s.roof,0,.64,0),Gi(r,1,-.56,.66,0,Math.PI/2,s.icing,5),Gi(r,1,.56,.66,0,Math.PI/2,s.icing,5),Zn(r,[0,1.27,-.46],[0,1.27,.46],6,.044,s.icing),te(r,new Se(.24,.38,.08),s.pretzel,-.18,.2,.4),Xt(r,.26,.26,.2,.38,.42,0,s.windowLit,s.icing,s.pretzel),Xt(r,.26,.26,-.47,.38,0,-Math.PI/2,s.windowLit,s.icing,s.pretzel),Xt(r,.26,.26,.47,.38,0,Math.PI/2,s.windowLit,s.icing,s.pretzel);for(let m=-1;m<=1;m++)Si(r,0,1.29,m*.26,.058,m===0?s.accentPrimary:s.accentGem,m===0?"primary":"gem",c);te(r,new Se(.16,.42,.16),s.gingerbreadDark,.28,1.04,-.18),te(r,new Se(.22,.06,.22),s.icing,.28,1.26,-.18),o.push({x:.28,y:1.32,z:-.18})}else if(i==="cookie-tower"){a.push(s.windowLit),te(r,new Ye(.32,.42,1.24,8),s.gingerbread,0,.62,0),te(r,new Ft(.37,.045,8,16),s.icing,0,.66,0,Math.PI/2,0,0),te(r,new Ft(.34,.05,8,16),s.icing,0,1.24,0,Math.PI/2,0,0),te(r,new Yn(.46,.68,8),s.roof,0,1.58,0),Si(r,0,1.92,0,.095,s.accentPrimary,"primary",c);for(let h=0;h<4;h++){let m=h*Math.PI/2;te(r,new Se(.12,.3,.06),s.windowLit,Math.sin(m)*.35,.95,Math.cos(m)*.35,0,m,0)}te(r,new Se(.14,.32,.14),s.gingerbreadDark,-.32,1.18,-.12),o.push({x:-.32,y:1.38,z:-.12})}else if(i==="candy-chalet"){a.push(s.windowLit),te(r,new Se(.96,.34,.96),s.gingerbread,0,.17,0);let h=Ko(1.24,1.08,1.14);te(r,h,s.roof,0,.28,0),Zn(r,[-.6,.32,.58],[0,1.36,.58],7,.046,s.icing),Zn(r,[.6,.32,.58],[0,1.36,.58],7,.046,s.icing),$n(r,-.36,0,.58,.52,.042,s.candyStripe,s.icing),$n(r,.36,0,.58,.52,.042,s.candyStripe,s.icing),Xt(r,.34,.34,0,.66,.55,0,s.windowLit,s.icing,s.pretzel,{pretzelCross:!0}),te(r,new Se(.24,.34,.08),s.pretzel,0,.2,.49),te(r,new Se(.16,.38,.16),s.gingerbreadDark,-.26,1.1,-.22),te(r,new Se(.22,.06,.22),s.icing,-.26,1.3,-.22),o.push({x:-.26,y:1.36,z:-.22})}else if(i==="bakehouse-stall"){a.push(s.windowLit),te(r,new Se(1.04,.44,.62),s.gingerbread,0,.22,0),te(r,new Se(1.12,.07,.72),s.icing,0,.46,.03),$n(r,-.46,.46,.26,.56,.036,s.candyStripe,s.icing),$n(r,.46,.46,.26,.56,.036,s.candyStripe,s.icing),$n(r,-.46,.46,-.24,.52,.036,s.candyStripe,s.icing),$n(r,.46,.46,-.24,.52,.036,s.candyStripe,s.icing),te(r,new Se(1.18,.08,.82),s.candyStripe,0,1.02,.04,.2,0,0),Gi(r,1.16,0,.96,.44,0,s.icing,6),te(r,new Se(.68,.26,.05),s.windowLit,0,.72,-.22);let h=fs(r,new Ye(.11,.095,.18,12),s.accentPrimary,"primary",c,-.22,.58,.1);h.castShadow=!0,te(r,new Ye(.09,.09,.03,12),s.roof,-.22,.66,.1),te(r,new Ye(.14,.14,.03,12),s.icing,.22,.51,.1),Si(r,.22,.52,.1,.055,s.accentGem,"gem",c),o.push({x:-.22,y:.74,z:.1})}else if(i==="frosted-pine"){let h=new Ke({color:2772792,roughness:.82,metalness:.02});te(r,new Ye(.09,.13,.34,8),s.pretzel,0,.17,0);let m=[{y:.52,r:.52,h:.58},{y:.86,r:.42,h:.52},{y:1.16,r:.31,h:.44},{y:1.42,r:.2,h:.34}],y=[15691566,10537618,16448250],g=new Ht(.038,7,6);m.forEach((_,x)=>{if(te(r,new Yn(_.r,_.h,10),h,0,_.y,0),te(r,new Ft(_.r*.78,.036,6,14),s.snow,0,_.y-_.h*.34,0,Math.PI/2,0,0),x<3){let I=4-x;for(let T=0;T<I;T++){let R=T/I*Math.PI*2+x*.8,L=y[(T+x)%y.length],S=new Ke({color:L,emissive:new Me(L),emissiveIntensity:1.4,roughness:.2}),v=new Ee(g,S);v.position.set(Math.cos(R)*_.r*.82,_.y-_.h*.26,Math.sin(R)*_.r*.82),v.userData.twinklePhase=x*1.7+T*1.2,r.add(v),l.push(v)}}});let p=new Ke({color:16041299,emissive:new Me(15691566),emissiveIntensity:1.3,roughness:.22}),M=new Ee(new ts(.09,0),p);M.position.y=1.64,r.add(M),l.push(M)}else if(i==="candy-cane"){let h=new _i([new w(0,.04,0),new w(0,.88,0),new w(.05,1.15,0),new w(.22,1.22,0),new w(.36,1.08,0),new w(.37,.92,0)]),m=new Lr(h,28,.082,12,!1);te(r,m,s.candyStripe,-.1,0,0),te(r,new Ht(.082,10,8),s.icing,.27,.92,0),te(r,new Ye(.18,.24,.1,12),s.snow,-.1,.05,0)}else if(i==="peppermint-swirl"){te(r,new Ye(.042,.048,.84,10),s.icing,0,.42,0);let h=new Ee(new Ye(.36,.36,.12,24),s.peppermint);h.rotation.x=Math.PI/2,h.position.y=1.04,h.castShadow=!0,r.add(h),te(r,new Ft(.36,.042,8,24),s.icing,0,1.04,0),fs(r,new Se(.24,.09,.09),s.accentPrimary,"primary",c,0,.66,0),te(r,new Ye(.16,.22,.08,12),s.snow,0,.04,0)}else if(i==="gumdrop-cluster"){te(r,new Ye(.42,.48,.08,14),s.icing,0,.04,0);let h=[{x:0,z:-.06,r:.22,mat:s.accentPrimary,role:"primary"},{x:-.22,z:.16,r:.16,mat:s.accentGem,role:"gem"},{x:.21,z:.14,r:.18,mat:new Ke({color:14041656,roughness:.2,metalness:.05}),role:"secondary"}];for(let m of h){let y=new Ee(new Uo(m.r,1),m.mat);y.position.set(m.x,.06+m.r*.72,m.z),y.scale.set(1,1.18,1),y.castShadow=!0,y.userData.accentRole=m.role,c.push(y),r.add(y)}}else if(i==="peppermint-lamp")a.push(s.windowLit),te(r,new Ye(.14,.18,.14,10),s.darkMetal,0,.07,0),te(r,new Ye(.046,.056,1.18,10),s.candyStripe,0,.7,0),te(r,new Se(.32,.045,.045),s.darkMetal,.14,1.28,0),te(r,new Ye(.13,.095,.24,6),s.windowLit,.28,1.12,0),te(r,new Yn(.17,.11,6),s.darkMetal,.28,1.28,0),te(r,new Yn(.14,.07,6),s.snow,.28,1.32,0),n||(d=new _n(16749128,1.85,4.4,2),d.position.set(.28,1.12,0),d.userData.baseIntensity=1.85,r.add(d));else if(i==="droid-snowman"){a.push(s.windowLit),te(r,new Ht(.32,14,12),s.snow,0,.28,0),te(r,new Ht(.24,14,12),s.snow,0,.68,0),te(r,new Ht(.18,14,12),s.snow,0,.99,0),fs(r,new Ft(.18,.048,8,16),s.accentPrimary,"primary",c,0,.84,0,Math.PI/2,0,0),fs(r,new Se(.08,.24,.04),s.accentPrimary,"primary",c,.12,.72,.18,0,0,-.2),te(r,new Se(.32,.13,.14),s.darkMetal,0,1.01,.11);let h=new Ee(new Se(.08,.045,.04),s.windowLit);h.position.set(-.07,1.01,.175);let m=new Ee(new Se(.08,.045,.04),s.windowLit);m.position.set(.07,1.01,.175),r.add(h,m),te(r,new Ye(.012,.014,.18,6),s.darkMetal,0,1.24,0),te(r,new Ht(.036,8,6),s.windowLit,0,1.34,0),te(r,new Ye(.02,.02,.34,6),s.pretzel,-.32,.72,0,0,0,1.15),te(r,new Ye(.02,.02,.34,6),s.pretzel,.32,.72,0,0,0,-1.15)}else{a.push(s.windowLit),te(r,new Ft(.34,.095,8,16),s.gingerbreadDark,0,.1,0,Math.PI/2,0,0),te(r,new Ye(.045,.045,.44,8),s.pretzel,0,.14,0,Math.PI/2,0,.55),te(r,new Ye(.045,.045,.44,8),s.pretzel,0,.16,0,Math.PI/2,0,-.75);let h=new Ee(new Us(.18,0),s.windowLit);h.position.y=.22,h.userData.twinklePhase=.5,r.add(h),l.push(h),te(r,new Se(.76,.07,.24),s.gingerbread,0,.26,-.62),te(r,new Se(.78,.035,.26),s.snow,0,.31,-.62),te(r,new Se(.08,.24,.22),s.pretzel,-.3,.12,-.62),te(r,new Se(.08,.24,.22),s.pretzel,.3,.12,-.62),o.push({x:0,y:.42,z:0}),n||(d=new _n(16745528,2,4.6,2),d.position.set(0,.48,0),d.userData.baseIntensity=2,r.add(d))}Kh(r,!n,!n);let f=Jh(r,15691566,15658734);return r.userData={entityType:"placed",pieceType:i,accent:t,lightsOn:!0,chimneyOffsets:o,windowMaterials:a,pointLight:d,accentMeshes:c,wireframeGroup:f,twinkleMeshes:l,rotatingParts:u},n&&Sf(r),r}function Sf(i){let e=new Ke({color:10537618,emissive:new Me(10537618),emissiveIntensity:.45,transparent:!0,opacity:.42,roughness:.4,depthWrite:!1});i.traverse(t=>{t.isMesh&&(t.material=e,t.castShadow=!1,t.receiveShadow=!1,t.raycast=()=>{}),t.isLight&&(t.intensity=0,t.visible=!1)}),i.userData.wireframeGroup&&(i.userData.wireframeGroup.visible=!0,i.userData.wireframeGroup.traverse(t=>{t.isLineSegments&&t.material&&(t.material=t.material.clone(),t.material.color.setHex(10537618),t.material.opacity=.85)})),i.userData.isGhost=!0,i.userData.ghostMaterial=e,i.userData.setGhostValid=t=>{let n=t?10537618:15691566;e.color.setHex(n),e.emissive.setHex(n),i.userData.wireframeGroup&&i.userData.wireframeGroup.traverse(s=>{s.isLineSegments&&s.material&&s.material.color.setHex(n)})}}function Qh(){let i=Vr(),e=new ut;e.name="crown-star-spire",e.position.set(0,3.53,-2.7);let t=new Ke({color:16240480,emissive:new Me(15698990),emissiveIntensity:1.25,roughness:.18,metalness:.72});te(e,new Ye(.035,.08,.34,10),t,0,.17,0);let n=new Ns;for(let x=0;x<10;x++){let I=x*Math.PI/5+Math.PI/2,T=x%2===0?.38:.16,R=Math.cos(I)*T,L=Math.sin(I)*T;x===0?n.moveTo(R,L):n.lineTo(R,L)}n.closePath();let s=new Pr(n,{depth:.08,bevelEnabled:!0,bevelThickness:.03,bevelSize:.025,bevelSegments:2});s.center();let r=new Ee(s,t);r.position.y=.62,e.add(r);let o=new Ee(new Ft(.52,.018,8,32),new yn({color:16240480,transparent:!0,opacity:.65}));o.position.y=.62,o.rotation.x=Math.PI/3,e.add(o);let a=new _n(16764006,2.2,5.5,2);a.position.y=.65,e.add(a);let c=new ut;c.name="crown-candy-sleigh";let l=new ut;c.add(l);let u=new Ke({color:2236190,roughness:.35,metalness:.55}),d=new Ke({map:i.candyStripe,roughness:.25,metalness:.08}),f=new Ke({color:16447474,roughness:.3}),h=new Ke({color:16762504,emissive:new Me(15691566),emissiveIntensity:2.2,roughness:.15});for(let x of[-.26,.26]){let I=new _i([new w(x,-.06,-.45),new w(x,-.08,.24),new w(x,.04,.52),new w(x,.18,.44)]);te(l,new Lr(I,18,.032,8,!1),d)}te(l,new Se(.5,.24,.82),u,0,.1,-.04),te(l,new Se(.54,.05,.86),f,0,.22,-.04),te(l,new Se(.5,.24,.1),u,0,.28,-.42),te(l,new Ht(.08,10,8),h,0,.12,.38);let m=new _n(16753752,2,5.2,2);m.position.set(0,.12,.55),l.add(m);for(let x of[-.15,.15])te(l,new Yn(.055,.22,8),h,x,.04,-.52,-Math.PI/2,0,0);te(l,new Se(.16,.16,.14),f,0,.32,.12),te(l,new Se(.12,.04,.04),h,0,.34,.19),te(l,new Se(.18,.16,.18),new Ke({color:10537618,roughness:.35}),-.1,.29,-.2),te(l,new Se(.16,.14,.16),new Ke({color:15691566,roughness:.35}),.11,.28,-.18);let y=[],g=new ts(.055,0),p=new yn({color:16240480,transparent:!0,opacity:.85});for(let x=0;x<16;x++){let I=new Ee(g,p.clone());c.add(I),y.push(I)}function M(x){let R=4.55+Math.sin(x*2)*.42;return{x:Math.cos(x)*5.3,y:R,z:Math.sin(x)*4.5}}function _(x,I){r.rotation.y=x*1.1,o.rotation.z=x*.85,o.rotation.y=-x*.5;let T=.5+.5*Math.sin(x*3);t.emissiveIntensity=1.05+T*.55,a.intensity=1.9+T*.7;let R=x*.44,L=M(R),S=M(R+.06);l.position.set(L.x,L.y,L.z),l.lookAt(S.x,S.y,S.z),l.rotateZ(-.18);for(let v=0;v<y.length;v++){let U=(v+1)*.055,G=M(R-U),H=y[v],V=1-v/y.length;H.position.set(G.x+Math.sin(x*5+v*1.7)*.12,G.y+Math.cos(x*4+v*1.3)*.08,G.z),H.rotation.y=x*2.5+v,H.scale.setScalar(.35+V*.85),H.material.opacity=V*.82}}return _(0,0),{starCrownGroup:e,sleighGroup:c,updateRewards:_}}function Gn(i,e){if(!i||!i.userData)return;let t=!!e;i.userData.lightsOn=t;let n=i.userData.windowMaterials||[];for(let r=0;r<n.length;r++){let o=n[r];o&&(t?(o.color.setHex(16765084),o.emissive&&o.emissive.setHex(15691566),o.emissiveIntensity=1.85):(o.color.setHex(2761760),o.emissive&&o.emissive.setHex(0),o.emissiveIntensity=0))}let s=i.userData.pointLight;s&&(s.visible=t,s.intensity=t?s.userData.baseIntensity||2:0)}function $s(i,e){if(!i||!i.userData)return;let t=pl[e]||pl.factory;i.userData.accent=e;let n=i.userData.accentMeshes||[];for(let s=0;s<n.length;s++){let r=n[s];if(!r||!r.material)continue;let o=r.userData.accentRole||"primary",a=o==="gem"?t.gem:o==="secondary"?t.secondary:t.primary;r.material.color&&r.material.color.setHex(a)}}function Vn(i,e){if(!i)return;let t=!!e;i.userData&&i.userData.wireframeGroup&&(i.userData.wireframeGroup.visible=t)}var pl,Gr,Af=Ai(()=>{hl();pl={factory:{primary:15691566,secondary:16448250,gem:10537618},peppermint:{primary:14041656,secondary:16448250,gem:15691566},mint:{primary:10537618,secondary:15201762,gem:7521720},chalk:{primary:15658734,secondary:13946828,gem:15691566}},Gr=null});function ex(){let i=document.createElement("canvas");i.width=64,i.height=64;let e=i.getContext("2d"),t=e.createRadialGradient(32,32,2,32,32,30);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.45,"rgba(242,248,255,0.85)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);let n=new Fi(i);return n.needsUpdate=!0,n}function tx(){let i=document.createElement("canvas");i.width=128,i.height=128;let e=i.getContext("2d"),t=[{x:64,y:64,r:58,a:.72},{x:50,y:58,r:40,a:.48},{x:78,y:60,r:38,a:.45},{x:64,y:74,r:42,a:.42}];for(let s of t){let r=e.createRadialGradient(s.x,s.y,4,s.x,s.y,s.r);r.addColorStop(0,`rgba(255,250,244,${s.a})`),r.addColorStop(.45,`rgba(248,242,235,${s.a*.55})`),r.addColorStop(.8,`rgba(240,235,230,${s.a*.14})`),r.addColorStop(1,"rgba(240,235,230,0)"),e.fillStyle=r,e.fillRect(0,0,128,128)}let n=new Fi(i);return n.needsUpdate=!0,n}function nx(){let t=document.createElement("canvas");t.width=256,t.height=128;let n=t.getContext("2d"),s=n.createImageData(256,128),r=s.data;for(let a=0;a<128;a++){let c=a/127,l;c<.72?l=Math.pow(c/.72,1.85):l=Math.pow((1-c)/.28,1.45);for(let u=0;u<256;u++){let d=u/255,f=Math.pow(Math.sin(d*Math.PI),.75),h=.58+.22*Math.sin(d*Math.PI*14+.5)+.14*Math.sin(d*Math.PI*29+1.9)+.1*Math.cos(d*Math.PI*47-.7),m=Math.max(0,Math.min(1,l*f*h)),y=(a*256+u)*4;r[y]=255,r[y+1]=255,r[y+2]=255,r[y+3]=Math.round(m*255)}}n.putImageData(s,0,0);let o=new Fi(t);return o.needsUpdate=!0,o}function ix(i,e,t=new w){let s=Rt(i-.08,e),r=Rt(i+.08,e),o=Rt(i,e-.08),a=Rt(i,e+.08);return t.set(s-r,2*.08,o-a).normalize()}function Cf(i,e,t){let n=new Tt,s=[],r=[],o=[],a=[],c=Rt(0,0);s.push(0,c,0),r.push(.95,.96,.98),o.push(.5,.5);let l=new Me,u=new Me(16054009),d=new Me(14542062),f=new Me(10926027);for(let h=1;h<=t;h++){let m=h/t,y=m*i;for(let g=0;g<e;g++){let p=g/e*Math.PI*2,M=Math.cos(p)*y,_=Math.sin(p)*y,x=Rt(M,_);s.push(M,x,_),o.push(.5+M/(i*2),.5+_/(i*2));let I=Vt.clamp((x+.1)/.58,0,1);x<ht.surfaceY+.03&&tr(M,_,.25)?l.copy(f).lerp(d,Vt.clamp((x+.12)/.22,0,1)):(l.copy(d).lerp(u,I),m>.88&&l.lerp(f,(m-.88)/.12*.35)),r.push(l.r,l.g,l.b)}}for(let h=0;h<e;h++){let m=(h+1)%e;a.push(0,1+m,1+h)}for(let h=1;h<t;h++){let m=1+(h-1)*e,y=1+h*e;for(let g=0;g<e;g++){let p=(g+1)%e,M=m+g,_=m+p,x=y+g,I=y+p;a.push(M,_,I),a.push(M,I,x)}}return n.setAttribute("position",new st(s,3)),n.setAttribute("color",new st(r,3)),n.setAttribute("uv",new st(o,2)),n.setIndex(a),n.computeVertexNormals(),n}function sx(i){let e=new ut;e.name="cobblestone-lane";let t=new Ke({color:8804662,map:i&&i.cobblestone?i.cobblestone:null,roughness:.78,metalness:.04,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),n=new Ke({color:7292713,roughness:.82,metalness:.05,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),s=new Ke({color:16054009,roughness:.65,metalness:.02}),r=[[new w(.2,0,6.2),new w(.2,0,4.7),new w(.55,0,2.7),new w(.7,0,.9),new w(.15,0,-.7),new w(0,0,-1.75)],[new w(.15,0,-.7),new w(-1.4,0,-.8),new w(-3.1,0,-1.1)],[new w(.6,0,.7),new w(2.2,0,.1),new w(3.4,0,-.7)],[new w(.7,0,1.5),new w(2.1,0,2),new w(3.1,0,2.3)],[new w(-.3,0,3.6),new w(-1.8,0,3.3),new w(-2.9,0,2.8)]],o=new Ye(.165,.205,.11,8),a=new Ht(.07,7,5),c=new w(0,1,0),l=new w,u=new bn,d=new bn,f=17,h=()=>(f=f*16807%2147483647,(f-1)/2147483646);for(let m=0;m<r.length;m++){let y=new _i(r[m]),g=y.getLength(),p=Math.max(8,Math.floor(g*2.5)),M=m===0;for(let _=0;_<=p;_++){let x=_/p,I=y.getPoint(x),T=y.getTangent(x),R=-T.z,L=T.x,S=M?[-.24,0,.24]:[_%2===0?-.11:.11];for(let v=0;v<S.length;v++){let U=S[v]+(h()-.5)*.07,G=(h()-.5)*.07,H=I.x+R*U+T.x*G,V=I.z+L*U+T.z*G;if(Math.hypot(H,V)>At.terrainRadius-.45||tr(H,V,.12))continue;let j=Rt(H,V)+.022,F=new Ee(o,h()>.45?t:n);F.position.set(H,j,V),F.scale.set(.84+h()*.34,1,.8+h()*.32),ix(H,V,l),u.setFromUnitVectors(c,l),d.setFromAxisAngle(c,h()*Math.PI*2),F.quaternion.copy(u).multiply(d),F.receiveShadow=!0,F.castShadow=!0,e.add(F)}if(M&&_%2===0)for(let v of[-.54,.54]){let U=I.x+R*v,G=I.z+L*v;if(Math.hypot(U,G)>At.terrainRadius-.45||tr(U,G,.16))continue;let H=new Ee(a,s);H.position.set(U,Rt(U,G)+.04,G),H.scale.set(1.15,.65,1.15),H.receiveShadow=!0,e.add(H)}}}return e}function rx(){let i=new ut;i.name="frozen-sugar-pond";let e=new Bi(1,48);e.rotateX(-Math.PI/2);let t=new Ke({color:1787232,roughness:.7,metalness:.12}),n=new Ee(e,t);n.position.set(ht.x,ht.surfaceY-.032,ht.z),n.scale.set(ht.rx*.95,1,ht.rz*.95),i.add(n);let s=new Bi(1,56);s.rotateX(-Math.PI/2);let r=new Bs({color:10077916,emissive:1985123,emissiveIntensity:.42,roughness:.05,metalness:.18,clearcoat:1,clearcoatRoughness:.04,reflectivity:.96,transparent:!0,opacity:.9}),o=new Ee(s,r);o.position.set(ht.x,ht.surfaceY+.015,ht.z),o.scale.set(ht.rx*.98,1,ht.rz*.98),o.receiveShadow=!0,i.add(o);let a=new Ft(1,.085,10,56);a.rotateX(Math.PI/2);let c=new Ke({color:15594231,roughness:.82,metalness:.02}),l=new Ee(a,c);l.position.set(ht.x,ht.surfaceY+.02,ht.z),l.scale.set(ht.rx*.99,.55,ht.rz*.99),l.receiveShadow=!0,i.add(l);let u=new zn({color:16448250,transparent:!0,opacity:.32});for(let m=0;m<2;m++){let y=[],g=ht.x+(m===0?-.35:.38),p=ht.z+(m===0?-.05:.08);for(let _=0;_<=32;_++){let x=_/32*Math.PI*2;y.push(new w(g+Math.cos(x)*.45,ht.surfaceY+.008,p+Math.sin(x)*.28))}let M=new yi(new Tt().setFromPoints(y),u);i.add(M)}let d=new Us(.12,0),f=new Ke({color:15134196,roughness:.78}),h=[15691566,10537618,14239816];for(let m=0;m<18;m++){let y=m/18*Math.PI*2+.14,g=ht.x+Math.cos(y)*(ht.rx+.06),p=ht.z+Math.sin(y)*(ht.rz+.06),M=Rt(g,p),x=m%5===0?new Ke({color:h[m/5%h.length],roughness:.35}):f,I=new Ee(d,x);I.position.set(g,Math.max(ht.surfaceY+.02,M+.02),p),I.scale.set(.75+m%3*.25,.55+m%2*.22,.85),I.rotation.y=y,I.castShadow=!0,I.receiveShadow=!0,i.add(I)}return i}function ox(){let i=new ut;i.name="aurora-ribbons";let e=nx(),t=[],n=[{radius:6.7,yBase:4.5,height:2.8,color:10537618,peakOpacity:.62,phase:0,arc:Math.PI*1.15,centerAngle:-Math.PI*.5},{radius:5.9,yBase:5.2,height:2.5,color:7790760,peakOpacity:.54,phase:1.5,arc:Math.PI*.98,centerAngle:-Math.PI*.42},{radius:6.3,yBase:4.1,height:2.1,color:15691566,peakOpacity:.48,phase:2.9,arc:Math.PI*.82,centerAngle:-Math.PI*.58},{radius:5.2,yBase:5.7,height:2.2,color:10537618,peakOpacity:.5,phase:4.2,arc:Math.PI*.9,centerAngle:-Math.PI*.5}];for(let r of n){let a=new Fs(r.arc*r.radius,r.height,56,4),c=a.attributes.position,l=[];for(let f=0;f<c.count;f++){let h=c.getX(f)/(r.arc*r.radius),m=c.getY(f);l.push({u:h,v:m})}let u=new yn({color:r.color,map:e,transparent:!0,opacity:0,side:wn,depthWrite:!1,blending:Nr}),d=new Ee(a,u);d.renderOrder=6,i.add(d),t.push({mesh:d,mat:u,geo:a,baseData:l,cfg:r})}function s(r,o){if(i.visible=o>.01,!!i.visible)for(let a=0;a<t.length;a++){let{geo:c,mat:l,baseData:u,cfg:d}=t[a],f=c.attributes.position;l.opacity=o*d.peakOpacity*(.84+.16*Math.sin(r*1.1+d.phase));for(let h=0;h<u.length;h++){let{u:m,v:y}=u[h],g=d.centerAngle+m*d.arc+Math.sin(r*.24+d.phase)*.2,p=Math.sin(m*10+r*.9+d.phase)*.52+Math.cos(m*16-r*.65)*.18,M=d.radius+p,_=Math.cos(g)*M,x=Math.sin(g)*M,I=d.yBase+y+Math.cos(m*7-r*.65+d.phase)*.32,T=Math.hypot(_,I-At.domeCenterY,x),R=At.domeRadius-.5,L=T>R?R/T:1;f.setXYZ(h,_*L,At.domeCenterY+(I-At.domeCenterY)*L,x*L)}f.needsUpdate=!0}}return{group:i,update:s}}function ax(){let e=new Float32Array(1260),t=new Float32Array(420*3),n=new Me(16448250),s=new Me(16107678),r=new Me(10537618);for(let c=0;c<420;c++){let l=Math.random()*Math.PI*2,u=Math.acos(2*Math.random()-1),d=46+Math.random()*28;e[c*3]=d*Math.sin(u)*Math.cos(l),e[c*3+1]=Math.abs(d*Math.cos(u))-6,e[c*3+2]=d*Math.sin(u)*Math.sin(l);let f=Math.random(),h=f<.72?n:f<.88?s:r,m=.5+Math.random()*.5;t[c*3]=h.r*m,t[c*3+1]=h.g*m,t[c*3+2]=h.b*m}let o=new Tt;o.setAttribute("position",new on(e,3)),o.setAttribute("color",new on(t,3));let a=new Ds({size:.26,vertexColors:!0,transparent:!0,opacity:.72,depthWrite:!1});return new Rr(o,a)}function cx(i){let e=new ut;e.name="cad-blueprint-overlay",e.visible=!1;let t=new zn({color:15691566,transparent:!0,opacity:.78}),n=new zn({color:15658734,transparent:!0,opacity:.3}),s=new Oo({color:10537618,dashSize:.28,gapSize:.16,transparent:!0,opacity:.88}),r=[{r:2,major:!1},{r:4,major:!1},{r:6,major:!1},{r:At.buildableRadius,major:!0},{r:At.terrainRadius-.06,major:!1}];for(let c of r){let l=[];for(let f=0;f<=96;f++){let h=f/96*Math.PI*2,m=Math.cos(h)*c.r,y=Math.sin(h)*c.r;l.push(new w(m,Rt(m,y)+.045,y))}let d=new Tt().setFromPoints(l);e.add(new yi(d,c.major?t:n))}for(let c=0;c<4;c++){let l=c/4*Math.PI*2,u=[];for(let h=0;h<=40;h++){let m=h/40*(At.terrainRadius-.08),y=Math.cos(l)*m,g=Math.sin(l)*m;u.push(new w(y,Rt(y,g)+.048,g))}e.add(new yi(new Tt().setFromPoints(u),n));let d=-Math.sin(l),f=Math.cos(l);for(let h=1;h<=8;h++){let m=Math.cos(l)*h,y=Math.sin(l)*h,g=h%2===0?.18:.1,p=[new w(m-d*g,Rt(m-d*g,y-f*g)+.055,y-f*g),new w(m+d*g,Rt(m+d*g,y+f*g)+.055,y+f*g)];e.add(new yi(new Tt().setFromPoints(p),t))}}let o=new ut;o.name="cad-droid-paths",e.add(o);function a(c){for(;o.children.length>0;){let l=o.children.pop();l.geometry&&l.geometry.dispose()}for(let l of c){let u=l.getPoints(72).map(h=>new w(h.x,Rt(h.x,h.z)+.14,h.z)),d=new Tt().setFromPoints(u),f=new yi(d,s);f.computeLineDistances(),o.add(f)}}return a(i),{group:e,rebuildPaths:a}}function If(i,e){let t=new cl({canvas:i,antialias:!0,preserveDrawingBuffer:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),t.shadowMap.enabled=!0,t.shadowMap.type=fc,t.toneMapping=Mc,t.toneMappingExposure=1.12,t.outputColorSpace=rn;let n=new _o;n.background=Ks[D.lighting].bg.clone(),n.fog=new yo(n.background.getHex(),Ks[D.lighting].fogDensity);let s=Math.max(320,e.clientWidth||960),r=Math.max(240,e.clientHeight||560),o=new hn(38,s/r,.2,160);o.position.copy(eu.overview.pos),t.setSize(s,r,!1);let a=new dl(o,i);a.enableDamping=!0,a.dampingFactor=.065,a.enablePan=!1,a.minDistance=7.2,a.maxDistance=42,a.minPolarAngle=.12,a.maxPolarAngle=Math.PI*.485,a.target.copy(eu.overview.target),a.autoRotate=D.autoOrbit,a.autoRotateSpeed=.55,a.update();let c=ax();n.add(c);let l=new Bi(36,64);l.rotateX(-Math.PI/2);let u=new Ke({color:592139,roughness:.88,metalness:.15}),d=new Ee(l,u);d.position.y=-At.pedestalHeight-.02,d.receiveShadow=!0,n.add(d);let f=new ns(9.45,9.52,96);f.rotateX(-Math.PI/2);let h=new yn({color:3025963,transparent:!0,opacity:.75}),m=new Ee(f,h);m.position.y=-At.pedestalHeight-.01,n.add(m);let y=Ks[D.lighting]||Ks.midnight,g=new Bo(y.hemiSky.clone(),y.hemiGround.clone(),y.hemiIntensity);n.add(g);let p=new zs(y.moonColor.clone(),y.moonIntensity);p.position.copy(y.moonPos),p.castShadow=!0,p.shadow.mapSize.set(2048,2048),p.shadow.camera.near=2,p.shadow.camera.far=42;let M=11.2;p.shadow.camera.left=-M,p.shadow.camera.right=M,p.shadow.camera.top=M,p.shadow.camera.bottom=-M,p.shadow.bias=-45e-5,p.shadow.normalBias=.035,n.add(p);let _=new zs(y.rimColor.clone(),y.rimIntensity);_.position.set(-10,7,-12),n.add(_);let x=new zs(y.frontWarmColor.clone(),y.frontWarmIntensity);x.position.set(2.5,5.2,16),n.add(x);let I=new _n(y.hearthColor.clone(),y.hearthIntensity,15,1.6);I.position.set(0,2.2,.4),n.add(I);let T=new ut;T.name="snow-globe-root",n.add(T);let R=typeof Vr=="function"?Vr():{},L=Tf(At.domeRadius,At.terrainRadius),{pedestalGroup:S,glassDomeMesh:v,updatePedestal:U}=L;S&&T.add(S),v&&(v.parent||T.add(v),v.visible=D.glassVisible,v.traverse(N=>{N.raycast=()=>{}}));let G=Cf(At.terrainRadius,72,36),H=new Ke({vertexColors:!0,roughness:.85,metalness:.02}),V=new Ee(G,H);V.name="snow-terrain",V.receiveShadow=!0,T.add(V);let j=new No(Cf(At.terrainRadius,32,16)),F=new zn({color:4012601,transparent:!0,opacity:.48}),ie=new Ls(j,F);ie.position.y=.025,ie.visible=!1,T.add(ie);let W=new Ye(At.terrainRadius,At.terrainRadius*.992,.26,72,1,!0),ae=new Ke({color:12240596,roughness:.9}),pe=new Ee(W,ae);pe.position.y=-.13,T.add(pe);let we=sx(R);T.add(we);let Je=rx();T.add(Je);let ct=ox();T.add(ct.group);let ee=new ut;ee.name="hero-buildings-root",T.add(ee);let ge=new Map;for(let N of D.buildings){let O=wf(N),oe=Rt(N.x,N.z);O.position.set(N.x,oe,N.z),O.rotation.y=N.rotY,O.userData=Object.assign({},O.userData,{entityType:"hero",id:N.id,code:N.code,name:N.name}),O.traverse($=>{$.isMesh&&($.castShadow=!0,$.receiveShadow=!0)}),typeof Gn=="function"&&Gn(O,N.lightsOn),typeof $s=="function"&&$s(O,N.accent),typeof Vn=="function"&&Vn(O,D.blueprint),ee.add(O),ge.set(N.id,O)}let Ue=new ut;Ue.name="placed-sandbox-root",T.add(Ue);let me=new Map,He=new ut;He.name="factory-droids-root",T.add(He);let We=[];function Ge(N){let O=N.map(([oe,$])=>new w(oe,Rt(oe,$),$));return new _i(O,!0,"catmullrom",.5)}function pt(){for(let N=0;N<Rf.length;N++){let O=Rf[N],oe=Jo(O.id,O.variant);oe.userData=Object.assign({},oe.userData,{entityType:"droid",id:O.id}),oe.traverse(Qe=>{Qe.isMesh&&(Qe.castShadow=!0,Qe.receiveShadow=!0)});let $=Ge(O.points),ke=N*.31%1,Fe=$.getPointAt(ke);oe.position.set(Fe.x,Rt(Fe.x,Fe.z),Fe.z),typeof Vn=="function"&&Vn(oe,D.blueprint),He.add(oe),We.push({id:O.id,placedItemId:null,group:oe,curve:$,u:ke,speed:O.speed,duty:O.duty,hopTimer:0,spinTimer:0,paradeDelay:0})}}function he(N,O){let oe=[];for(let Fe=0;Fe<6;Fe++){let Qe=Fe/6*Math.PI*2,rt=N+Math.cos(Qe)*1.15,mt=O+Math.sin(Qe)*1.15,Jt=Math.hypot(rt,mt);if(Jt>At.buildableRadius-.35){let Mn=(At.buildableRadius-.35)/Jt;rt*=Mn,mt*=Mn}if(tr(rt,mt,.25)){let Mn=rt-ht.x,xe=mt-ht.z,le=Math.hypot(Mn,xe)||1;rt=ht.x+Mn/le*(ht.rx+.45),mt=ht.z+xe/le*(ht.rz+.45)}oe.push([rt,mt])}return Ge(oe)}function ce(N){let O=We.length+1,oe=`D-0${O}`,$=Jo(oe,O%3);$.userData=Object.assign({},$.userData,{entityType:"droid",id:oe,placedItemId:N.id}),$.traverse(Qe=>{Qe.isMesh&&(Qe.castShadow=!0,Qe.receiveShadow=!0)}),$.scale.setScalar(.01);let ke=he(N.x,N.z),Fe=ke.getPointAt(0);$.position.set(Fe.x,Rt(Fe.x,Fe.z),Fe.z),typeof Vn=="function"&&Vn($,D.blueprint),He.add($),We.push({id:oe,placedItemId:N.id,group:$,curve:ke,u:0,speed:.068,duty:`Field unit ${oe} patrolling sector (${N.x.toFixed(1)}, ${N.z.toFixed(1)})`,hopTimer:.55,spinTimer:.65,paradeDelay:0,targetScale:N.scale||1,animT:0})}pt();let C=cx(We.map(N=>N.curve));C.group.visible=D.blueprint,T.add(C.group);let ve=null;if(typeof Qh=="function"&&(ve=Qh(),ve)){if(ve.starCrownGroup){if(ve.starCrownGroup.parent||T.add(ve.starCrownGroup),ve.starCrownGroup.position.lengthSq()<.01){let N=ge.get("hq"),O=Ms("hq"),oe=3.65;if(N){N.updateMatrixWorld(!0);let $=new gi().setFromObject(N);Number.isFinite($.max.y)&&$.max.y>.5&&(oe=$.max.y+.08)}ve.starCrownGroup.position.set(O?O.x:0,oe,O?O.z:-2.7)}ve.starCrownGroup.visible=D.crownUnlocked}ve.sleighGroup&&(ve.sleighGroup.parent||T.add(ve.sleighGroup),ve.sleighGroup.visible=D.crownUnlocked)}let ue=new ns(1.15,1.32,48);ue.rotateX(-Math.PI/2);let Ne=new yn({color:15691566,transparent:!0,opacity:.9,side:wn,depthWrite:!1}),fe=new Ee(ue,Ne);fe.visible=!1,T.add(fe);let qe=new ns(.7,.92,36);qe.rotateX(-Math.PI/2);let Re=new yn({color:15691566,transparent:!0,opacity:.95,side:wn,depthWrite:!1}),A=new Ee(qe,Re);A.visible=!1,T.add(A);let E=new ut;E.visible=!1,T.add(E);let X=new ns(.62,.78,40);X.rotateX(-Math.PI/2);let Q=new yn({color:10537618,transparent:!0,opacity:.92,side:wn,depthWrite:!1}),se=new Ee(X,Q);se.position.y=.04,E.add(se);let Z=null,Oe=null;function ye(){Z&&(E.remove(Z),Z=null),Oe=D.buildTool;let N=pn(Oe);if(!N)return;Oe==="factory-droid"?(Z=Jo("GHOST",0),Z.traverse(oe=>{oe.isMesh&&(oe.material=new yn({color:10537618,wireframe:!0,transparent:!0,opacity:.65}))})):Z=jh(Oe,{accent:"factory",isGhost:!0}),Z.traverse(oe=>{oe.raycast=()=>{}}),E.add(Z);let O=(N.footprintRadius||.7)*Xi[D.buildScaleIndex];se.scale.setScalar(Math.max(.65,O/.7))}function Ce(){let N=Xi[D.buildScaleIndex]||1;Z&&(Z.rotation.y=D.buildRotation,Z.scale.setScalar(N));let O=pn(D.buildTool),oe=(O&&O.footprintRadius||.7)*N;se.scale.setScalar(Math.max(.65,oe/.7))}let Xe=new Float32Array(ps*3),P=new Float32Array(ps*3),K=new Float32Array(ps),_e=new Float32Array(ps),be=At.domeRadius-.36;function Te(N,O){for(let oe=0;oe<8;oe++){let $=Math.random(),ke=Math.random(),Fe=$*Math.PI*2,Qe=Math.sqrt(Math.random())*(At.terrainRadius-.35),rt=Math.cos(Fe)*Qe,mt=Math.sin(Fe)*Qe,Jt=Math.sqrt(Math.max(.5,be*be-rt*rt-mt*mt)),Mn=Rt(rt,mt)+.18,xe=At.domeCenterY+Jt-.15;if(xe<=Mn+.4)continue;let le=O?Mn+ke*(xe-Mn):xe-Math.random()*1.6;Xe[N*3]=rt,Xe[N*3+1]=le,Xe[N*3+2]=mt,P[N*3]=(Math.random()-.5)*.25,P[N*3+1]=-(.45+Math.random()*.65),P[N*3+2]=(Math.random()-.5)*.25,K[N]=Math.random()*Math.PI*2,_e[N]=.65+Math.random()*.85;return}Xe[N*3]=0,Xe[N*3+1]=At.domeCenterY+5.5,Xe[N*3+2]=0}for(let N=0;N<ps;N++)Te(N,!0);let je=new Tt;je.setAttribute("position",new on(Xe,3));let it=R&&R.snowflake||ex(),Et=new Ds({color:16448250,map:it,size:.16,transparent:!0,opacity:.88,alphaTest:.04,depthWrite:!1}),B=new Rr(je,Et);B.name="snow-vortex-particles",T.add(B),D.stats.snowflakeCount=ps;let Ae=new ut;T.add(Ae);let J=tx(),re=[];for(let N=0;N<j_;N++){let O=new wr({map:J,color:16183270,transparent:!0,opacity:0,depthWrite:!1}),oe=new vo(O);oe.visible=!1,oe.raycast=()=>{},Ae.add(oe),re.push({mesh:oe,mat:O,active:!1,age:0,life:2.4,vx:0,vy:.45,vz:0,baseScale:.3,maxOpacity:.4,isEmber:!1})}function Le(N,O,oe,$){for(let ke=0;ke<re.length;ke++){let Fe=re[ke];if(!Fe.active){Fe.active=!0,Fe.age=0,Fe.isEmber=$&&Math.random()<.32,Fe.life=Fe.isEmber?1.15+Math.random()*.55:2.1+Math.random()*1.1,Fe.mesh.position.set(N+(Math.random()-.5)*.1,O+.04,oe+(Math.random()-.5)*.1),Fe.vx=(Math.random()-.5)*($?.32:.12)+.06,Fe.vy=($?.88:.44)+Math.random()*.24,Fe.vz=(Math.random()-.5)*($?.32:.12),Fe.isEmber?(Fe.mat.color.setHex(15691566),Fe.mat.blending=Nr,Fe.baseScale=.16,Fe.maxOpacity=.92):(Fe.mat.color.setHex(16183270),Fe.mat.blending=Ui,Fe.baseScale=$?.36:.26,Fe.maxOpacity=$?.46:.36),Fe.mesh.scale.setScalar(Fe.baseScale),Fe.mat.opacity=0,Fe.mesh.visible=!0;return}}}let Ie=new ut;T.add(Ie);let nt=new ts(.08,0),_t=[];for(let N=0;N<Q_;N++){let O=new yn({color:16448250,transparent:!0,opacity:0}),oe=new Ee(nt,O);oe.visible=!1,Ie.add(oe),_t.push({mesh:oe,mat:O,active:!1,age:0,life:1,vx:0,vy:0,vz:0,spin:4})}function wt(N,O,oe,$=16448250,ke=18,Fe=1.35){let Qe=0;for(let rt=0;rt<_t.length&&Qe<ke;rt++){let mt=_t[rt];if(!mt.active){mt.active=!0,mt.age=0,mt.life=.65+Math.random()*.7;let Jt=Math.random()*Math.PI*2,Mn=(.35+Math.random()*.85)*Fe;mt.mesh.position.set(N+Math.cos(Jt)*.25,O+Math.random()*.45,oe+Math.sin(Jt)*.25),mt.vx=Math.cos(Jt)*Mn,mt.vy=.75+Math.random()*1.45,mt.vz=Math.sin(Jt)*Mn,mt.spin=(Math.random()-.5)*10,mt.mat.color.setHex($),mt.mat.opacity=1,mt.mesh.scale.setScalar(.65+Math.random()*.85),mt.mesh.visible=!0,Qe+=1}}}function xt(N,O=!0){if(N.type==="factory-droid"){ce(N),C.rebuildPaths(We.map(Fe=>Fe.curve));return}let oe=jh(N.type,{accent:N.accent||"factory",isGhost:!1}),$=Rt(N.x,N.z);oe.position.set(N.x,$,N.z),oe.rotation.y=N.rotY||0;let ke=N.scale||1;oe.scale.setScalar(O?.01:ke),oe.userData=Object.assign({},oe.userData,{entityType:"placed",id:N.id,pieceType:N.type}),oe.traverse(Fe=>{Fe.isMesh&&(Fe.castShadow=!0,Fe.receiveShadow=!0)}),typeof Gn=="function"&&Gn(oe,N.lightsOn),typeof $s=="function"&&$s(oe,N.accent),typeof Vn=="function"&&Vn(oe,D.blueprint),Ue.add(oe),me.set(N.id,{group:oe,item:N,animT:O?0:1,targetScale:ke})}function Rn(N){let O=me.get(N);O&&(Ue.remove(O.group),me.delete(N));let oe=We.findIndex($=>$.placedItemId===N);oe!==-1&&(He.remove(We[oe].group),We.splice(oe,1),C.rebuildPaths(We.map($=>$.curve)))}function Dn(N=!1){for(let O of Array.from(me.keys()))Rn(O);for(let O=We.length-1;O>=0;O--)We[O].placedItemId&&(He.remove(We[O].group),We.splice(O,1));for(let O of D.placedItems)xt(O,N);C.rebuildPaths(We.map(O=>O.curve)),Fn()}Dn(!1);let Vi=new zo,gs=new ne,Un=new w,Wi=!1,ys=!1,Jn=null;function Js(N,O,oe,$){let ke=pn(oe),Fe=(ke&&ke.footprintRadius||.65)*$;if(Math.hypot(N,O)>At.buildableRadius-Fe*.45)return{valid:!1,reason:"EDGE"};if(tr(N,O,Math.max(.05,Fe*.35)))return{valid:!1,reason:"POND"};for(let rt of D.buildings){let mt=(rt.footprintRadius||1.3)+Fe*.65;if(Math.hypot(N-rt.x,O-rt.z)<mt)return{valid:!1,reason:"OCCUPIED"}}for(let rt of D.placedItems){if(rt.type==="factory-droid")continue;let mt=pn(rt.type),Jt=(mt&&mt.footprintRadius||.55)*(rt.scale||1);if(Math.hypot(N-rt.x,O-rt.z)<(Jt+Fe)*.56)return{valid:!1,reason:"CROWDED"}}return{valid:!0,reason:"OK"}}function Wr(N){let O=N;for(;O&&O!==T&&O!==n;){if(O.userData&&(O.userData.entityType==="hero"||O.userData.entityType==="placed"||O.userData.entityType==="droid"))return O;O=O.parent}return null}function _s(N,O){let oe=i.getBoundingClientRect();gs.x=(N-oe.left)/oe.width*2-1,gs.y=-((O-oe.top)/oe.height)*2+1}function xs(){E.visible=!1,A.visible=!1,Wi=!1,ys=!1,Jn=null,Ve.emit("hover:coord",{x:NaN,z:NaN,eraser:!1,cleared:!0})}function Xr(){if(D.mode!=="build"){xs();return}if(Vi.setFromCamera(gs,o),D.eraserMode){E.visible=!1;let O=[Ue,He],oe=Vi.intersectObjects(O,!0),$=null,ke=null;for(let Fe of oe){let Qe=Wr(Fe.object);if(Qe){if(Qe.userData.entityType==="placed"){$=Qe.userData.id,ke=Qe;break}if(Qe.userData.entityType==="droid"&&Qe.userData.placedItemId){$=Qe.userData.placedItemId,ke=Qe;break}}}$&&ke?(Jn=Es($),A.position.set(ke.position.x,ke.position.y+.06,ke.position.z),A.visible=!0,Ve.emit("hover:coord",{valid:!0,eraser:!0,label:`ERASE ${Jn?Jn.type.toUpperCase():""}`})):(Jn=null,A.visible=!1,Ve.emit("hover:coord",{valid:!1,eraser:!0,label:"HOVER PLACED PIECE TO REMOVE"}));return}A.visible=!1,Jn=null,Oe!==D.buildTool&&ye(),Ce();let N=Vi.intersectObject(V,!1);if(N.length>0){let O=N[0].point.clone();T.worldToLocal(O),Un.copy(O);let oe=Rt(O.x,O.z);E.position.set(O.x,oe,O.z),E.visible=!0,Wi=!0;let $=Xi[D.buildScaleIndex]||1,ke=Js(O.x,O.z,D.buildTool,$);ys=ke.valid,Q.color.setHex(ke.valid?10537618:15691566),Ve.emit("hover:coord",{x:O.x,z:O.z,valid:ke.valid,reason:ke.reason,eraser:!1})}else xs()}let Qo=0,ea=0,ta=0;i.addEventListener("pointerdown",N=>{N.button===0&&(Qo=N.clientX,ea=N.clientY,ta=performance.now())}),i.addEventListener("pointermove",N=>{_s(N.clientX,N.clientY),D.mode==="build"&&Xr()}),i.addEventListener("pointerleave",()=>{xs()}),i.addEventListener("pointerup",N=>{if(N.button!==0)return;let O=N.clientX-Qo,oe=N.clientY-ea,$=performance.now()-ta;if(Math.hypot(O,oe)>6||$>450)return;if(_s(N.clientX,N.clientY),D.mode==="build"){if(Xr(),D.eraserMode){Jn&&Y(Jn.id,!0);return}Wi&&ys?z(Un.x,Un.z):Wi&&!ys&&Ve.emit("build:blocked",{x:Un.x,z:Un.z});return}Vi.setFromCamera(gs,o);let ke=[ee,Ue,He],Fe=Vi.intersectObjects(ke,!0);if(Fe.length===0){de(null);return}let Qe=Wr(Fe[0].object);if(!Qe){de(null);return}if(Qe.userData.entityType==="droid"){let rt=We.find(mt=>mt.group===Qe);rt&&(rt.hopTimer=.62,rt.spinTimer=.72,wt(rt.group.position.x,rt.group.position.y+.65,rt.group.position.z,15691566,14,1.1),Ve.emit("droid:clicked",{id:rt.id,duty:rt.duty}));return}if(Qe.userData.entityType==="hero"){de(Qe.userData.id);return}if(Qe.userData.entityType==="placed"){let rt=Es(Qe.userData.id);rt&&de(rt.id)}});let Lt={tiltX:0,tiltZ:0,velX:0,velZ:0,bounceY:0,velY:0,vortexEnergy:0},Nn=null;a.addEventListener("start",()=>{Nn=null});function na(N,O,oe=.85){Nn={startPos:o.position.clone(),endPos:N.clone(),startTarget:a.target.clone(),endTarget:O.clone(),t:0,duration:oe}}function b(){Lt.velX+=(Math.random()>.5?1:-1)*1.65,Lt.velZ+=(Math.random()>.5?1:-1)*1.95,Lt.velY+=1.35,Lt.vortexEnergy=1;for(let N=0;N<ps;N++){let O=Xe[N*3],oe=Xe[N*3+2],$=Math.hypot(O,oe)+.35,ke=2.6+Math.random()*2.2;P[N*3]+=-oe/$*ke+(Math.random()-.5)*1.4,P[N*3+1]+=2.2+Math.random()*2.8,P[N*3+2]+=O/$*ke+(Math.random()-.5)*1.4}D.stats.totalShakes+=1,Yi(),ln(),Ve.emit("globe:shake",{totalShakes:D.stats.totalShakes})}function z(N,O){let oe=Xi[D.buildScaleIndex]||1,$=vs({type:D.buildTool,x:N,z:O,rotY:D.buildRotation,scale:oe,accent:"factory",lightsOn:!0});D.placedItems.push($),D.undoStack.push({kind:"add",item:{...$}}),D.undoStack.length>40&&D.undoStack.shift(),xt($,!0),Fn();let ke=Rt(N,O);wt(N,ke+.4,O,10537618,16,1.15),Yi(),ln(),Ve.emit("piece:placed",{item:$})}function Y(N,O=!0){let oe=D.placedItems.findIndex(Fe=>Fe.id===N);if(oe===-1)return!1;let[$]=D.placedItems.splice(oe,1);O&&(D.undoStack.push({kind:"remove",item:{...$}}),D.undoStack.length>40&&D.undoStack.shift());let ke=Rt($.x,$.z);return wt($.x,ke+.4,$.z,15691566,14,1.1),Rn(N),D.selectedId===N&&(D.selectedId=null,Ve.emit("selection:change",{id:null})),Fn(),ln(),Ve.emit("piece:removed",{item:$}),!0}function q(){let N=D.undoStack.pop();if(!N)return!1;if(N.kind==="add")Y(N.item.id,!1);else if(N.kind==="remove"){let O=vs(N.item);D.placedItems.push(O),xt(O,!0),Fn(),ln(),Ve.emit("piece:placed",{item:O,restored:!0})}else N.kind==="preset"&&(D.placedItems=N.prevItems.map(O=>vs(O)),Dn(!0),ln(),Ve.emit("preset:loaded",{preset:D.activePreset,undone:!0}));return Ve.emit("undo:changed",{}),!0}function k(N){let O=ia[N];if(!O)return;let oe=D.placedItems.map($=>({...$}));D.undoStack.push({kind:"preset",prevItems:oe}),D.undoStack.length>40&&D.undoStack.shift(),D.activePreset=N,D.placedItems=O.items.map($=>vs({...$,fromPreset:!0})),D.selectedId&&!Ms(D.selectedId)&&(D.selectedId=null,Ve.emit("selection:change",{id:null})),Dn(!0),Yi(),ln(),Ve.emit("preset:loaded",{preset:N,label:O.label,count:D.placedItems.length})}function de(N){D.selectedId=N||null,D.selectedId&&Yi(),Ve.emit("selection:change",{id:D.selectedId})}function De(N){let O=Ms(N),oe=O?null:Es(N),$=O||oe;if(!$)return;let ke=Rt($.x,$.z),Fe=new w($.x,ke+1.15,$.z),Qe=new w($.x,0,$.z);Qe.lengthSq()<.25?Qe.set(0,0,1):Qe.normalize(),$.z<-1.2&&Qe.set($.x*.25,0,1).normalize();let rt=Fe.clone().addScaledVector(Qe,7.2).add(new w(0,3.2,0));D.autoOrbit=!1,a.autoRotate=!1,na(rt,Fe,.9),de($.id),Ve.emit("camera:change",{preset:"focus",targetId:$.id})}function Be(N){let O=eu[N];O&&(D.cameraPreset=N,na(O.pos,O.target,.85),Ve.emit("camera:change",{preset:N}))}function ze(N){D.autoOrbit=!!N,a.autoRotate=D.autoOrbit,Ve.emit("camera:orbit",{enabled:D.autoOrbit})}function et(N){Ks[N]&&(D.lighting=N,ln(),Ve.emit("lighting:change",{lighting:N}))}function tt(N){N!=="flurry"&&N!=="heavy"&&N!=="calm"||(D.snowfall=N,ln(),Ve.emit("snowfall:change",{snowfall:N}))}function Ze(N){D.glassVisible=!!N,v&&(v.visible=D.glassVisible),ln(),Ve.emit("glass:change",{visible:D.glassVisible})}function gt(N){if(D.blueprint=!!N,C.group.visible=D.blueprint,ie.visible=D.blueprint,typeof Vn=="function"){for(let O of ge.values())Vn(O,D.blueprint);for(let O of me.values())Vn(O.group,D.blueprint);for(let O of We)Vn(O.group,D.blueprint)}Yi(),Ve.emit("blueprint:change",{enabled:D.blueprint})}function vt(N){let O=Ms(N);if(O)return{data:O,group:ge.get(N)||null,isHero:!0};let oe=Es(N);if(oe){let $=me.get(N);return{data:oe,group:$?$.group:null,isHero:!1}}return{data:null,group:null,isHero:!1}}function Gt(N,O,oe){let{data:$,group:ke,isHero:Fe}=vt(N);if(!$||!ke)return!1;let Qe=Rt($.x,$.z);return O==="lights"?($.lightsOn=oe!==void 0?!!oe:!$.lightsOn,typeof Gn=="function"&&Gn(ke,$.lightsOn),Fn(),ln(),Ve.emit("structure:action",{id:N,action:"lights",lightsOn:$.lightsOn,name:Fe?$.name:$.type}),!0):O==="stoke"?($.smokeBoostTimer=5.5,$.ovenTemp=Math.min(440,($.ovenTemp||345)+18),$.lightsOn||($.lightsOn=!0,typeof Gn=="function"&&Gn(ke,!0)),wt($.x,Qe+2.1,$.z,15691566,16,1.1),Fn(),ln(),Ve.emit("structure:action",{id:N,action:"stoke",ovenTemp:$.ovenTemp,name:Fe?$.name:$.type}),!0):O==="icing"?($.icingBoostTimer=4.2,$.icingHealth=100,wt($.x,Qe+1.9,$.z,16448250,22,1.45),wt($.x,Qe+2.1,$.z,10537618,10,1.25),ln(),Ve.emit("structure:action",{id:N,action:"icing",icingHealth:100,name:Fe?$.name:$.type}),!0):O==="accent"&&typeof oe=="string"?($.accent=oe,typeof $s=="function"&&$s(ke,oe),wt($.x,Qe+1.4,$.z,15691566,12,1.1),ln(),Ve.emit("structure:action",{id:N,action:"accent",accent:oe,name:Fe?$.name:$.type}),!0):!1}function Bt(){for(let N of D.buildings){N.lightsOn=!0;let O=ge.get(N.id);O&&typeof Gn=="function"&&Gn(O,!0)}for(let N of D.placedItems){N.lightsOn=!0;let O=me.get(N.id);O&&typeof Gn=="function"&&Gn(O.group,!0)}Fn(),ln(),Ve.emit("village:all-lights",{})}function yt(){for(let N of D.buildings){N.icingHealth=100,N.icingBoostTimer=3.8;let O=Rt(N.x,N.z);wt(N.x,O+1.85,N.z,16448250,12,1.3)}for(let N of D.placedItems)N.icingHealth=100,N.icingBoostTimer=3;ln(),Ve.emit("village:refresh-icing",{})}function $e(){for(let N=0;N<We.length;N++){let O=We[N];O.paradeDelay=N*.14,O.hopTimer=.7,O.spinTimer=.85,wt(O.group.position.x,O.group.position.y+.65,O.group.position.z,10537618,14,1.15)}Ve.emit("droid:parade",{count:We.length})}function $t(){if(ve){if(ve.starCrownGroup){ve.starCrownGroup.visible=!0;let N=ve.starCrownGroup.position;wt(N.x,N.y+.3,N.z,16765286,32,1.9),wt(N.x,N.y+.2,N.z,10537618,18,1.6)}ve.sleighGroup&&(ve.sleighGroup.visible=!0)}}function St(){t.render(n,o);try{let N=i.toDataURL("image/png"),O=document.createElement("a"),oe=new Date().toISOString().replace(/[:.]/g,"-").slice(0,19);return O.download=`factory-gingerbread-globe-${oe}.png`,O.href=N,document.body.appendChild(O),O.click(),document.body.removeChild(O),Ve.emit("globe:snapshot",{filename:O.download}),!0}catch{return!1}}function dn(){let N=Math.max(280,e.clientWidth||960),O=Math.max(240,e.clientHeight||540);o.aspect=N/O,o.updateProjectionMatrix(),t.setSize(N,O,!1)}let jn=typeof ResizeObserver<"u"?new ResizeObserver(()=>dn()):null;jn&&jn.observe(e),window.addEventListener("resize",dn),Ve.on("crown:unlocked",()=>{$t()});let fn=performance.now(),bi=0,Dt=y.auroraOpacity,zt=new w,On=new w,Kt=0;function cn(N){Kt=requestAnimationFrame(cn);let O=Math.min(.05,Math.max(.001,(N-fn)/1e3));fn=N;let oe=N*.001,$=Ks[D.lighting]||Ks.midnight,ke=Math.min(1,O*3.5);if(n.background.lerp($.bg,ke),n.fog.color.copy(n.background),n.fog.density=Vt.lerp(n.fog.density,$.fogDensity,ke),g.color.lerp($.hemiSky,ke),g.groundColor.lerp($.hemiGround,ke),g.intensity=Vt.lerp(g.intensity,$.hemiIntensity,ke),p.color.lerp($.moonColor,ke),p.intensity=Vt.lerp(p.intensity,$.moonIntensity,ke),p.position.lerp($.moonPos,ke*.7),_.color.lerp($.rimColor,ke),_.intensity=Vt.lerp(_.intensity,$.rimIntensity,ke),x.color.lerp($.frontWarmColor,ke),x.intensity=Vt.lerp(x.intensity,$.frontWarmIntensity,ke),I.color.lerp($.hearthColor,ke),I.intensity=Vt.lerp(I.intensity,$.hearthIntensity*(.94+.06*Math.sin(oe*5.2)),ke),t.toneMappingExposure=Vt.lerp(t.toneMappingExposure,$.exposure,ke),Dt=Vt.lerp(Dt,$.auroraOpacity,ke),ct.update(oe,Dt),Nn){Nn.t+=O/Nn.duration;let xe=Math.min(1,Nn.t),le=1-Math.pow(1-xe,3);o.position.lerpVectors(Nn.startPos,Nn.endPos,le),a.target.lerpVectors(Nn.startTarget,Nn.endTarget,le),xe>=1&&(Nn=null)}a.update();let Fe=42,Qe=5.4;Lt.velX+=(-Fe*Lt.tiltX-Qe*Lt.velX)*O,Lt.velZ+=(-Fe*Lt.tiltZ-Qe*Lt.velZ)*O,Lt.velY+=(-55*Lt.bounceY-6.8*Lt.velY)*O,Lt.tiltX+=Lt.velX*O,Lt.tiltZ+=Lt.velZ*O,Lt.bounceY+=Lt.velY*O,Lt.vortexEnergy=Math.max(0,Lt.vortexEnergy-O*.24),T.rotation.x=Vt.clamp(Lt.tiltX*.14,-.22,.22),T.rotation.z=Vt.clamp(Lt.tiltZ*.14,-.22,.22),T.position.y=Math.max(-.08,Lt.bounceY*.18),typeof U=="function"&&U(oe,D.lighting),bi+=O;let rt=bi>=.22;rt&&(bi=0);for(let xe of D.buildings){xe.smokeBoostTimer>0&&(xe.smokeBoostTimer=Math.max(0,xe.smokeBoostTimer-O)),xe.icingBoostTimer>0&&(xe.icingBoostTimer=Math.max(0,xe.icingBoostTimer-O));let le=ge.get(xe.id);if(!le)continue;let dt=le.userData&&le.userData.rotatingParts;if(Array.isArray(dt)){let qt=1+Lt.vortexEnergy*2.4+(D.snowfall==="heavy"?.65:0);for(let ft of dt)if(ft&&ft.mesh){let Nt=ft.axis||"z";ft.mesh.rotation[Nt]+=(ft.speed||.8)*qt*O}}if(rt&&(xe.lightsOn||xe.smokeBoostTimer>0)){let qt=le.userData&&le.userData.chimneyOffsets,ft=xe.smokeBoostTimer>0;if(Array.isArray(qt)&&qt.length>0)for(let Nt of qt)(ft||Math.random()<.45)&&(zt.set(Nt.x||0,Nt.y||2,Nt.z||0),zt.applyAxisAngle(new w(0,1,0),le.rotation.y),Le(le.position.x+zt.x,le.position.y+zt.y,le.position.z+zt.z,ft))}}for(let xe of me.values()){let{group:le,item:dt}=xe;if(xe.animT<1){xe.animT=Math.min(1,xe.animT+O/.36);let ft=xe.animT,Nt=ft<1?1+Math.sin(ft*Math.PI)*.16*(1-ft):1,nn=Vt.lerp(.05,xe.targetScale,Math.min(1,ft*1.15))*Nt;le.scale.setScalar(ft>=1?xe.targetScale:nn)}dt.smokeBoostTimer>0&&(dt.smokeBoostTimer=Math.max(0,dt.smokeBoostTimer-O)),dt.icingBoostTimer>0&&(dt.icingBoostTimer=Math.max(0,dt.icingBoostTimer-O));let qt=le.userData&&le.userData.twinkleMeshes;if(Array.isArray(qt))for(let ft=0;ft<qt.length;ft++){let Nt=qt[ft];Nt&&Nt.material&&"emissiveIntensity"in Nt.material&&(Nt.material.emissiveIntensity=dt.lightsOn?.55+.65*Math.sin(oe*3.2+ft*1.4):.05)}if(rt&&(dt.lightsOn||dt.smokeBoostTimer>0)){let ft=le.userData&&le.userData.chimneyOffsets,Nt=dt.smokeBoostTimer>0;if(Array.isArray(ft)&&ft.length>0&&(Nt||Math.random()<.35))for(let nn of ft)zt.set((nn.x||0)*xe.targetScale,(nn.y||1.4)*xe.targetScale,(nn.z||0)*xe.targetScale),zt.applyAxisAngle(new w(0,1,0),le.rotation.y),Le(le.position.x+zt.x,le.position.y+zt.y,le.position.z+zt.z,Nt)}}for(let xe of We){if(xe.animT!==void 0&&xe.animT<1){xe.animT=Math.min(1,xe.animT+O/.36);let wi=Vt.lerp(.05,xe.targetScale||1,xe.animT);xe.group.scale.setScalar(wi)}xe.u=(xe.u+xe.speed*O)%1;let le=xe.curve.getPointAt(xe.u),dt=xe.curve.getPointAt((xe.u+.015)%1),qt=Rt(le.x,le.z),ft=0;if(xe.paradeDelay>0)xe.paradeDelay=Math.max(0,xe.paradeDelay-O);else if(xe.hopTimer>0){xe.hopTimer=Math.max(0,xe.hopTimer-O);let wi=1-xe.hopTimer/.7;ft=Math.sin(Math.min(1,wi)*Math.PI)*.62}xe.group.position.set(le.x,qt+ft,le.z);let Nt=Math.atan2(dt.x-le.x,dt.z-le.z),nn=0;xe.spinTimer>0&&xe.paradeDelay<=0&&(xe.spinTimer=Math.max(0,xe.spinTimer-O),nn=(1-xe.spinTimer/.85)*Math.PI*2),xe.group.rotation.y=Nt+nn;let Ti=xe.group.userData&&xe.group.userData.wheelMeshes;if(Array.isArray(Ti))for(let wi of Ti)wi&&(wi.rotation.x+=O*4.5);let js=xe.group.userData&&xe.group.userData.antennaLightMat;js&&"emissiveIntensity"in js&&(js.emissiveIntensity=.6+.6*Math.sin(oe*4.2+xe.u*12))}let mt=D.snowfall==="heavy"?1.55:D.snowfall==="calm"?.55:1;Et.size=D.snowfall==="heavy"?.19:D.snowfall==="calm"?.13:.16,Et.opacity=D.snowfall==="calm"?.66:.9;let Jt=Lt.vortexEnergy,Mn=Jt*6.5;for(let xe=0;xe<ps;xe++){let le=xe*3,dt=Xe[le],qt=Xe[le+1],ft=Xe[le+2],Nt=P[le],nn=P[le+1],Ti=P[le+2],js=K[xe],wi=_e[xe],kf=Math.sin(oe*.7+js+qt*.45)*.32*mt,Gf=Math.cos(oe*.55+js*1.3+dt*.35)*.28*mt;if(Jt>.01){let Qs=Math.hypot(dt,ft)+.25;Nt+=(-ft/Qs*Mn-dt*.45*Jt)*O,Ti+=(dt/Qs*Mn-ft*.45*Jt)*O,nn+=2.4*Jt*wi*O}let Vf=-.78*wi*mt;Nt+=(kf-Nt)*Math.min(1,O*1.8),Ti+=(Gf-Ti)*Math.min(1,O*1.8),nn+=(Vf-nn)*Math.min(1,O*1.6),dt+=Nt*O,qt+=nn*O,ft+=Ti*O;let xl=qt-At.domeCenterY,su=Math.hypot(dt,xl,ft);if(su>be){let Qs=be/su;dt*=Qs,qt=At.domeCenterY+xl*Qs,ft*=Qs,Nt*=-.35,Ti*=-.35,xl>0&&nn>0&&(nn*=-.3)}let ru=Rt(dt,ft)+.06;if(qt<ru)if(Jt>.25)qt=ru+.05,nn=Math.abs(nn)*.6+1.4*Jt;else{Te(xe,!1);continue}Xe[le]=dt,Xe[le+1]=qt,Xe[le+2]=ft,P[le]=Nt,P[le+1]=nn,P[le+2]=Ti}je.attributes.position.needsUpdate=!0;for(let xe=0;xe<re.length;xe++){let le=re[xe];if(!le.active)continue;if(le.age+=O,le.age>=le.life){le.active=!1,le.mesh.visible=!1;continue}let dt=le.age/le.life;if(le.mesh.position.x+=(le.vx+Math.sin(oe*2+xe)*.08)*O,le.mesh.position.y+=le.vy*O,le.mesh.position.z+=le.vz*O,Math.hypot(le.mesh.position.x,le.mesh.position.y-At.domeCenterY,le.mesh.position.z)>be-.15){le.active=!1,le.mesh.visible=!1;continue}if(le.isEmber)le.mat.opacity=(1-dt)*le.maxOpacity,le.mesh.scale.setScalar(le.baseScale*(1-dt*.45));else{let ft=Math.min(1,dt/.16),Nt=Math.pow(Math.max(0,1-dt),1.35);le.mat.opacity=ft*Nt*le.maxOpacity,le.mesh.scale.setScalar(le.baseScale+dt*.68)}}for(let xe=0;xe<_t.length;xe++){let le=_t[xe];if(!le.active)continue;if(le.age+=O,le.age>=le.life){le.active=!1,le.mesh.visible=!1;continue}let dt=le.age/le.life;le.vy-=2.2*O,le.mesh.position.x+=le.vx*O,le.mesh.position.y+=le.vy*O,le.mesh.position.z+=le.vz*O,le.mesh.rotation.y+=le.spin*O,le.mesh.rotation.x+=le.spin*.6*O,le.mat.opacity=1-dt,le.mesh.scale.setScalar(Math.max(.01,(1-dt)*.95))}if(D.selectedId){let{data:xe,group:le}=vt(D.selectedId);if(xe&&le){let dt=(xe.footprintRadius||pn(xe.type)&&pn(xe.type).footprintRadius||.85)*(xe.scale||1);fe.position.set(le.position.x,le.position.y+.055,le.position.z),fe.scale.setScalar(dt/1.15*(1+.04*Math.sin(oe*4.5))),fe.visible=!0}else fe.visible=!1}else fe.visible=!1;ve&&D.crownUnlocked&&typeof ve.updateRewards=="function"&&ve.updateRewards(oe,O),c.rotation.y=oe*.006,t.render(n,o)}return Kt=requestAnimationFrame(cn),{triggerShake:b,setCameraPreset:Be,setAutoOrbit:ze,setLightingMood:et,setSnowfallMode:tt,setGlassVisible:Ze,setBlueprintMode:gt,selectStructure:de,focusOnBuilding:De,performStructureAction:Gt,setAllLightsOn:Bt,refreshAllIcing:yt,triggerDroidParade:$e,loadPreset:k,undoLastAction:q,removePlacedItem:Y,takeSnapshot:St,syncGhostTransform:Ce,rebuildGhostMesh:ye,clearHoverState:xs,resize:dn,dispose(){cancelAnimationFrame(Kt),jn&&jn.disconnect(),window.removeEventListener("resize",dn),a.dispose(),t.dispose()}}}var ps,j_,Q_,Ks,eu,Rf,Pf=Ai(()=>{hl();Ef();Af();Zr();ps=1280,j_=96,Q_=160,Ks={midnight:{bg:new Me(328968),fogDensity:.0095,hemiSky:new Me(10007780),hemiGround:new Me(4928548),hemiIntensity:.9,moonColor:new Me(13820667),moonIntensity:1.5,moonPos:new w(9,16,11),rimColor:new Me(8165321),rimIntensity:.64,frontWarmColor:new Me(16764838),frontWarmIntensity:.68,hearthColor:new Me(15691566),hearthIntensity:1.5,exposure:1.15,auroraOpacity:0},twilight:{bg:new Me(1117209),fogDensity:.011,hemiSky:new Me(13805788),hemiGround:new Me(4533023),hemiIntensity:.88,moonColor:new Me(16760458),moonIntensity:1.65,moonPos:new w(-12,11,10),rimColor:new Me(9137860),rimIntensity:.72,frontWarmColor:new Me(16758924),frontWarmIntensity:.45,hearthColor:new Me(15691566),hearthIntensity:1.55,exposure:1.18,auroraOpacity:0},aurora:{bg:new Me(264460),fogDensity:.009,hemiSky:new Me(10279860),hemiGround:new Me(2895912),hemiIntensity:.92,moonColor:new Me(12906192),moonIntensity:1.4,moonPos:new w(8,15,8),rimColor:new Me(15691566),rimIntensity:.72,frontWarmColor:new Me(14151900),frontWarmIntensity:.52,hearthColor:new Me(15691566),hearthIntensity:1.38,exposure:1.18,auroraOpacity:1}},eu={overview:{pos:new w(0,9.2,31.2),target:new w(0,2.35,0)},street:{pos:new w(.25,2.3,7.6),target:new w(0,1.55,-2.2)},top:{pos:new w(0,24.8,3.6),target:new w(0,.4,0)}},Rf=[{id:"D-01",variant:0,duty:"Main Bakery courier delivering warm gingerbread loaves",speed:.048,points:[[.2,3.6],[1.8,2.2],[2.1,-.3],[.4,-.8],[-1.7,-.4],[-2.1,1.1],[-.2,2.8]]},{id:"D-02",variant:1,duty:"Frosting technician inspecting royal-icing eaves",speed:.042,points:[[-3.1,.4],[-1.7,-2.5],[-3.8,-3.5],[-5.9,-1.6],[-5.2,1.4],[-3.5,4.1],[-1.3,3.7]]},{id:"D-03",variant:2,duty:"Perimeter scout calibrating observatory snow sensors",speed:.045,points:[[2.4,-2.9],[5.5,-2.5],[6,.5],[5.1,3.7],[2.1,4.2],[2.2,1]]}]});function vn(i){return String(i).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Lf({globe:i,audio:e,pushLog:t}){let n=(P,...K)=>{try{e&&typeof e[P]=="function"&&e[P](...K)}catch{}},s=(P,K,_e="info")=>{try{typeof t=="function"&&t(P,K,_e)}catch{}},r=document.getElementById("globe-stage"),o=Array.from(document.querySelectorAll("[data-mode]")),a=Array.from(document.querySelectorAll("[data-lighting]")),c=Array.from(document.querySelectorAll("[data-preset]")),l=Array.from(document.querySelectorAll("[data-camera]")),u=Array.from(document.querySelectorAll("[data-snowfall]")),d=Array.from(document.querySelectorAll("[data-category]")),f=document.getElementById("btn-shake"),h=document.getElementById("btn-blueprint"),m=document.getElementById("dot-blueprint"),y=document.getElementById("btn-glass"),g=document.getElementById("btn-snapshot"),p=document.getElementById("btn-audio"),M=document.getElementById("dot-audio"),_=document.getElementById("btn-auto-orbit"),x=document.getElementById("btn-milestones-jump"),I=document.getElementById("header-milestone-count"),T=document.getElementById("header-milestone-pips"),R=document.getElementById("stage-hint-dot"),L=document.getElementById("stage-hint-text"),S=document.getElementById("stage-mood-label"),v=document.getElementById("stage-coord-readout"),U=document.getElementById("milestone-toast"),G=document.getElementById("milestone-toast-tag"),H=document.getElementById("milestone-toast-text"),V=document.getElementById("inspector-card"),j=document.getElementById("builder-tools-row"),F=document.getElementById("builder-transform-chip"),ie=document.getElementById("btn-rotate-piece"),W=document.getElementById("btn-scale-piece"),ae=document.getElementById("btn-eraser"),pe=document.getElementById("btn-undo"),we=document.getElementById("telemetry-structures"),Je=document.getElementById("telemetry-structures-sub"),ct=document.getElementById("telemetry-droids"),ee=document.getElementById("telemetry-droids-sub"),ge=document.getElementById("telemetry-snow"),Ue=document.getElementById("telemetry-snow-sub"),me=document.getElementById("telemetry-milestones"),He=document.getElementById("telemetry-milestones-sub"),We=document.getElementById("telemetry-globe-meta"),Ge=document.getElementById("milestones-grid"),pt=document.getElementById("milestones-badge"),he=document.getElementById("crown-banner"),ce=document.getElementById("crown-banner-text"),C=document.getElementById("crown-banner-status"),ve=document.getElementById("manifest-table-body"),ue=null;function Ne(P,K,{isCrown:_e=!1,duration:be=4200}={}){U&&(ue&&clearTimeout(ue),U.classList.toggle("is-crown",_e),G&&(G.textContent=P),H&&(H.textContent=K),U.hidden=!1,ue=setTimeout(()=>{U.hidden=!0},be))}function fe(P){P!=="inspect"&&P!=="build"||D.mode!==P&&(D.mode=P,P==="inspect"?(D.eraserMode=!1,typeof i.clearHoverState=="function"&&i.clearHoverState()):(i.selectStructure(null),i.rebuildGhostMesh()),Q(),Z(),Ve.emit("mode:change",{mode:P}))}function qe(P=Math.PI/6){D.buildRotation=(D.buildRotation+P+Math.PI*2)%(Math.PI*2),i.syncGhostTransform(),Z()}function Re(){D.buildScaleIndex=(D.buildScaleIndex+1)%Xi.length,i.syncGhostTransform(),Z()}function A(P){let K=P!==void 0?!!P:!D.eraserMode;K&&D.mode!=="build"&&fe("build"),D.eraserMode=K,!K&&typeof i.clearHoverState=="function"&&i.clearHoverState(),Z(),Q()}function E(P){if(P!=="houses"&&P!=="candy"&&P!=="life")return;D.buildCategory=P;let K=Yr.filter(_e=>_e.category===P);K.length>0&&!K.some(_e=>_e.id===D.buildTool)&&(D.buildTool=K[0].id,i.rebuildGhostMesh()),Z()}function X(P){let K=pn(P);K&&(D.buildCategory=K.category,D.buildTool=K.id,D.eraserMode=!1,D.mode!=="build"&&fe("build"),i.rebuildGhostMesh(),i.syncGhostTransform(),Z(),Q())}function Q(){for(let P of o){let K=P.dataset.mode===D.mode;P.classList.toggle("is-active",K),P.setAttribute("aria-pressed",String(K))}if(r&&r.classList.toggle("is-build-mode",D.mode==="build"),L)if(D.mode==="build")if(D.eraserMode)L.textContent="ERASER ACTIVE \xB7 CLICK ANY PLACED PIECE TO REMOVE \xB7 [E] EXIT \xB7 [CTRL+Z] UNDO";else{let P=pn(D.buildTool);L.textContent=`BUILD: ${(P?P.name:D.buildTool).toUpperCase()} \xB7 CLICK SNOW TO PLACE \xB7 [R] ROTATE \xB7 [S] SIZE`}else L.textContent="DRAG TO ORBIT \xB7 SCROLL TO ZOOM \xB7 CLICK ANY HOUSE OR DROID \xB7 SPACE TO SHAKE";R&&R.classList.toggle("is-green",D.mode==="build"&&!D.eraserMode)}function se(){for(let P of a){let K=P.dataset.lighting===D.lighting;P.classList.toggle("is-subtle-active",K),P.setAttribute("aria-pressed",String(K))}for(let P of c)P.classList.toggle("is-subtle-active",P.dataset.preset===D.activePreset);for(let P of l)P.classList.toggle("is-subtle-active",P.dataset.camera===D.cameraPreset);for(let P of u)P.classList.toggle("is-subtle-active",P.dataset.snowfall===D.snowfall);_&&(_.classList.toggle("is-active",D.autoOrbit),_.setAttribute("aria-pressed",String(D.autoOrbit))),h&&(h.classList.toggle("is-active",D.blueprint),h.setAttribute("aria-pressed",String(D.blueprint))),m&&(m.className=`status-dot ${D.blueprint?"":"is-muted"}`),y&&(y.classList.toggle("is-active",D.glassVisible),y.setAttribute("aria-pressed",String(D.glassVisible))),p&&(p.classList.toggle("is-active",D.audioEnabled),p.setAttribute("aria-pressed",String(D.audioEnabled))),M&&(M.className=`status-dot ${D.audioEnabled?"is-green":"is-muted"}`),S&&(S.textContent=D.blueprint?`${D.lighting.toUpperCase()} \xB7 CAD WIREFRAME`:D.lighting.toUpperCase(),S.classList.toggle("cad-tag",D.blueprint))}function Z(){for(let P of d){let K=P.dataset.category===D.buildCategory;P.classList.toggle("is-active",K),P.setAttribute("aria-selected",String(K))}if(j){let P=Yr.filter(K=>K.category===D.buildCategory);j.innerHTML=P.map(K=>`<button type="button" class="piece-btn${D.mode==="build"&&!D.eraserMode&&D.buildTool===K.id?" is-active":""}" data-tool="${vn(K.id)}" title="${vn(K.description)}">
            <span class="piece-code">${vn(K.code)}</span>
            <span>${vn(K.shortName)}</span>
          </button>`).join("")}if(F){let P=Math.round(D.buildRotation*180/Math.PI)%360,K=Xi[D.buildScaleIndex]||1;F.textContent=`ROT ${P}\xB0 \xB7 ${K.toFixed(2).replace(/\.00$/,".0")}\xD7`}ae&&(ae.classList.toggle("is-danger-active",D.eraserMode),ae.setAttribute("aria-pressed",String(D.eraserMode))),pe&&(pe.disabled=D.undoStack.length===0)}function Oe(){if(!V)return;if(!D.selectedId){V.hidden=!0,V.innerHTML="";return}let P=Ms(D.selectedId),K=P?null:Es(D.selectedId),_e=P||K;if(!_e){V.hidden=!0;return}let be=P?null:pn(K.type),Te=P?P.code:be?be.code:"SANDBOX",je=P?P.role:be?be.category.toUpperCase():"PLACED",it=P?P.name:be?be.name:K.type,Et=P?P.description:be?be.description:"Custom gingerbread piece placed in the snow globe.",B=Math.round(_e.ovenTemp||340),Ae=Math.min(100,Math.max(10,Math.round((B-240)/210*100))),J=Math.round(_e.icingHealth||95),re=!!_e.lightsOn,Le=_e.accent||"factory",Ie=cu.map(_t=>`<button type="button" class="accent-btn${Le===_t.key?" is-active":""}" data-insp-accent="${_t.key}">
        <span class="accent-dot" style="background:${_t.hex};"></span>
        <span>${_t.label}</span>
      </button>`).join(""),nt=P?"":'<button type="button" class="insp-btn is-remove" data-insp-action="remove">REMOVE PLACED PIECE</button>';V.innerHTML=`
      <div class="inspector-top">
        <div>
          <div class="inspector-code-row">
            <span class="status-dot" aria-hidden="true"></span>
            <span>${vn(Te)} // ${vn(je)}</span>
          </div>
          <h3 class="inspector-name">${vn(it)}</h3>
        </div>
        <button type="button" class="inspector-close" data-insp-action="close" aria-label="Close inspector">\xD7</button>
      </div>
      <p class="inspector-desc">${vn(Et)}</p>
      <div class="inspector-metrics">
        <div class="inspector-metric">
          <span class="inspector-metric-label">HEARTH OVEN</span>
          <span class="inspector-metric-val">${B}\xB0F</span>
          <div class="inspector-bar-track">
            <div class="inspector-bar-fill is-orange" style="width:${Ae}%;"></div>
          </div>
        </div>
        <div class="inspector-metric">
          <span class="inspector-metric-label">ICING SEAL</span>
          <span class="inspector-metric-val">${J}%</span>
          <div class="inspector-bar-track">
            <div class="inspector-bar-fill" style="width:${J}%;"></div>
          </div>
        </div>
      </div>
      <div class="inspector-actions">
        <button type="button" class="insp-btn${re?" is-primary":""}" data-insp-action="lights">
          ${re?"LIGHT ON":"LIGHT OFF"}
        </button>
        <button type="button" class="insp-btn" data-insp-action="stoke">STOKE</button>
        <button type="button" class="insp-btn" data-insp-action="icing">PIPE ICING</button>
        ${nt}
      </div>
      <div class="inspector-accents">
        <span class="inspector-accent-label">FROSTING ACCENT</span>
        <div class="accent-swatch-row">${Ie}</div>
      </div>
    `,V.hidden=!1}function ye(){let P=D.buildings.length,K=D.placedItems.length,_e=qr(),be=hi.length;if(we&&(we.textContent=String(P+K)),Je&&(Je.textContent=`${P} HERO + ${K} PLACED`),ct&&(ct.textContent=String(D.stats.activeDroids)),ee){let Te=Math.max(0,D.stats.activeDroids-3);ee.textContent=Te>0?`3 CORE + ${Te} DEPLOYED`:"3 CORE PATROL UNITS"}ge&&(ge.textContent=D.stats.snowflakeCount.toLocaleString()),Ue&&(Ue.textContent=`${D.snowfall.toUpperCase()} \xB7 ${D.stats.totalShakes} SHAKES`),me&&(me.textContent=`${_e}/${be}`),He&&(He.textContent=D.crownUnlocked?"CROWN + SLEIGH UNLOCKED":`${be-_e} REMAINING FOR CROWN`),We&&(We.textContent=`DOME R 9.2M \xB7 ${D.stats.lightsCount} HEARTH LIGHTS LIT \xB7 ${D.lighting.toUpperCase()}`),I&&(I.textContent=`${_e}/${be}`),x&&x.classList.toggle("is-complete",D.crownUnlocked),T&&(T.innerHTML=hi.map(Te=>`<span class="milestone-pip${!!D.milestones[Te.id]?" is-done":""}"></span>`).join("")),Ge&&(Ge.innerHTML=hi.map(Te=>{let je=!!D.milestones[Te.id];return`<div class="milestone-item${je?" is-done":""}">
          <span class="milestone-check" aria-hidden="true">${je?"\u2713":"\xB7"}</span>
          <div class="milestone-copy">
            <span class="milestone-title">${vn(Te.code)} \xB7 ${vn(Te.title)}</span>
            <span class="milestone-desc">${vn(Te.description)}</span>
          </div>
        </div>`}).join("")),pt&&(pt.textContent=D.crownUnlocked?"ALL 6 MILESTONES COMPLETE":`${_e} OF ${be} COMPLETED`),he&&he.classList.toggle("is-unlocked",D.crownUnlocked),ce&&(ce.textContent=D.crownUnlocked?"CROWN ACTIVE // GOLDEN SUGAR-STAR SPIRE & ORBITING CANDY EXPRESS SLEIGH DEPLOYED":"REWARD LOCKED // GOLDEN SUGAR-STAR CROWN + ORBITING CANDY EXPRESS SLEIGH"),C&&(C.textContent=D.crownUnlocked?"UNLOCKED":`${_e} / ${be} COMPLETE`)}function Ce(){ve&&(ve.innerHTML=D.buildings.map(P=>`<tr class="${D.selectedId===P.id?"is-selected":""}" data-manifest-id="${vn(P.id)}">
          <td class="manifest-code">${vn(P.code)}</td>
          <td class="manifest-name">${vn(P.name)}</td>
          <td class="manifest-code">${vn(P.role)}</td>
          <td class="manifest-mono">${Math.round(P.ovenTemp)}\xB0F</td>
          <td class="manifest-mono">${Math.round(P.icingHealth)}%</td>
          <td>
            <span class="manifest-status ${P.lightsOn?"is-lit":"is-dark"}">
              <span class="status-dot ${P.lightsOn?"is-green":"is-muted"}" aria-hidden="true"></span>
              <span>${P.lightsOn?"LIT":"DIM"}</span>
            </span>
          </td>
          <td>
            <button type="button" class="focus-btn" data-focus-id="${vn(P.id)}">FOCUS -&gt;</button>
          </td>
        </tr>`).join(""))}function Xe(){Q(),se(),Z(),Oe(),ye(),Ce()}for(let P of o)P.addEventListener("click",()=>{n("playClick"),fe(P.dataset.mode)});f&&f.addEventListener("click",()=>{i.triggerShake()});for(let P of a)P.addEventListener("click",()=>{n("playClick"),i.setLightingMood(P.dataset.lighting)});for(let P of c)P.addEventListener("click",()=>{n("playChime",2),i.loadPreset(P.dataset.preset)});for(let P of l)P.addEventListener("click",()=>{n("playClick"),i.setCameraPreset(P.dataset.camera)});for(let P of u)P.addEventListener("click",()=>{n("playClick"),i.setSnowfallMode(P.dataset.snowfall)});_&&_.addEventListener("click",()=>{n("playClick"),i.setAutoOrbit(!D.autoOrbit)}),h&&h.addEventListener("click",()=>{n("playClick"),i.setBlueprintMode(!D.blueprint)}),y&&y.addEventListener("click",()=>{n("playClick"),i.setGlassVisible(!D.glassVisible)}),g&&g.addEventListener("click",()=>{i.takeSnapshot()&&(n("playSnapshot"),Ne("SNAPSHOT","PNG EXPORTED FROM 3D SNOW GLOBE",{duration:2800}))}),p&&p.addEventListener("click",()=>{let P=!D.audioEnabled;D.audioEnabled=P,n("setEnabled",P),P&&n("playChime",3),se(),s("AUDIO",P?"COZY WEB AUDIO SYNTHESIZER ONLINE":"AUDIO SYNTHESIZER MUTED",P?"green":"info")}),x&&x.addEventListener("click",()=>{n("playClick");let P=document.getElementById("section-milestones");P&&P.scrollIntoView({behavior:"smooth",block:"start"})});for(let P of d)P.addEventListener("click",()=>{n("playClick"),E(P.dataset.category)});return j&&j.addEventListener("click",P=>{let K=P.target.closest("[data-tool]");K&&(n("playClick"),X(K.dataset.tool))}),ie&&ie.addEventListener("click",()=>{n("playClick"),qe(Math.PI/6)}),W&&W.addEventListener("click",()=>{n("playClick"),Re()}),ae&&ae.addEventListener("click",()=>{n("playClick"),A()}),pe&&pe.addEventListener("click",()=>{i.undoLastAction()&&(n("playClick"),Z())}),V&&V.addEventListener("click",P=>{let K=P.target.closest("[data-insp-action]");if(K){let be=K.dataset.inspAction;if(be==="close"){n("playClick"),i.selectStructure(null);return}if(be==="remove"&&D.selectedId){n("playDelete"),i.removePlacedItem(D.selectedId,!0);return}D.selectedId&&i.performStructureAction(D.selectedId,be);return}let _e=P.target.closest("[data-insp-accent]");_e&&D.selectedId&&(n("playChime",1),i.performStructureAction(D.selectedId,"accent",_e.dataset.inspAccent))}),ve&&ve.addEventListener("click",P=>{let K=P.target.closest("[data-focus-id]"),_e=P.target.closest("[data-manifest-id]"),be=K&&K.dataset.focusId||_e&&_e.dataset.manifestId;be&&(n("playChime",0),D.mode!=="inspect"&&fe("inspect"),i.focusOnBuilding(be),r&&r.scrollIntoView({behavior:"smooth",block:"center"}))}),Ve.on("selection:change",()=>{Oe(),Ce(),ye()}),Ve.on("globe:shake",({totalShakes:P})=>{n("playGlobeShake"),s("GLOBE",`SNOW VORTEX ENGAGED (SHAKE #${P}) \xB7 1,280 FLAKES AIRBORNE`,"orange"),ye()}),Ve.on("piece:placed",({item:P,restored:K})=>{n("playPlace");let _e=pn(P.type),be=(_e?_e.name:P.type).toUpperCase();s("BUILD",`${K?"RESTORED":"PLACED"} ${be} AT (${P.x.toFixed(1)}, ${P.z.toFixed(1)})`,"green"),Z(),ye()}),Ve.on("piece:removed",({item:P})=>{n("playDelete");let K=pn(P.type),_e=(K?K.name:P.type).toUpperCase();s("BUILD",`REMOVED ${_e} FROM SNOW TERRACE`,"info"),Z(),ye()}),Ve.on("preset:loaded",({label:P,count:K,undone:_e})=>{s("PRESET",_e?"REVERTED VILLAGE LAYOUT":`LOADED ${String(P||"").toUpperCase()} \xB7 ${K} PROPS`,"orange"),se(),Z(),ye()}),Ve.on("lighting:change",({lighting:P})=>{s("SKY",`ATMOSPHERE PROFILE SET TO ${P.toUpperCase()}`,P==="aurora"?"green":"info"),se(),ye()}),Ve.on("snowfall:change",({snowfall:P})=>{s("SNOW",`SNOWFALL RATE SET TO ${P.toUpperCase()}`,"info"),se(),ye()}),Ve.on("glass:change",({visible:P})=>{s("DOME",P?"CRYSTAL GLASS DOME MOUNTED":"GLASS DOME HIDDEN FOR OPEN EDITING","info"),se()}),Ve.on("blueprint:change",({enabled:P})=>{s("CAD",P?"BLUEPRINT WIREFRAME & POLAR GRID ONLINE":"BLUEPRINT CAD OVERLAY OFF",P?"orange":"info"),se(),ye()}),Ve.on("camera:change",()=>{se()}),Ve.on("camera:orbit",()=>{se()}),Ve.on("structure:action",({action:P,name:K,lightsOn:_e,ovenTemp:be,accent:Te})=>{let je=String(K||"STRUCTURE").toUpperCase();P==="lights"?(n("playClick"),s("HEARTH",`${je} \xB7 HEARTH LIGHTS ${_e?"ONLINE":"DIMMED"}`,_e?"green":"info")):P==="stoke"?(n("playStoke"),s("OVEN",`${je} \xB7 CHIMNEY STOKED TO ${Math.round(be)}\xB0F`,"orange")):P==="icing"?(n("playIcing"),s("PIPE",`${je} \xB7 FRESH ROYAL ICING PIPED (100%)`,"green")):P==="accent"&&s("PAINT",`${je} \xB7 FROSTING ACCENT SET TO ${String(Te).toUpperCase()}`,"info"),Oe(),Ce(),ye()}),Ve.on("village:all-lights",()=>{n("playChime",4),s("OVEN","ALL VILLAGE HEARTHS & LANTERNS ILLUMINATED","green"),Oe(),Ce(),ye()}),Ve.on("village:refresh-icing",()=>{n("playIcing"),s("PIPE","FRESH ROYAL ICING RESTORED ACROSS ALL 6 HERO STRUCTURES","green"),Oe(),Ce(),ye()}),Ve.on("droid:clicked",({id:P,duty:K})=>{n("playDroidHop"),s(P,String(K||"PATROL NOMINAL").toUpperCase(),"orange")}),Ve.on("droid:parade",({count:P})=>{n("playParade"),s("DROID",`${P} AUTONOMOUS UNITS EXECUTING SNOW PARADE FORMATION`,"green")}),Ve.on("globe:snapshot",({filename:P})=>{s("SNAP",`EXPORTED 3D GLOBE PNG \xB7 ${String(P||"").toUpperCase()}`,"green")}),Ve.on("hover:coord",P=>{if(v){if(P.eraser){v.textContent=P.label||"ERASER";return}Number.isFinite(P.x)&&Number.isFinite(P.z)?v.textContent=`X ${P.x.toFixed(1)} \xB7 Z ${P.z.toFixed(1)} \xB7 ${P.valid?"OK":P.reason}`:v.textContent="R 9.2M"}}),Ve.on("milestone:earned",({milestone:P})=>{n("playMilestone"),Ne("MILESTONE",`${P.title.toUpperCase()} COMPLETE`,{duration:4200}),ye()}),Ve.on("crown:unlocked",()=>{n("playCrownUnlock"),Ne("CROWN UNLOCKED","GOLDEN SUGAR-STAR SPIRE + CANDY EXPRESS SLEIGH ACTIVE",{isCrown:!0,duration:6500}),ye()}),Xe(),{setMode:fe,rotateBuildPiece:qe,cycleBuildScale:Re,toggleEraser:A,selectBuildCategory:E,selectBuildTool:X,showToast:Ne,renderAll:Xe}}var Df=Ai(()=>{Zr()});function lx(){return typeof window>"u"?null:window.AudioContext||window.webkitAudioContext||null}function hx(i){let t=Math.floor(i.sampleRate*2),n=i.createBuffer(1,t,i.sampleRate),s=n.getChannelData(0),r=0,o=0,a=0;for(let c=0;c<t;c++){let l=Math.random()*2-1;r=.997*r+l*.029,o=.985*o+l*.032,a=.95*a+l*.048;let u=(r+o+a+l*.184)*.55;s[c]=Math.max(-1,Math.min(1,u*.5+l*.5))}return n}function Ln(){if(!jo)return null;if(!an){let i=lx();if(!i)return null;try{an=new i,ms=an.createDynamicsCompressor(),ms.threshold.setValueAtTime(-14,an.currentTime),ms.knee.setValueAtTime(16,an.currentTime),ms.ratio.setValueAtTime(4,an.currentTime),ms.attack.setValueAtTime(.005,an.currentTime),ms.release.setValueAtTime(.18,an.currentTime),Wt=an.createGain(),Wt.gain.setValueAtTime(.75,an.currentTime),Wt.connect(ms),ms.connect(an.destination),ml=hx(an)}catch{return an=null,null}}if(an.state==="suspended")try{let i=an.resume();i&&typeof i.catch=="function"&&i.catch(()=>{})}catch{}return an}function ux(i){let e=Uf.length,t=Math.floor(i),n=0;for(;t<0;)t+=e,n-=1;for(;t>=e;)t-=e,n+=1;return Uf[t]*Math.pow(2,n)}function un(i,e,t,n,s=.15,r=0){let o=Math.max(i.currentTime,t),a=Math.max(.06,n),c=s,l=i.createGain();l.gain.setValueAtTime(1e-4,o),l.gain.linearRampToValueAtTime(c,o+.007),l.gain.exponentialRampToValueAtTime(Math.max(1e-4,c*.28),o+a*.35),l.gain.exponentialRampToValueAtTime(1e-4,o+a),l.connect(Wt);let u=i.createOscillator();u.type="sine",u.frequency.setValueAtTime(e,o),r&&u.detune.setValueAtTime(r,o),u.connect(l),u.start(o),u.stop(o+a+.02);let d=i.createGain();d.gain.setValueAtTime(1e-4,o),d.gain.linearRampToValueAtTime(c*.22,o+.005),d.gain.exponentialRampToValueAtTime(1e-4,o+a*.55),d.connect(Wt);let f=i.createOscillator();f.type="triangle",f.frequency.setValueAtTime(e*2,o),f.connect(d),f.start(o),f.stop(o+a*.6+.02);let h=i.createGain();h.gain.setValueAtTime(1e-4,o),h.gain.linearRampToValueAtTime(c*.075,o+.003),h.gain.exponentialRampToValueAtTime(1e-4,o+Math.min(.14,a*.3)),h.connect(Wt);let m=i.createOscillator();m.type="sine",m.frequency.setValueAtTime(e*3,o),m.connect(h),m.start(o),m.stop(o+Math.min(.16,a*.35))}function li(i,e){if(!ml)return;let t=Math.max(i.currentTime,e.startTime||i.currentTime),n=e.duration||.2,s=i.createBufferSource();s.buffer=ml;let r=Math.max(0,ml.duration-n-.05),o=r>0?Math.random()*r:0,a=i.createBiquadFilter();a.type=e.filterType||"bandpass",a.Q.setValueAtTime(e.q||1.2,t),a.frequency.setValueAtTime(e.freqStart||1e3,t),e.freqMid&&a.frequency.exponentialRampToValueAtTime(Math.max(30,e.freqMid),t+n*(e.midPoint||.35)),e.freqEnd&&a.frequency.exponentialRampToValueAtTime(Math.max(30,e.freqEnd),t+n);let c=i.createGain(),l=Math.min(n*.45,e.attack||.02),u=e.gain||.14;c.gain.setValueAtTime(1e-4,t),c.gain.linearRampToValueAtTime(u,t+l),c.gain.exponentialRampToValueAtTime(1e-4,t+n),s.connect(a),a.connect(c),c.connect(Wt),s.start(t,o,n+.02),s.stop(t+n+.03)}var Uf,an,Wt,ms,ml,jo,Yt,tu=Ai(()=>{Uf=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.51,1567.98],an=null,Wt=null,ms=null,ml=null,jo=!1;Yt={setEnabled(i){if(jo=!!i,jo){let e=Ln();if(e&&Wt){let t=e.currentTime;Wt.gain.cancelScheduledValues(t),Wt.gain.setValueAtTime(Math.max(1e-4,Wt.gain.value),t),Wt.gain.linearRampToValueAtTime(.75,t+.035)}}else if(an&&Wt){let e=an.currentTime;Wt.gain.cancelScheduledValues(e),Wt.gain.setValueAtTime(Math.max(1e-4,Wt.gain.value),e),Wt.gain.exponentialRampToValueAtTime(1e-4,e+.045)}return jo},isEnabled(){return jo},unlock(){return!!Ln()},playClick(){let i=Ln();if(!i)return;let e=i.currentTime,t=i.createOscillator(),n=i.createGain();t.type="sine",t.frequency.setValueAtTime(980,e),t.frequency.exponentialRampToValueAtTime(420,e+.022),n.gain.setValueAtTime(1e-4,e),n.gain.linearRampToValueAtTime(.09,e+.002),n.gain.exponentialRampToValueAtTime(1e-4,e+.028),t.connect(n),n.connect(Wt),t.start(e),t.stop(e+.032),li(i,{startTime:e,duration:.014,filterType:"bandpass",freqStart:2800,freqEnd:1600,q:2.2,attack:.001,gain:.055})},playChime(i=0){let e=Ln();if(!e)return;let t=typeof i=="number"&&Number.isFinite(i)?i:0;un(e,ux(t),e.currentTime,.44,.145,0)},playPlace(i="houses"){let e=Ln();if(!e)return;let t=e.currentTime,n=e.createOscillator(),s=e.createGain();n.type="sine",n.frequency.setValueAtTime(i==="houses"?190:240,t),n.frequency.exponentialRampToValueAtTime(88,t+.075),s.gain.setValueAtTime(1e-4,t),s.gain.linearRampToValueAtTime(.14,t+.005),s.gain.exponentialRampToValueAtTime(1e-4,t+.09),n.connect(s),s.connect(Wt),n.start(t),n.stop(t+.1),li(e,{startTime:t,duration:.06,filterType:"lowpass",freqStart:950,freqEnd:320,q:1,attack:.004,gain:.07}),i==="candy"?(un(e,783.99,t+.02,.26,.12,0),un(e,1174.66,t+.075,.32,.12,3)):i==="life"?(un(e,659.25,t+.02,.24,.12,-2),un(e,880,t+.07,.28,.13,0),un(e,1046.5,t+.12,.34,.11,2)):(un(e,523.25,t+.02,.3,.13,0),un(e,783.99,t+.08,.38,.13,2))},playDelete(){let i=Ln();if(!i)return;let e=i.currentTime;li(i,{startTime:e,duration:.14,filterType:"bandpass",freqStart:1200,freqEnd:460,q:1.4,attack:.01,gain:.09}),un(i,587.33,e,.18,.085,-4),un(i,440,e+.055,.22,.08,-6)},playGlobeShake(){let i=Ln();if(!i)return;let e=i.currentTime;li(i,{startTime:e,duration:1.15,filterType:"bandpass",freqStart:320,freqMid:1450,freqEnd:280,midPoint:.35,q:1.7,attack:.14,gain:.16}),li(i,{startTime:e+.08,duration:.95,filterType:"bandpass",freqStart:900,freqMid:2600,freqEnd:740,midPoint:.42,q:3.2,attack:.16,gain:.075});let t=[1046.5,1318.51,1567.98,1174.66,1760,2093];for(let n=0;n<t.length;n++)un(i,t[n],e+.06+n*.075,.56,.068,(n-2.5)*4)},playIcing(){let i=Ln();if(!i)return;let e=i.currentTime;li(i,{startTime:e,duration:.3,filterType:"bandpass",freqStart:1800,freqMid:4800,freqEnd:2600,midPoint:.45,q:2.4,attack:.03,gain:.095});let t=[1318.51,1567.98,1975.53,2637.02];for(let n=0;n<t.length;n++)un(i,t[n],e+n*.045,.28,.085,(n-1.5)*3)},playStoke(){let i=Ln();if(!i)return;let e=i.currentTime;li(i,{startTime:e,duration:.38,filterType:"lowpass",freqStart:240,freqMid:760,freqEnd:170,midPoint:.28,q:1.4,attack:.04,gain:.19});let t=i.createOscillator(),n=i.createGain();t.type="triangle",t.frequency.setValueAtTime(115,e),t.frequency.exponentialRampToValueAtTime(162,e+.11),t.frequency.exponentialRampToValueAtTime(92,e+.34),n.gain.setValueAtTime(1e-4,e),n.gain.linearRampToValueAtTime(.11,e+.045),n.gain.exponentialRampToValueAtTime(1e-4,e+.36),t.connect(n),n.connect(Wt),t.start(e),t.stop(e+.38);for(let s=0;s<3;s++)li(i,{startTime:e+.07+s*.075,duration:.018,filterType:"highpass",freqStart:3200+s*400,q:1.5,attack:.002,gain:.055})},playDroidHop(){let i=Ln();if(!i)return;let e=i.currentTime,t=i.createOscillator(),n=i.createGain();t.type="sine",t.frequency.setValueAtTime(480,e),t.frequency.exponentialRampToValueAtTime(920,e+.065),t.frequency.exponentialRampToValueAtTime(740,e+.12),t.frequency.exponentialRampToValueAtTime(1240,e+.18),n.gain.setValueAtTime(1e-4,e),n.gain.linearRampToValueAtTime(.12,e+.008),n.gain.exponentialRampToValueAtTime(1e-4,e+.21),t.connect(n),n.connect(Wt),t.start(e),t.stop(e+.23),un(i,1046.5,e+.09,.26,.1,2)},playMilestone(){let i=Ln();if(!i)return;let e=i.currentTime,t=[523.25,659.25,783.99,1174.66];for(let n=0;n<t.length;n++)un(i,t[n],e+n*.065,.56,.135,(n-1.5)*2)},playCrownUnlock(){let i=Ln();if(!i)return;let e=i.currentTime,t=[523.25,659.25,783.99,987.77,1174.66,1567.98,2093];for(let s=0;s<t.length;s++)un(i,t[s],e+s*.078,.85,.145,(s-3)*2);let n=[261.63,392,523.25];for(let s=0;s<n.length;s++){let r=i.createOscillator(),o=i.createGain(),a=i.createBiquadFilter();r.type="triangle",r.frequency.setValueAtTime(n[s],e),a.type="lowpass",a.frequency.setValueAtTime(920,e),o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(.065,e+.14),o.gain.exponentialRampToValueAtTime(1e-4,e+1.5),r.connect(a),a.connect(o),o.connect(Wt),r.start(e),r.stop(e+1.55)}},playSnapshot(){let i=Ln();if(!i)return;let e=i.currentTime;li(i,{startTime:e,duration:.022,filterType:"bandpass",freqStart:3100,freqEnd:1500,q:2,attack:.001,gain:.13}),li(i,{startTime:e+.055,duration:.028,filterType:"bandpass",freqStart:2200,freqEnd:980,q:1.8,attack:.001,gain:.11}),un(i,1567.98,e+.06,.28,.075,0)},playParade(){let i=Ln();if(!i)return;let e=i.currentTime,t=[{f:523.25,dt:0,dur:.22,v:.13},{f:659.25,dt:.11,dur:.22,v:.14},{f:783.99,dt:.22,dur:.24,v:.15},{f:1046.5,dt:.33,dur:.28,v:.16},{f:880,dt:.46,dur:.22,v:.14},{f:1046.5,dt:.57,dur:.46,v:.17}];for(let s=0;s<t.length;s++){let r=t[s];un(i,r.f,e+r.dt,r.dur,r.v,0)}let n=[0,.22,.44,.57];for(let s=0;s<n.length;s++)li(i,{startTime:e+n[s],duration:.032,filterType:"bandpass",freqStart:1450,freqEnd:780,q:2,attack:.002,gain:.065})}}});function dx(){if(typeof document>"u"||!document.head||document.getElementById(Of))return;let i=document.createElement("style");i.id=Of,i.textContent=`
#dispatch-log-feed .gv-log-row {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 2px 0;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 12px;
  line-height: 1.48;
  color: var(--text-secondary, #b8b3b0);
}
#dispatch-log-feed .gv-log-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
  transform: translateY(-1px);
  background: var(--text-muted, #8a8380);
}
#dispatch-log-feed .gv-log-dot.lvl-orange,
#dispatch-log-feed .gv-log-dot.lvl-warn {
  background: var(--accent-orange, #ef6f2e);
}
#dispatch-log-feed .gv-log-dot.lvl-green {
  background: var(--accent-green, #a0ca92);
}
#dispatch-log-feed .gv-log-time {
  color: var(--text-muted, #8a8380);
  flex-shrink: 0;
  font-variant-numeric: tabular-nums;
}
#dispatch-log-feed .gv-log-src {
  flex-shrink: 0;
  color: var(--text-bone, #eeeeee);
  letter-spacing: 0.04em;
}
#dispatch-log-feed .gv-log-src.lvl-orange,
#dispatch-log-feed .gv-log-src.lvl-warn {
  color: var(--accent-orange, #ef6f2e);
}
#dispatch-log-feed .gv-log-src.lvl-green {
  color: var(--accent-green, #a0ca92);
}
#dispatch-log-feed .gv-log-msg {
  color: var(--text-secondary, #b8b3b0);
  min-width: 0;
  word-break: break-word;
}
#dispatch-log-feed .gv-log-msg.lvl-green {
  color: var(--text-bone, #eeeeee);
}
#dispatch-log-feed .gv-log-msg.lvl-warn {
  color: var(--text-primary, #fafafa);
}
#dispatch-cmd-bar .gv-cmd-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: var(--font-mono, ui-monospace, monospace);
  font-size: 11px;
  letter-spacing: 0.03em;
  padding: 5px 9px;
  border-radius: var(--radius-btn, 3px);
  border: 1px solid var(--border-hairline, #2e2c2b);
  background: var(--bg-lift, #1f1d1c);
  color: var(--text-secondary, #b8b3b0);
  transition: border-color 120ms ease, background-color 120ms ease, color 120ms ease;
}
#dispatch-cmd-bar .gv-cmd-chip:hover {
  border-color: var(--border-stroke, #3d3a39);
  background: var(--bg-surface-2, #2e2c2b);
  color: var(--text-primary, #fafafa);
}
#dispatch-cmd-bar .gv-cmd-chip.is-fired {
  border-color: var(--accent-orange, #ef6f2e);
  color: var(--text-primary, #fafafa);
}
#dispatch-cmd-bar .gv-cmd-prompt {
  color: var(--accent-orange, #ef6f2e);
}
`,document.head.appendChild(i)}function fx(i=new Date){let e=String(i.getHours()).padStart(2,"0"),t=String(i.getMinutes()).padStart(2,"0"),n=String(i.getSeconds()).padStart(2,"0");return`${e}:${t}:${n}`}function Bf(i,e){return typeof document>"u"?null:i?typeof i=="string"?document.getElementById(i.replace(/^#/,"")):i:document.getElementById(e)}function px(i){let e=document.createElement("div");e.className="gv-log-row";let t=document.createElement("span");t.className=`gv-log-dot lvl-${i.level}`,t.setAttribute("aria-hidden","true");let n=document.createElement("span");n.className="gv-log-time",n.textContent=i.time;let s=document.createElement("span");s.className=`gv-log-src lvl-${i.level}`,s.textContent=`[${i.source}]`;let r=document.createElement("span");return r.className=`gv-log-msg lvl-${i.level}`,r.textContent=i.message,e.appendChild(t),e.appendChild(n),e.appendChild(s),e.appendChild(r),e}function Kn(i,e,t="info"){let n=t==="orange"||t==="green"||t==="warn"?t:"info",s=String(i||"SYS").toUpperCase(),r=String(e||""),o=`${s}:${r}`,a=Date.now(),c=Ff.get(o)||0;if(a-c<160)return null;Ff.set(o,a),nu+=1;let l={time:fx(new Date),source:s,message:r,level:n};if(_l.push(l),_l.length>Nf&&_l.shift(),An&&typeof document<"u"){for(An.appendChild(px(l));An.children.length>Nf;)An.removeChild(An.firstChild);if(typeof An.scrollTo=="function")try{An.scrollTo({top:An.scrollHeight,behavior:"smooth"})}catch{An.scrollTop=An.scrollHeight}else An.scrollTop=An.scrollHeight}return l}function mx(){for(let i of gl)try{i()}catch{}gl=[],!(!Ve||typeof Ve.on!="function")&&(gl.push(Ve.on("milestone:earned",i=>{let e=i&&i.milestone&&i.milestone.title?i.milestone.title.toUpperCase():"COZY MILESTONE",t=qr();Kn("MILESTONE",`${e} COMPLETE (${t}/${hi.length})`,"green")})),gl.push(Ve.on("crown:unlocked",()=>{Kn("CROWN","ALL 6 MILESTONES COMPLETE \xB7 GOLDEN SUGAR-STAR CROWN & CANDY SLEIGH DEPLOYED","green")})))}function gx(i){if(!yl||typeof document>"u")return;yl.innerHTML="";let e=[{id:"shakeGlobe",label:"globe --shake",title:"Shake the 3D snow globe to swirl 1,280 snowflakes",fallbackSrc:"GLOBE",fallbackMsg:"GLOBE --SHAKE \xB7 3D SNOWFALL VORTEX ENGAGED",fallbackLvl:"orange",fallbackSfx:()=>Yt.playGlobeShake()},{id:"allLightsOn",label:"bake --all-lights",title:"Illuminate all village hearths and stoke every chimney",fallbackSrc:"OVEN",fallbackMsg:"BAKE --ALL-LIGHTS \xB7 ALL VILLAGE HEARTHS ILLUMINATED & STOKED",fallbackLvl:"orange",fallbackSfx:()=>Yt.playStoke()},{id:"refreshAllIcing",label:"pipe --refresh-icing",title:"Pipe fresh royal icing onto all gingerbread rooftops",fallbackSrc:"PIPE",fallbackMsg:"PIPE --REFRESH-ICING \xB7 ALL ROOFTOP ICING RESTORED TO 100%",fallbackLvl:"green",fallbackSfx:()=>Yt.playIcing()},{id:"droidParade",label:"droid --parade",title:"Trigger autonomous 3D Factory Droid salute parade",fallbackSrc:"DROID",fallbackMsg:"DROID --PARADE \xB7 AUTONOMOUS WINTER CREW FORMATION SALUTE",fallbackLvl:"orange",fallbackSfx:()=>Yt.playParade()},{id:"toggleAurora",label:"sky --aurora",title:"Toggle Boreal Aurora sky lighting inside the snow globe",fallbackSrc:"SKY",fallbackMsg:"SKY --AURORA \xB7 ATMOSPHERIC LIGHTING PROFILE UPDATED",fallbackLvl:"green",fallbackSfx:()=>Yt.playChime(4)},{id:"resetCamera",label:"cam --reset",title:"Smooth-orbit camera back to classic snow globe overview",fallbackSrc:"CAM",fallbackMsg:"CAM --RESET \xB7 ORBIT VIEWPORT CENTERED ON DOME",fallbackLvl:"info",fallbackSfx:()=>Yt.playClick()}];for(let t of e){let n=document.createElement("button");n.type="button",n.className="gv-cmd-chip",n.dataset.cmd=t.id,n.title=t.title;let s=document.createElement("span");s.className="gv-cmd-prompt",s.textContent=">";let r=document.createElement("span");r.textContent=t.label,n.appendChild(s),n.appendChild(r),n.addEventListener("click",()=>{n.classList.add("is-fired"),setTimeout(()=>n.classList.remove("is-fired"),240);let o=i&&typeof i[t.id]=="function"?i[t.id]:null,a=nu;o?(o(),nu===a&&Kn(t.fallbackSrc,t.fallbackMsg,t.fallbackLvl)):(t.fallbackSfx(),Kn(t.fallbackSrc,t.fallbackMsg,t.fallbackLvl))}),yl.appendChild(n)}}function iu(i,e,t={}){dx(),An=Bf(i,"dispatch-log-feed"),yl=Bf(e,"dispatch-cmd-bar"),_l=[],An&&(An.innerHTML=""),gx(t),mx();let n=D&&Array.isArray(D.buildings)&&D.buildings.length||6,s=D&&D.stats&&D.stats.activeDroids||3,r=D&&D.stats&&D.stats.snowflakeCount||1280;Kn("SYS",`SECTOR 12 3D SNOW GLOBE ONLINE \xB7 DOME R 9.2M \xB7 ${r.toLocaleString("en-US")} SNOWFLAKES`,"green"),Kn("OVEN",`${n} HERO STRUCTURES NOMINAL \xB7 DROID HQ HEARTH 385\xB0F`,"orange"),Kn("DROID",`${s} AUTONOMOUS 3D UNITS ON COZY PATROL \xB7 SYNC OK`,"info"),Kn("TERM","SANDBOX CONSOLE READY \xB7 ORBIT, SHAKE [SPACE], BUILD, OR RUN A CLI CHIP","info")}var Nf,Of,An,yl,_l,gl,nu,Ff,Hf=Ai(()=>{Zr();tu();Nf=60,Of="gv-dispatch-log-styles",An=null,yl=null,_l=[],gl=[],nu=0,Ff=new Map});var _x=Wf(()=>{Zr();Pf();Df();tu();Hf();function yx(i){if(!i)return!1;let e=i.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||i.isContentEditable}function zf(){hu();let i=document.getElementById("snowglobe-canvas"),e=document.getElementById("globe-stage");if(!i||!e)return;let t=If(i,e),n=Lf({globe:t,audio:Yt,pushLog:Kn}),s=document.getElementById("dispatch-log-feed"),r=document.getElementById("dispatch-cmd-bar");typeof iu=="function"&&s&&r&&iu(s,r,{shakeGlobe:()=>t.triggerShake(),allLightsOn:()=>t.setAllLightsOn(),refreshAllIcing:()=>t.refreshAllIcing(),droidParade:()=>t.triggerDroidParade(),resetCamera:()=>{t.setAutoOrbit(!1),t.setCameraPreset("overview")},toggleAurora:()=>{let o=D.lighting==="aurora"?"midnight":"aurora";t.setLightingMood(o)}}),Yi(),n.renderAll(),window.addEventListener("keydown",o=>{if(yx(o.target))return;if((o.ctrlKey||o.metaKey)&&o.key.toLowerCase()==="z"){o.preventDefault(),t.undoLastAction()&&Yt&&typeof Yt.playClick=="function"&&Yt.playClick();return}if(o.ctrlKey||o.metaKey||o.altKey)return;let a=o.key.toLowerCase();if(o.code==="Space"){o.preventDefault(),t.triggerShake();return}if(a==="1"){n.setMode("inspect");return}if(a==="2"){n.setMode("build");return}if(a==="g"){t.setBlueprintMode(!D.blueprint);return}if(a==="v"){t.setGlassVisible(!D.glassVisible);return}if(a==="r"||a==="]"){D.mode==="build"&&n.rotateBuildPiece(Math.PI/6);return}if(a==="["){D.mode==="build"&&n.rotateBuildPiece(-Math.PI/6);return}if(a==="s"){D.mode==="build"&&n.cycleBuildScale();return}if(a==="e"){n.toggleEraser();return}if(a==="p"){t.takeSnapshot()&&(Yt&&typeof Yt.playSnapshot=="function"&&Yt.playSnapshot(),n.showToast("SNAPSHOT","PNG EXPORTED FROM 3D SNOW GLOBE",{duration:2800}));return}if(a==="m"){let c=!D.audioEnabled;D.audioEnabled=c,Yt&&typeof Yt.setEnabled=="function"&&Yt.setEnabled(c),c&&Yt&&typeof Yt.playChime=="function"&&Yt.playChime(3),n.renderAll(),typeof Kn=="function"&&Kn("AUDIO",c?"COZY WEB AUDIO SYNTHESIZER ONLINE":"AUDIO SYNTHESIZER MUTED",c?"green":"info");return}a==="escape"&&(D.selectedId?t.selectStructure(null):D.eraserMode?n.toggleEraser(!1):D.mode==="build"&&n.setMode("inspect"))}),window.__GINGERBREAD_GLOBE__={state:D,globe:t,ui:n}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",zf):zf()});_x();})();
