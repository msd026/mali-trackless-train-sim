(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))n(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(a){if(a.ep)return;a.ep=!0;const r=t(a);fetch(a.href,r)}})();const Sd=Math.PI/180,Ts=[{id:"s-curve",profile:"mali-full",name:"S-Curve / Double Chicane",shortName:"S-Curve Chicane",description:"Tight opposing R 9.0 m curves inside a narrow 4.2 m curbed corridor. Designed to expose 2WS inner-curb clipping vs. 4WS follow-the-leader tracking.",roadWidthM:4.2,recommendedSpeedKmh:14,defaultSurface:"asphalt",ambientTempC:42,segments:[{type:"straight",length:38,gradePct:0,surface:"asphalt"},{type:"arc",radius:9,angleDeg:115,gradePct:0,surface:"asphalt"},{type:"straight",length:5.5,gradePct:0,surface:"asphalt"},{type:"arc",radius:9,angleDeg:-135,gradePct:0,surface:"asphalt"},{type:"straight",length:5.5,gradePct:0,surface:"asphalt"},{type:"arc",radius:9.2,angleDeg:85,gradePct:0,surface:"asphalt"},{type:"straight",length:26,gradePct:0,surface:"asphalt"}],speedBumps:[],landmarks:[{label:"Chicane Apex 1 (R 9.0 m)",s:47},{label:"Reversal Apex 2 (R 9.0 m)",s:71}]},{id:"roundabout",profile:"mali-full",name:"Bamako Tight Roundabout & U-Turn",shortName:"Bamako Roundabout",description:"Tight R 7.8 m urban roundabout loop (Place CAN / Badalabougou style) with entry/exit fillets and return boulevard.",roadWidthM:4.8,recommendedSpeedKmh:12,defaultSurface:"asphalt",ambientTempC:42,segments:[{type:"straight",length:38,gradePct:0,surface:"asphalt"},{type:"arc",radius:9.5,angleDeg:-45,gradePct:.5,surface:"asphalt"},{type:"arc",radius:7.8,angleDeg:270,gradePct:1,surface:"asphalt"},{type:"arc",radius:9.5,angleDeg:-45,gradePct:-.5,surface:"asphalt"},{type:"straight",length:34,gradePct:0,surface:"asphalt"}],speedBumps:[{s:34,label:"Entry Dos d'Âne"}],landmarks:[{label:"Roundabout Island (R 7.8 m)",s:63}]},{id:"bamako-corridor",profile:"mali-full",name:"Bamako ACI 2000 → Parc National Route",shortName:"ACI 2000 → Parc National",description:"Representative Bamako shuttle route: paved Avenue du Mali, 6% bridge/hill grade, dos d'âne speed bumps, and a high-resistance laterite shoulder section.",roadWidthM:5.4,recommendedSpeedKmh:18,defaultSurface:"asphalt",ambientTempC:42,segments:[{type:"straight",length:44,gradePct:0,surface:"asphalt"},{type:"arc",radius:15,angleDeg:-60,gradePct:2.5,surface:"asphalt"},{type:"straight",length:34,gradePct:6,surface:"asphalt"},{type:"arc",radius:13,angleDeg:75,gradePct:-4.5,surface:"asphalt"},{type:"straight",length:18,gradePct:-1.5,surface:"laterite"},{type:"arc",radius:14.5,angleDeg:38,gradePct:0,surface:"laterite"},{type:"arc",radius:14.5,angleDeg:-38,gradePct:0,surface:"laterite"},{type:"straight",length:14,gradePct:0,surface:"asphalt"},{type:"arc",radius:13.5,angleDeg:-50,gradePct:1,surface:"asphalt"},{type:"straight",length:28,gradePct:0,surface:"asphalt"}],speedBumps:[{s:40,label:"Dos d'Âne — ACI 2000"},{s:170,label:"Dos d'Âne — Parc National"}],landmarks:[{label:"6% Bridge Climb",s:76},{label:"Laterite Shoulder Section",s:126}]},{id:"figure-8",profile:"mali-full",name:"Figure-8 Reversal Loop",shortName:"Figure-8 Loop",description:"Continuous 245° left-to-right steering transition through a central crossover, testing multi-coach articulation stability.",roadWidthM:4.8,recommendedSpeedKmh:14,defaultSurface:"asphalt",ambientTempC:42,segments:[{type:"straight",length:38,gradePct:0,surface:"asphalt"},{type:"arc",radius:9.5,angleDeg:245,gradePct:0,surface:"asphalt"},{type:"straight",length:15,gradePct:0,surface:"asphalt"},{type:"arc",radius:9.5,angleDeg:-245,gradePct:0,surface:"asphalt"},{type:"straight",length:28,gradePct:0,surface:"asphalt"}],speedBumps:[],landmarks:[{label:"Crossover Bridge",s:86}]},{id:"slalom",profile:"mali-full",name:"Obstacle Bollard Slalom",shortName:"Bollard Slalom",description:"Alternating R 9.0 m chicane gates lined with safety bollards to verify rear-coach centerline fidelity and tail-swing clearance.",roadWidthM:4.6,recommendedSpeedKmh:14,defaultSurface:"asphalt",ambientTempC:42,segments:[{type:"straight",length:38,gradePct:0,surface:"asphalt"},{type:"arc",radius:9,angleDeg:68,gradePct:0,surface:"asphalt"},{type:"straight",length:2.5,gradePct:0,surface:"asphalt"},{type:"arc",radius:9,angleDeg:-132,gradePct:0,surface:"asphalt"},{type:"straight",length:2.5,gradePct:0,surface:"asphalt"},{type:"arc",radius:9,angleDeg:132,gradePct:0,surface:"asphalt"},{type:"straight",length:2.5,gradePct:0,surface:"asphalt"},{type:"arc",radius:9,angleDeg:-132,gradePct:0,surface:"asphalt"},{type:"straight",length:2.5,gradePct:0,surface:"asphalt"},{type:"arc",radius:9,angleDeg:64,gradePct:0,surface:"asphalt"},{type:"straight",length:28,gradePct:0,surface:"asphalt"}],speedBumps:[{s:33,label:"Gate Entry Strip"}],landmarks:[{label:"Bollard Gate Zone",s:75}]},{id:"us-driveway-scurve",profile:"us-mini",name:"US Driveway & Cul-de-Sac S-Curve",shortName:"Driveway S-Curve (7.5 ft)",description:"1:2.5 scale residential driveway & side-yard chicane (2.3 m / 7.5 ft wide, opposing R 3.4 m / 11.2 ft bends). Demonstrates 4WS clearance vs. 2WS curb strike.",roadWidthM:2.3,recommendedSpeedKmh:10,defaultSurface:"asphalt",ambientTempC:22,segments:[{type:"straight",length:14,gradePct:0,surface:"asphalt"},{type:"arc",radius:3.35,angleDeg:125,gradePct:0,surface:"asphalt"},{type:"straight",length:2.6,gradePct:0,surface:"asphalt"},{type:"arc",radius:3.35,angleDeg:-145,gradePct:0,surface:"asphalt"},{type:"straight",length:2.6,gradePct:0,surface:"asphalt"},{type:"arc",radius:3.45,angleDeg:95,gradePct:0,surface:"asphalt"},{type:"straight",length:11,gradePct:0,surface:"asphalt"}],speedBumps:[],landmarks:[{label:"Side-Yard Chicane (R 11.2 ft)",s:17.5},{label:"Cul-de-Sac Reversal",s:27}]},{id:"us-parking-slalom",profile:"us-mini",name:"US Parking Lot Cone Slalom & 180° Hairpin",shortName:"Parking Cone Slalom",description:"Suburban parking lot validation course (2.6 m / 8.5 ft lane) combining alternating cone slalom gates with a tight R 3.0 m (9.8 ft) 180° hairpin turnaround.",roadWidthM:2.6,recommendedSpeedKmh:12,defaultSurface:"asphalt",ambientTempC:22,segments:[{type:"straight",length:14,gradePct:0,surface:"asphalt"},{type:"arc",radius:3.2,angleDeg:65,gradePct:0,surface:"asphalt"},{type:"straight",length:1.2,gradePct:0,surface:"asphalt"},{type:"arc",radius:3.2,angleDeg:-130,gradePct:0,surface:"asphalt"},{type:"straight",length:1.2,gradePct:0,surface:"asphalt"},{type:"arc",radius:3.2,angleDeg:130,gradePct:0,surface:"asphalt"},{type:"straight",length:1.2,gradePct:0,surface:"asphalt"},{type:"arc",radius:3.2,angleDeg:-65,gradePct:0,surface:"asphalt"},{type:"straight",length:4,gradePct:0,surface:"asphalt"},{type:"arc",radius:3,angleDeg:180,gradePct:0,surface:"asphalt"},{type:"straight",length:13,gradePct:0,surface:"asphalt"}],speedBumps:[{s:12.5,label:"Driveway Apron Lip"}],landmarks:[{label:"Cone Slalom Gates",s:24},{label:"180° Hairpin (R 9.8 ft)",s:41}]}];function Md(i){const e=[];let t=0,n=0,a=0,r=0;for(const o of i.segments)if(o.type==="straight"){const s=o.length,l=Math.cos(a)*s,c=Math.sin(a)*s;e.push({type:"straight",sStart:r,sEnd:r+s,length:s,x0:t,y0:n,heading0:a,curvature:0,gradePct:o.gradePct??0,surface:o.surface??i.defaultSurface??"asphalt"}),t+=l,n+=c,r+=s}else if(o.type==="arc"){const s=o.angleDeg*Sd,l=s>=0?1:-1,c=Math.abs(s)*o.radius,p=l/o.radius,h=t-l*o.radius*Math.sin(a),u=n+l*o.radius*Math.cos(a),m=Math.atan2(n-u,t-h);e.push({type:"arc",sStart:r,sEnd:r+c,length:c,radius:o.radius,sign:l,cx:h,cy:u,startAngle:m,angleRad:s,heading0:a,curvature:p,gradePct:o.gradePct??0,surface:o.surface??i.defaultSurface??"asphalt"});const v=m+s;t=h+o.radius*Math.cos(v),n=u+o.radius*Math.sin(v),a+=s,r+=c}return{compiled:e,totalLengthM:r}}function Uo(i,e,t,n,a=1.25){const r=Math.max(0,Math.min(e,n));let o=i[i.length-1];for(let _=0;_<i.length;_++)if(r<=i[_].sEnd||_===i.length-1){o=i[_];break}const s=r-o.sStart;let l,c,p;if(o.type==="straight")l=o.x0+Math.cos(o.heading0)*s,c=o.y0+Math.sin(o.heading0)*s,p=o.heading0;else{const _=o.startAngle+o.sign*(s/o.radius);l=o.cx+o.radius*Math.cos(_),c=o.cy+o.radius*Math.sin(_),p=o.heading0+o.sign*(s/o.radius)}let h=o.gradePct;const u=4,m=i.indexOf(o);if(s<u&&m>0){const _=i[m-1],d=.5+.5*(s/u);h=_.gradePct*(1-d)+o.gradePct*d}else if(o.length-s<u&&m<i.length-1){const _=i[m+1],d=.5+.5*((o.length-s)/u);h=_.gradePct*(1-d)+o.gradePct*d}let v=!1;for(let _=0;_<t.length;_++)if(Math.abs(r-t[_].s)<=a){v=!0;break}return{x:l,y:c,s:r,heading:p,curvature:o.curvature,gradePct:h,surface:o.surface,isSpeedBump:v}}function bd(i){return Ts.find(e=>e.id===i)||Ts[0]}function _c(i="mali-full"){const e=i==="us-mini"?"us-mini":"mali-full";return Ts.filter(t=>t.profile===e)}function Ed(i,e=400){const t=bd(i),n=Math.max(20,Math.floor(e)),{compiled:a,totalLengthM:r}=Md(t),o=t.speedBumps||[],s=t.profile==="us-mini",l=s?.55:1.25,c=[],p=t.roadWidthM/2;let h=1/0,u=-1/0,m=1/0,v=-1/0;for(let f=0;f<n;f++){const T=f/(n-1)*r,g=Uo(a,r,o,T,l);c.push(g),g.x-p<h&&(h=g.x-p),g.x+p>u&&(u=g.x+p),g.y-p<m&&(m=g.y-p),g.y+p>v&&(v=g.y+p)}const _=[];if(t.id==="slalom"||t.id==="us-parking-slalom"){for(const f of a)if(f.type==="arc"&&Math.abs(f.angleRad)>.9){const T=(f.sStart+f.sEnd)/2,g=Uo(a,r,o,T,l),S=-Math.sin(g.heading),O=Math.cos(g.heading),k=f.sign*(p+(s?.22:.35));_.push({x:g.x+S*k,y:g.y+O*k,s:T,side:f.sign})}}const d=s?1.2:2;return{track:t,samples:c,totalLengthM:r,roadWidthM:t.roadWidthM,bounds:{minX:h-d,maxX:u+d,minY:m-d,maxY:v+d},obstacles:_}}const Td={tractor:{wheelbaseM:3.2,lengthM:4.6,widthM:2.05,frontOverhangM:.7,rearOverhangM:.7,hitchOverhangM:1.1,maxSteerRad:38*Math.PI/180},coach:{wheelbaseM:3.2,lengthM:5.2,widthM:2.05,frontOverhangM:1,rearOverhangM:1,hitchOverhangM:1.1,drawbarLengthM:1.2,maxSteerRad:42*Math.PI/180}},xc={"mali-full":Td,"us-mini":{tractor:{wheelbaseM:1.25,lengthM:1.85,widthM:.98,frontOverhangM:.3,rearOverhangM:.3,hitchOverhangM:.44,maxSteerRad:38*Math.PI/180},coach:{wheelbaseM:1.25,lengthM:2.05,widthM:.98,frontOverhangM:.4,rearOverhangM:.4,hitchOverhangM:.44,drawbarLengthM:.48,maxSteerRad:42*Math.PI/180}}},wd={"mali-full":{tractorMassElectricKg:3350,tractorMassIceKg:3e3,coachGrossMassKg:3110,frontalAreaM2:4.6,airDensityKgM3:1.12,ambientTempC:42,initialMotorTempC:46,wheelRadiusM:.36,gearRatio:11.5,batteryCapacityKwh:96,fuelTankL:120,initialFuelL:115,avgKwhPerKmAsphalt:.86,avgKwhPerKmLaterite:1.38,auxLoadElectricKw:2.4,auxLoadIceKw:1.2,coolingBaseWPerK:95,coolingVelWPerK:18,thermalCapJPerK:42e3,torqueLossCoeff:18e-6,startSMax:35,trailStepM:.35,strikeSpacingM:1.2,finishMarginM:3,stanleyGain:2.6,minSpeedFloorMs:2},"us-mini":{tractorMassElectricKg:165,tractorMassIceKg:165,coachGrossMassKg:365,frontalAreaM2:1.1,airDensityKgM3:1.2,ambientTempC:22,initialMotorTempC:25,wheelRadiusM:.203,gearRatio:8.5,batteryCapacityKwh:5.12,fuelTankL:6.5,initialFuelL:6.2,avgKwhPerKmAsphalt:.135,avgKwhPerKmLaterite:.22,auxLoadElectricKw:.08,auxLoadIceKw:.05,coolingBaseWPerK:28,coolingVelWPerK:6,thermalCapJPerK:8500,torqueLossCoeff:45e-5,startSMax:12.5,trailStepM:.15,strikeSpacingM:.5,finishMarginM:1.5,stanleyGain:3.2,minSpeedFloorMs:1.2}},No=9.81;function Xn(i){let e=i;for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e}function $t(i,e,t){return i<e?e:i>t?t:i}function Ad(i){return i*180/Math.PI}function Ea(i){return i==="us-mini"?"us-mini":"mali-full"}function Va(i,e,t,n){const a=Math.cos(t),r=Math.sin(t),o=n.widthM/2,s=n.wheelbaseM+n.frontOverhangM,l=-n.rearOverhangM,c=(p,h)=>({x:i+p*a-h*r,y:e+p*r+h*a});return[c(s,o),c(s,-o),c(l,-o),c(l,o)]}function Fo(i,e,t,n,a,r,o=.28){const s=Math.cos(t),l=Math.sin(t),c=(r.widthM-o)/2,p=(h,u,m,v)=>({x:i+h*s-u*l,y:e+h*l+u*s,heading:t+m,steerRad:m,isFront:v});return[p(r.wheelbaseM,c,n,!0),p(r.wheelbaseM,-c,n,!0),p(0,c,a,!1),p(0,-c,a,!1)]}function Ui(i,e,t,n=-1,a=35){const r=i.length;let o=0,s=r-2;n>=0&&(o=Math.max(0,n-a),s=Math.min(r-2,n+a));let l=1/0,c=o,p=0,h=i[o].x,u=i[o].y;for(let S=o;S<=s;S++){const O=i[S],k=i[S+1],P=k.x-O.x,L=k.y-O.y,b=P*P+L*L;let M=0;b>1e-12&&(M=$t(((e-O.x)*P+(t-O.y)*L)/b,0,1));const y=O.x+M*P,U=O.y+M*L,F=(e-y)*(e-y)+(t-U)*(t-U);F<l&&(l=F,c=S,p=M,h=y,u=U)}const m=i[c],v=i[c+1],_=m.s+p*(v.s-m.s),d=m.heading+p*Xn(v.heading-m.heading),f=-Math.sin(d),T=Math.cos(d),g=(e-h)*f+(t-u)*T;return{idx:c,s:_,heading:d,closestX:h,closestY:u,signedLateral:g,absLateral:Math.abs(g),curvature:m.curvature+p*(v.curvature-m.curvature),gradePct:m.gradePct+p*(v.gradePct-m.gradePct),surface:p<.5?m.surface:v.surface,isSpeedBump:m.isSpeedBump||v.isSpeedBump}}function Oo(i,e){const t=i.length;if(e<=i[0].s)return i[0];if(e>=i[t-1].s)return i[t-1];let n=0,a=t-1;for(;a-n>1;){const c=n+a>>1;i[c].s<=e?n=c:a=c}const r=i[n],o=i[a],s=o.s-r.s,l=s>1e-9?(e-r.s)/s:0;return{x:r.x+l*(o.x-r.x),y:r.y+l*(o.y-r.y),s:e,heading:r.heading+l*Xn(o.heading-r.heading),curvature:r.curvature+l*(o.curvature-r.curvature),gradePct:r.gradePct+l*(o.gradePct-r.gradePct),surface:l<.5?r.surface:o.surface,isSpeedBump:r.isSpeedBump||o.isSpeedBump}}class Sc{constructor(e={}){this.config={scaleProfile:"mali-full",trackId:"s-curve",steeringMode:"4ws-sync",coachCount:3,targetSpeedKmh:15,powertrain:"electric",surfaceOverride:"auto",...e},this.reset(this.config)}_dims(){return xc[Ea(this.config.scaleProfile)]}_phys(){return wd[Ea(this.config.scaleProfile)]}reset(e=null){e&&(this.config={...this.config,...e}),this.config.scaleProfile=Ea(this.config.scaleProfile),this.config.coachCount=$t(Math.round(this.config.coachCount??3),1,4),this.config.targetSpeedKmh=$t(Number(this.config.targetSpeedKmh??15),2,35);const t=this._dims(),n=this._phys();this.trackData=Ed(this.config.trackId,420);const a=this.trackData.samples,r=this.config.coachCount,o=t.coach.drawbarLengthM,s=t.coach.wheelbaseM,l=t.coach.hitchOverhangM,c=t.tractor.hitchOverhangM,p=Math.min(n.startSMax,this.trackData.totalLengthM*.3),h=Oo(a,p);this.tractor={x:h.x,y:h.y,heading:h.heading,frontSteerRad:0,rearSteerRad:0,hitchAngleDeg:0,offTrackM:0,trackIdx:Math.floor(p/this.trackData.totalLengthM*(a.length-1))},this.coaches=[];let u=h.x-c*Math.cos(h.heading),m=h.y-c*Math.sin(h.heading),v=h.heading;for(let _=0;_<r;_++){const d=v,f=u-o*Math.cos(d),T=m-o*Math.sin(d),g=f-s*Math.cos(v),S=T-s*Math.sin(v),O=Ui(a,g,S,-1);this.coaches.push({index:_,x:g,y:S,heading:v,drawbarAngleRad:d,frontSteerRad:0,rearSteerRad:0,hitchAngleDeg:0,offTrackM:0,trackIdx:O.idx}),u=g-l*Math.cos(v),m=S-l*Math.sin(v)}this.speedMs=this.config.targetSpeedKmh/3.6,this.elapsedS=0,this.distanceM=0,this.startS=p,this.tractorS=p,this.finished=!1,this.lapCount=0,this.maxOffTrackM=0,this.currentOffTrackM=0,this.maxHitchAngleDeg=0,this.curbCollision=!1,this.curbStrikes=[],this.batterySocPct=88,this.batteryCapacityKwh=n.batteryCapacityKwh,this.fuelRemainingL=n.initialFuelL,this.fuelTankL=n.fuelTankL,this.fuelLPer100Km=this.config.scaleProfile==="us-mini"?3.8:18.5,this.motorTempC=n.initialMotorTempC,this.powerKw=0,this.torqueNm=0,this.gradePct=0,this.activeSurface=h.surface,this.speedBumpJolt=0,this.trails={tractor:[{x:this.tractor.x,y:this.tractor.y}],coaches:this.coaches.map(_=>[{x:_.x,y:_.y}])},this._lastTrailDist=0,this.envelopeBuckets=a.map(_=>({s:_.s,x:_.x,y:_.y,heading:_.heading,minLat:null,maxLat:null,curbStrike:!1})),this._recordEnvelopeSnapshot()}updateConfig(e={}){const t=this.config.scaleProfile,n=this.config.trackId,a=this.config.coachCount,r=this.config.steeringMode;this.config={...this.config,...e},this.config.scaleProfile=Ea(this.config.scaleProfile),this.config.coachCount=$t(Math.round(this.config.coachCount??3),1,4),this.config.targetSpeedKmh=$t(Number(this.config.targetSpeedKmh??15),2,35),(this.config.scaleProfile!==t||this.config.trackId!==n||this.config.coachCount!==a||this.config.steeringMode!==r)&&this.reset(this.config)}_recordEnvelopeSnapshot(){const e=this.trackData.samples,t=this.trackData.roadWidthM/2,n=this._dims(),a=this._phys(),r=(o,s,l)=>{for(let c=0;c<o.length;c++){const p=o[c],h=Ui(e,p.x,p.y,s,30),u=this.envelopeBuckets[h.idx],m=h.signedLateral;(u.minLat===null||m<u.minLat)&&(u.minLat=m),(u.maxLat===null||m>u.maxLat)&&(u.maxLat=m),Math.abs(m)>t&&(this.curbCollision=!0,u.curbStrike=!0,(this.curbStrikes.length===0||Math.abs(this.curbStrikes[this.curbStrikes.length-1].s-h.s)>a.strikeSpacingM)&&this.curbStrikes.length<120&&this.curbStrikes.push({x:p.x,y:p.y,s:h.s,vehicleIndex:l}))}};r(Va(this.tractor.x,this.tractor.y,this.tractor.heading,n.tractor),this.tractor.trackIdx,0);for(let o=0;o<this.coaches.length;o++){const s=this.coaches[o];r(Va(s.x,s.y,s.heading,n.coach),s.trackIdx,o+1)}}_subStep(e){const t=this.trackData.samples,n=this.trackData.totalLengthM,a=this._dims(),r=this._phys(),s=this.config.targetSpeedKmh/3.6-this.speedMs,l=$t(s*2.5,-1.8,1.4);this.speedMs=$t(this.speedMs+l*e,.2,11);const c=Ui(t,this.tractor.x,this.tractor.y,this.tractor.trackIdx,40);this.tractor.trackIdx=c.idx,this.tractorS=c.s;const p=Math.min(n,c.s+a.tractor.wheelbaseM*.52),h=Oo(t,p),u=Math.atan(a.tractor.wheelbaseM*h.curvature),m=Xn(c.heading-this.tractor.heading),v=-c.signedLateral,_=Math.atan2(r.stanleyGain*v,Math.max(r.minSpeedFloorMs,this.speedMs)),d=$t(u+1.15*m+_,-a.tractor.maxSteerRad,a.tractor.maxSteerRad),f=2.6,T=$t(d-this.tractor.frontSteerRad,-f*e,f*e);this.tractor.frontSteerRad+=T;const g=this.speedMs,S=a.tractor.wheelbaseM,O=this.tractor.heading,k=g/S*Math.tan(this.tractor.frontSteerRad);this.tractor.x+=g*Math.cos(O)*e,this.tractor.y+=g*Math.sin(O)*e,this.tractor.heading=Xn(O+k*e),this.tractor.offTrackM=c.absLateral;const P=a.tractor.hitchOverhangM,L=this.tractor.heading;let b=this.tractor.x-P*Math.cos(L),M=this.tractor.y-P*Math.sin(L),y=g*Math.cos(L)+P*k*Math.sin(L),U=g*Math.sin(L)-P*k*Math.cos(L),F=L;const A=a.coach.wheelbaseM,K=a.coach.drawbarLengthM,G=a.coach.hitchOverhangM,J=this.config.steeringMode==="4ws-sync",q=(A-G)*.5,pe=A-q,Q=pe/(pe+.5*K),se=q/pe;let oe=0,W=c.isSpeedBump;for(let N=0;N<this.coaches.length;N++){const Y=this.coaches[N],re=Y.drawbarAngleRad,ie=Y.heading,Ie=Math.cos(re),he=Math.sin(re),Me=-he,tt=Ie,fe=y*Ie+U*he,Ce=y*Me+U*tt;let Be=0,He=0,we=0,ne=0;if(J){const Lt=Xn(re-ie),wt=$t(Q*Lt,-a.coach.maxSteerRad,a.coach.maxSteerRad),Ft=$t(-se*wt,-a.coach.maxSteerRad,a.coach.maxSteerRad),cn=ie+wt,kt=Math.max(.25,Math.cos(re-cn)),Jt=fe/kt;we=Jt*Math.cos(cn),ne=Jt*Math.sin(cn);const Qt=we*Me+ne*tt;Be=(Ce-Qt)/K,He=Jt*Math.cos(wt)/A*(Math.tan(wt)-Math.tan(Ft)),Y.frontSteerRad=wt,Y.rearSteerRad=Ft}else{const Lt=Xn(re-ie),wt=fe;Be=Ce/K,He=wt/A*Math.sin(Lt),we=wt*Ie,ne=wt*he,Y.frontSteerRad=$t(Lt,-1.25,1.25),Y.rearSteerRad=0}const H=Xn(re+Be*e),R=Xn(ie+He*e),I=b-K*Math.cos(H),ce=M-K*Math.sin(H),X=I-A*Math.cos(R),ae=ce-A*Math.sin(R);Y.drawbarAngleRad=H,Y.heading=R,Y.x=X,Y.y=ae;const _e=Ad(Xn(H-F));Y.hitchAngleDeg=_e,Math.abs(_e)>this.maxHitchAngleDeg&&(this.maxHitchAngleDeg=Math.abs(_e));const ve=Ui(t,X,ae,Y.trackIdx,40),Xe=(X+I)*.5,ot=(ae+ce)*.5,ut=Ui(t,Xe,ot,ve.idx,20),et=Ui(t,I,ce,ve.idx,20);Y.trackIdx=ve.idx,Y.offTrackM=Math.max(ve.absLateral,ut.absLateral,et.absLateral),Y.offTrackM>oe&&(oe=Y.offTrackM),(ve.isSpeedBump||et.isSpeedBump)&&(W=!0);const Tt=-Math.sin(R),It=Math.cos(R);b=X-G*Math.cos(R),M=ae-G*Math.sin(R),y=we-(A+G)*He*Tt,U=ne-(A+G)*He*It,F=R}this.currentOffTrackM=oe,oe>this.maxOffTrackM&&(this.maxOffTrackM=oe);const V=this.config.surfaceOverride&&this.config.surfaceOverride!=="auto"?this.config.surfaceOverride:c.surface;this.activeSurface=V,this.gradePct=c.gradePct;const $=V==="laterite"?.035:.014,de=this.config.powertrain==="electric",te=(de?r.tractorMassElectricKg:r.tractorMassIceKg)+this.coaches.length*r.coachGrossMassKg,ye=Math.atan(this.gradePct/100),ke=te*No*$*Math.cos(ye),We=.5*r.airDensityKgM3*.72*r.frontalAreaM2*g*g,Ue=te*No*Math.sin(ye),Fe=te*l,C=ke+We+Ue+Fe,Te=C*g/1e3,me=de?.89:.82,xe=.65;let ue;Te>=0?ue=Te/me:ue=de?Te*xe:0;const qe=de?r.auxLoadElectricKw:r.auxLoadIceKw;if(this.powerKw=ue+qe,this.torqueNm=C*r.wheelRadiusM/(r.gearRatio*me),de){const N=this.powerKw*e/3600;this.batterySocPct=$t(this.batterySocPct-N/this.batteryCapacityKwh*100,0,100)}else{const N=this.config.powertrain==="gas",Y=N?.31:.225,re=N?.745:.835,he=Math.max(N?.55:1.8,Math.max(N?.8:2.5,this.powerKw)*Y/re),Me=Math.max(2,g*3.6);this.fuelLPer100Km=he/Me*100,this.fuelRemainingL=Math.max(0,this.fuelRemainingL-he*e/3600)}const Se=Math.abs(ue)*(1-me)+r.torqueLossCoeff*this.torqueNm*this.torqueNm,w=r.coolingBaseWPerK+r.coolingVelWPerK*g,x=(Se*1e3-w*(this.motorTempC-r.ambientTempC))/r.thermalCapJPerK*e;if(this.motorTempC=$t(this.motorTempC+x,r.ambientTempC,120),W){const N=this.config.scaleProfile==="us-mini"?2.8:4.2,Y=$t(g/N*(g/N)*.85,.2,1);this.speedBumpJolt=Math.max(this.speedBumpJolt,Y)}else this.speedBumpJolt=Math.max(0,this.speedBumpJolt-e*1.8);this.elapsedS+=e,this.distanceM+=g*e,this.tractorS>=n-r.finishMarginM&&(this.finished=!0)}step(e=.016){const t=$t(Number(e)||0,0,.25);if(t<=0)return;const a=Math.max(1,Math.ceil(t/.01)),r=t/a;for(let s=0;s<a;s++)this._subStep(r);const o=this._phys();if(this.distanceM-this._lastTrailDist>=o.trailStepM){this._lastTrailDist=this.distanceM,this.trails.tractor.push({x:this.tractor.x,y:this.tractor.y}),this.trails.tractor.length>600&&this.trails.tractor.shift();for(let s=0;s<this.coaches.length;s++)this.trails.coaches[s].push({x:this.coaches[s].x,y:this.coaches[s].y}),this.trails.coaches[s].length>600&&this.trails.coaches[s].shift();this._recordEnvelopeSnapshot()}}getState(){const e=this._dims(),t=e.tractor,n=e.coach,a=this.config.scaleProfile==="us-mini"?.12:.28,r={x:this.tractor.x,y:this.tractor.y,heading:this.tractor.heading,frontSteerRad:this.tractor.frontSteerRad,rearSteerRad:0,hitchAngleDeg:0,offTrackM:this.tractor.offTrackM,hitchPoint:{x:this.tractor.x-t.hitchOverhangM*Math.cos(this.tractor.heading),y:this.tractor.y-t.hitchOverhangM*Math.sin(this.tractor.heading)},wheels:Fo(this.tractor.x,this.tractor.y,this.tractor.heading,this.tractor.frontSteerRad,0,t,a),corners:Va(this.tractor.x,this.tractor.y,this.tractor.heading,t)};let o=r.hitchPoint;const s=this.coaches.map(h=>{const u={x:h.x+n.wheelbaseM*Math.cos(h.heading),y:h.y+n.wheelbaseM*Math.sin(h.heading)},m={x:h.x-n.hitchOverhangM*Math.cos(h.heading),y:h.y-n.hitchOverhangM*Math.sin(h.heading)},v={index:h.index,x:h.x,y:h.y,heading:h.heading,frontSteerRad:h.frontSteerRad,rearSteerRad:h.rearSteerRad,hitchAngleDeg:h.hitchAngleDeg,offTrackM:h.offTrackM,drawbarAngleRad:h.drawbarAngleRad,frontAxle:u,rearAxle:{x:h.x,y:h.y},drawbarStart:{x:o.x,y:o.y},drawbarEnd:u,hitchPoint:m,wheels:Fo(h.x,h.y,h.heading,h.frontSteerRad,h.rearSteerRad,n,a),corners:Va(h.x,h.y,h.heading,n)};return o=m,v}),l=[],c=[],p=[];for(let h=0;h<this.envelopeBuckets.length;h++){const u=this.envelopeBuckets[h];if(u.minLat===null||u.maxLat===null)continue;const m=-Math.sin(u.heading),v=Math.cos(u.heading);l.push({x:u.x+m*u.maxLat,y:u.y+v*u.maxLat,curbStrike:u.curbStrike}),c.push({x:u.x+m*u.minLat,y:u.y+v*u.minLat,curbStrike:u.curbStrike}),p.push({s:u.s,widthM:u.maxLat-u.minLat,curbStrike:u.curbStrike})}return{config:{...this.config},dims:e,trackData:this.trackData,finished:this.finished,tractor:r,coaches:s,trails:this.trails,sweptEnvelope:{left:l,right:c,samples:p},curbStrikes:this.curbStrikes}}getTelemetry(){const e=this._dims(),t=this._phys();let n=e.tractor.widthM;for(let m=0;m<this.envelopeBuckets.length;m++){const v=this.envelopeBuckets[m];if(v.minLat!==null&&v.maxLat!==null){const _=v.maxLat-v.minLat;_>n&&(n=_)}}const a=this.config.powertrain==="electric",r=this.speedMs*3.6,o=this.maxHitchAngleDeg>45?"HIGH":this.maxHitchAngleDeg>30?"MODERATE":"LOW",s=this.batterySocPct/100*this.batteryCapacityKwh,l=this.activeSurface==="laterite"?t.avgKwhPerKmLaterite:t.avgKwhPerKmAsphalt,c=this.config.scaleProfile==="us-mini"?2:8,p=a?s/l:this.fuelRemainingL/Math.max(c,this.fuelLPer100Km)*100,h=Math.max(1,this.trackData.totalLengthM-t.finishMarginM-this.startS),u=$t((this.tractorS-this.startS)/h*100,0,100);return{scaleProfile:this.config.scaleProfile,speedKmh:r,distanceM:this.distanceM,progressPct:u,maxOffTrackM:this.maxOffTrackM,currentOffTrackM:this.currentOffTrackM,sweptPathWidthM:n,roadWidthM:this.trackData.roadWidthM,curbCollision:this.curbCollision,maxHitchAngleDeg:this.maxHitchAngleDeg,jackknifeRisk:o,gradePct:this.gradePct,surface:this.activeSurface,powerKw:this.powerKw,torqueNm:this.torqueNm,batterySocPct:this.batterySocPct,fuelRemainingL:this.fuelRemainingL,fuelLPer100Km:this.fuelLPer100Km,rangeRemainingKm:p,motorTempC:this.motorTempC,ambientTempC:t.ambientTempC,speedBumpJolt:this.speedBumpJolt,coachOffTracksM:this.coaches.map(m=>m.offTrackM),finished:this.finished}}compareSteeringModes(e=this.config.trackId,t=this.config.coachCount,n=this.config.targetSpeedKmh,a=this.config.scaleProfile){return Mc(e,t,n,a)}}function Mc(i="s-curve",e=3,t=15,n="mali-full"){const a=n||(String(i).startsWith("us-")?"us-mini":"mali-full"),r=c=>{const p=new Sc({scaleProfile:a,trackId:i,steeringMode:c,coachCount:e,targetSpeedKmh:t}),h=.04,u=Math.ceil((p.trackData.totalLengthM/(t/3.6)+10)/h);for(let v=0;v<u&&!p.finished;v++)p.step(h);const m=p.getTelemetry();return{mode:c,maxOffTrackM:Number(m.maxOffTrackM.toFixed(3)),sweptPathWidthM:Number(m.sweptPathWidthM.toFixed(3)),roadWidthM:m.roadWidthM,curbCollision:m.curbCollision,clearanceMarginM:Number(((m.roadWidthM-m.sweptPathWidthM)/2).toFixed(3)),maxHitchAngleDeg:Number(m.maxHitchAngleDeg.toFixed(1)),coachOffTracksM:m.coachOffTracksM.map(v=>Number(v.toFixed(3)))}},o=r("4ws-sync"),s=r("2ws-standard"),l=s.maxOffTrackM>1e-6?Number(((1-o.maxOffTrackM/s.maxOffTrackM)*100).toFixed(1)):0;return{scaleProfile:Ea(a),trackId:i,coachCount:e,fourWs:o,twoWs:s,offTrackReductionPct:l}}function hn(i,e,t,n,a,r){const o=Math.min(r,n/2,a/2);i.beginPath(),i.moveTo(e+o,t),i.lineTo(e+n-o,t),i.quadraticCurveTo(e+n,t,e+n,t+o),i.lineTo(e+n,t+a-o),i.quadraticCurveTo(e+n,t+a,e+n-o,t+a),i.lineTo(e+o,t+a),i.quadraticCurveTo(e,t+a,e,t+a-o),i.lineTo(e,t+o),i.quadraticCurveTo(e,t,e+o,t),i.closePath()}function Cd(i){const e=Math.round(i*39.3701),t=Math.floor(e/12),n=e%12;return n>0?`${t} ft ${n} in`:`${t} ft`}function Rd(i,e={},t=null){if(!i)throw new Error("createTrackSimulatorView requires a valid container element.");const n={scaleProfile:"mali-full",trackId:e.scaleProfile==="us-mini"?"us-driveway-scurve":"s-curve",steeringMode:"4ws-sync",coachCount:e.scaleProfile==="us-mini"?2:3,targetSpeedKmh:e.scaleProfile==="us-mini"?10:15,powertrain:"electric",surfaceOverride:"auto",...e},a=new Sc(n);i.innerHTML="";const r=window.getComputedStyle(i).position;(r==="static"||!r)&&(i.style.position="relative");const o=document.createElement("canvas");o.style.width="100%",o.style.height="100%",o.style.display="block",o.style.borderRadius="inherit",i.appendChild(o);const s=o.getContext("2d");let l=e.autoPlay!==!1,c=e.cameraMode==="follow"?"follow":"fit",p=e.showEnvelope!==!1,h=Number(e.speedMultiplier)||1,u=800,m=500,v=Math.min(window.devicePixelRatio||1,2);const _={x:0,y:0,scale:10,initialized:!1};let d="",f=null,T=null,g=performance.now(),S=0,O=0;function k(){const Q=i.getBoundingClientRect();u=Math.max(320,Math.floor(Q.width||i.clientWidth||800)),m=Math.max(260,Math.floor(Q.height||i.clientHeight||500)),v=Math.min(window.devicePixelRatio||1,2),o.width=Math.floor(u*v),o.height=Math.floor(m*v)}const P=typeof ResizeObserver<"u"?new ResizeObserver(()=>{k(),J()}):null;P&&P.observe(i),k();function L(){const Q=`${a.config.scaleProfile}|${a.config.trackId}|${a.config.coachCount}|${Math.round(a.config.targetSpeedKmh)}`;return(Q!==d||!f)&&(d=Q,f=Mc(a.config.trackId,a.config.coachCount,a.config.targetSpeedKmh,a.config.scaleProfile)),f}function b(Q,se){const oe=se.config.scaleProfile==="us-mini",{bounds:W}=se.trackData,V=oe?8:20,$=Math.max(V,W.maxX-W.minX),de=Math.max(V,W.maxY-W.minY);let ee,te,ye;if(c==="follow"){const ke=se.coaches.length>0?se.coaches[0]:se.tractor;ee=(se.tractor.x+ke.x)*.5,te=(se.tractor.y+ke.y)*.5,oe?(ye=Math.min(u,m)/11,ye=Math.max(24,Math.min(62,ye))):(ye=Math.min(u,m)/26,ye=Math.max(11,Math.min(26,ye)))}else{const Ue=Math.max(120,u-152),Fe=Math.max(120,m-168);ye=Math.min(Ue/$,Fe/de),ee=(W.minX+W.maxX)*.5,te=(W.minY+W.maxY)*.5}if(!_.initialized)_.x=ee,_.y=te,_.scale=ye,_.initialized=!0;else{const ke=Math.min(1,Q*6.5);_.x+=(ee-_.x)*ke,_.y+=(te-_.y)*ke,_.scale+=(ye-_.scale)*ke}}function M(Q){s.save(),s.fillStyle="#0c1322",s.fillRect(0,0,u,m);const se=Q?_.scale>34?1:2:_.scale>12?5:10,oe=u/(2*_.scale),W=m/(2*_.scale),V=Math.floor((_.x-oe)/se)*se,$=Math.ceil((_.x+oe)/se)*se,de=Math.floor((_.y-W)/se)*se,ee=Math.ceil((_.y+W)/se)*se;s.strokeStyle="rgba(148, 163, 184, 0.08)",s.lineWidth=1,s.beginPath();for(let te=V;te<=$;te+=se){const ye=u*.5+(te-_.x)*_.scale;s.moveTo(ye,0),s.lineTo(ye,m)}for(let te=de;te<=ee;te+=se){const ye=m*.5-(te-_.y)*_.scale;s.moveTo(0,ye),s.lineTo(u,ye)}s.stroke(),s.restore()}function y(Q){const se=Q.config.scaleProfile==="us-mini",oe=se?.45:1,{samples:W,roadWidthM:V,track:$,obstacles:de}=Q.trackData,ee=V/2,te=Q.config.surfaceOverride,ye=[],ke=[];for(let C=0;C<W.length;C++){const Te=W[C],me=-Math.sin(Te.heading),xe=Math.cos(Te.heading);ye.push({x:Te.x+me*ee,y:Te.y+xe*ee,sp:Te}),ke.push({x:Te.x-me*ee,y:Te.y-xe*ee,sp:Te})}s.save(),s.beginPath(),s.moveTo(W[0].x,W[0].y);for(let C=1;C<W.length;C++)s.lineTo(W[C].x,W[C].y);s.lineCap="round",s.lineJoin="round",s.lineWidth=V+1.1*oe,s.strokeStyle="rgba(2, 6, 23, 0.65)",s.stroke();let We=0;const Ue=C=>te&&te!=="auto"?te:C.surface;for(;We<W.length-1;){const C=Ue(W[We]);let Te=We+1;for(;Te<W.length-1&&Ue(W[Te])===C;)Te++;s.beginPath(),s.moveTo(W[We].x,W[We].y);for(let me=We+1;me<=Te;me++)s.lineTo(W[me].x,W[me].y);s.lineCap="butt",s.lineJoin="round",s.lineWidth=V,s.strokeStyle=C==="laterite"?"#8c4a2b":"#2a3342",s.stroke(),C==="laterite"&&(s.lineWidth=V*.85,s.strokeStyle="rgba(217, 119, 6, 0.14)",s.setLineDash([.7*oe,1.1*oe]),s.stroke(),s.setLineDash([])),We=Te}if($.id==="roundabout"){let C=0,Te=0,me=0;for(let xe=0;xe<W.length;xe++)W[xe].s>50&&W[xe].s<85&&(C+=W[xe].x,Te+=W[xe].y,me++);if(me>0){const xe=C/me,ue=Te/me;s.beginPath(),s.arc(xe,ue,4.9,0,Math.PI*2),s.fillStyle="#1e293b",s.fill(),s.lineWidth=.35,s.strokeStyle="#ef4444",s.stroke(),s.beginPath(),s.arc(xe,ue,3.6,0,Math.PI*2),s.fillStyle="#14532d",s.fill()}}const Fe=C=>{const Te=se?.14:.28,me=se?.7:1.6;for(let xe=0;xe<C.length-1;xe+=2){const ue=C[xe],qe=C[Math.min(C.length-1,xe+2)],Se=Math.floor(ue.sp.s/me)%2===0;s.beginPath(),s.moveTo(ue.x,ue.y),s.lineTo(qe.x,qe.y),s.lineWidth=Te,s.lineCap="butt",s.strokeStyle=Se?"#dc2626":"#f1f5f9",s.stroke()}};if(Fe(ye),Fe(ke),$.speedBumps&&$.speedBumps.length>0)for(const C of $.speedBumps){const Te=W.findIndex(me=>me.s>=C.s);if(Te>=0){const me=W[Te];s.save(),s.translate(me.x,me.y),s.rotate(me.heading),s.fillStyle="#facc15",s.fillRect(-.55*oe,-ee+.25*oe,1.1*oe,V-.5*oe),s.fillStyle="#111827";const xe=.7*oe;for(let ue=-ee+.35*oe;ue<ee-.5*oe;ue+=xe)s.fillRect(-.45*oe,ue,.9*oe,.28*oe);s.restore()}}for(let C=10;C<W.length-10;C+=22){const Te=W[C];Math.abs(Te.gradePct)>=3&&(s.save(),s.translate(Te.x,Te.y),s.rotate(Te.heading),s.strokeStyle=Te.gradePct>0?"rgba(251, 191, 36, 0.55)":"rgba(52, 211, 153, 0.55)",s.lineWidth=.16*oe,s.beginPath(),s.moveTo(-.45*oe,-.45*oe),s.lineTo(.45*oe,0),s.lineTo(-.45*oe,.45*oe),s.stroke(),s.restore())}s.beginPath(),s.moveTo(W[0].x,W[0].y);for(let C=1;C<W.length;C++)s.lineTo(W[C].x,W[C].y);if(s.lineWidth=.12*oe,s.strokeStyle="rgba(56, 189, 248, 0.72)",s.setLineDash([.9*oe,.7*oe]),s.stroke(),s.setLineDash([]),de&&de.length>0)for(const C of de)s.beginPath(),s.arc(C.x,C.y,se?.22:.42,0,Math.PI*2),s.fillStyle="#f97316",s.fill(),s.lineWidth=se?.07:.14,s.strokeStyle="#ffffff",s.stroke();if($.landmarks){s.save();const C=11/_.scale;s.font=`600 ${C}px ui-sans-serif, system-ui, sans-serif`,s.textAlign="center",s.textBaseline="middle";for(const Te of $.landmarks){const me=W.find(x=>x.s>=Te.s);if(!me)continue;const xe=-Math.sin(me.heading),ue=Math.cos(me.heading),qe=me.x+xe*(ee+(se?1.1:2.2)),Se=me.y+ue*(ee+(se?1.1:2.2));s.save(),s.translate(qe,Se),s.scale(1,-1),s.fillStyle="rgba(15, 23, 42, 0.85)";const w=s.measureText(Te.label).width+C*.9;hn(s,-w/2,-C*.85,w,C*1.7,C*.4),s.fill(),s.fillStyle="#cbd5e1",s.fillText(Te.label,0,0),s.restore()}s.restore()}s.restore()}function U(Q){if(!p)return;const oe=Q.config.scaleProfile==="us-mini"?.48:1,{left:W,right:V}=Q.sweptEnvelope;if(!(W.length<2||V.length<2)){s.save();for(let $=0;$<W.length-1;$++){const de=W[$].curbStrike||W[$+1].curbStrike;s.beginPath(),s.moveTo(W[$].x,W[$].y),s.lineTo(W[$+1].x,W[$+1].y),s.lineTo(V[$+1].x,V[$+1].y),s.lineTo(V[$].x,V[$].y),s.closePath(),s.fillStyle=de?"rgba(239, 68, 68, 0.36)":"rgba(56, 189, 248, 0.22)",s.fill()}s.lineWidth=.12*oe,s.strokeStyle="rgba(125, 211, 252, 0.65)",s.beginPath(),s.moveTo(W[0].x,W[0].y);for(let $=1;$<W.length;$++)s.lineTo(W[$].x,W[$].y);s.stroke(),s.beginPath(),s.moveTo(V[0].x,V[0].y);for(let $=1;$<V.length;$++)s.lineTo(V[$].x,V[$].y);if(s.stroke(),Q.curbStrikes&&Q.curbStrikes.length>0){const $=.55+.45*Math.sin(performance.now()*.008);for(const de of Q.curbStrikes)s.beginPath(),s.arc(de.x,de.y,(.35+.12*$)*oe,0,Math.PI*2),s.fillStyle=`rgba(239, 68, 68, ${.45+.35*$})`,s.fill(),s.lineWidth=.1*oe,s.strokeStyle="#fecaca",s.stroke()}s.restore()}}function F(Q){const oe=Q.config.scaleProfile==="us-mini"?.5:1,{trails:W}=Q;if(s.save(),W.tractor.length>1){s.beginPath(),s.moveTo(W.tractor[0].x,W.tractor[0].y);for(let $=1;$<W.tractor.length;$++)s.lineTo(W.tractor[$].x,W.tractor[$].y);s.lineWidth=.1*oe,s.strokeStyle="rgba(250, 204, 21, 0.65)",s.stroke()}const V=W.coaches[W.coaches.length-1];if(V&&V.length>1){s.beginPath(),s.moveTo(V[0].x,V[0].y);for(let $=1;$<V.length;$++)s.lineTo(V[$].x,V[$].y);s.lineWidth=.11*oe,s.strokeStyle=Q.config.steeringMode==="4ws-sync"?"rgba(52, 211, 153, 0.85)":"rgba(248, 113, 113, 0.85)",s.stroke()}s.restore()}function A(Q,se,oe){const W=oe?.4:.72,V=oe?.16:.25;for(const $ of Q)s.save(),s.translate($.x,$.y),s.rotate($.heading),s.fillStyle="#0f172a",hn(s,-W/2,-V/2,W,V,V*.25),s.fill(),s.lineWidth=oe?.035:.06,s.strokeStyle=!$.isFront&&se&&Math.abs($.steerRad)>.02?"#22d3ee":"#94a3b8",s.stroke(),s.restore()}function K(Q,se){const oe=Q.config.scaleProfile==="us-mini",W=oe?.42:1,V=Q.config.steeringMode==="4ws-sync",$=Q.config.powertrain==="electric",de=Q.dims||xc[oe?"us-mini":"mali-full"],ee=de.tractor,te=de.coach;s.save();for(const Fe of Q.coaches)if(s.beginPath(),s.moveTo(Fe.drawbarStart.x,Fe.drawbarStart.y),s.lineTo(Fe.drawbarEnd.x,Fe.drawbarEnd.y),s.lineWidth=.16*W,s.strokeStyle="#cbd5e1",s.stroke(),s.beginPath(),s.arc(Fe.drawbarStart.x,Fe.drawbarStart.y,.16*W,0,Math.PI*2),s.fillStyle="#facc15",s.fill(),V){const C=Fe.rearAxle,Te=Fe.frontAxle,me=Math.cos(Fe.heading),xe=Math.sin(Fe.heading),ue=oe?.21:.42,qe={x:Te.x-xe*ue,y:Te.y+me*ue},Se={x:Te.x+xe*ue,y:Te.y-me*ue},w={x:C.x-xe*ue,y:C.y+me*ue},x={x:C.x+xe*ue,y:C.y-me*ue};s.lineWidth=.065*W,s.strokeStyle="rgba(34, 211, 238, 0.78)",s.beginPath(),s.moveTo(qe.x,qe.y),s.lineTo(x.x,x.y),s.moveTo(Se.x,Se.y),s.lineTo(w.x,w.y),s.stroke()}s.restore();for(let Fe=Q.coaches.length-1;Fe>=0;Fe--){const C=Q.coaches[Fe];A(C.wheels,V,oe),s.save(),s.translate(C.x,C.y),s.rotate(C.heading);const Te=-te.rearOverhangM,me=te.lengthM,xe=te.widthM;se.speedBumpJolt>.15&&(s.fillStyle=`rgba(250, 204, 21, ${se.speedBumpJolt*.35})`,hn(s,Te-.15*W,-xe/2-.15*W,me+.3*W,xe+.3*W,.38*W),s.fill()),s.fillStyle=oe?"#0369a1":"#0f766e",hn(s,Te,-xe/2,me,xe,.3*W),s.fill(),s.lineWidth=.09*W;const ue=oe?.35:.85;if(s.strokeStyle=C.offTrackM>ue?"#f87171":oe?"#7dd3fc":"#5eead4",s.stroke(),$){s.fillStyle="#1e3a8a",hn(s,Te+.45*W,-xe/2+.22*W,me-.9*W,xe-.44*W,.12*W),s.fill(),s.strokeStyle="rgba(147, 197, 253, 0.45)",s.lineWidth=.04*W;const qe=.85*W;for(let Se=Te+1.1*W;Se<Te+me-.7*W;Se+=qe)s.beginPath(),s.moveTo(Se,-xe/2+.22*W),s.lineTo(Se,xe/2-.22*W),s.stroke()}else s.fillStyle=oe?"#075985":"#115e59",hn(s,Te+.45*W,-xe/2+.25*W,me-.9*W,xe-.5*W,.15*W),s.fill();s.save(),s.translate(te.wheelbaseM*.5,0),s.scale(1,-1),s.fillStyle="#f8fafc",s.font=`bold ${(.75*W).toFixed(3)}px ui-sans-serif, system-ui, sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(`C${Fe+1}`,0,0),s.restore(),s.restore()}const ye=Q.tractor;A(ye.wheels,!1,oe),s.save(),s.translate(ye.x,ye.y),s.rotate(ye.heading);const ke=-ee.rearOverhangM,We=ee.lengthM,Ue=ee.widthM;s.fillStyle=$?oe?"#0284c7":"#0d9488":"#b45309",hn(s,ke,-Ue/2,We,Ue,.42*W),s.fill(),s.lineWidth=.1*W,s.strokeStyle=oe?"#f8fafc":"#fde047",s.stroke(),s.fillStyle="#0f172a",hn(s,ke+We-1.45*W,-Ue/2+.22*W,.9*W,Ue-.44*W,.18*W),s.fill(),s.fillStyle=oe?"#38bdf8":"#eab308",s.fillRect(ke+.35*W,-.14*W,We-2.1*W,.28*W),s.fillStyle="#fef08a",s.fillRect(ke+We-.12*W,-Ue/2+.28*W,.14*W,.3*W),s.fillRect(ke+We-.12*W,Ue/2-.58*W,.14*W,.3*W),s.restore()}function G(Q,se){const oe=Q.config.scaleProfile==="us-mini";s.save();const W=Q.config.steeringMode==="4ws-sync",V=oe?"1:2.5 US MINI":"1:1 MALI",$=W?"4WS FOLLOW-THE-LEADER":"2WS FIXED-REAR TRAILER",de=se.curbCollision?"CURB STRIKE!":"CURBS CLEAR";s.font="700 11px ui-sans-serif, system-ui, sans-serif";const ee=s.measureText(V).width+18,te=s.measureText($).width+20,ye=s.measureText(de).width+20;hn(s,12,12,ee,26,6),s.fillStyle=oe?"rgba(30, 64, 175, 0.92)":"rgba(51, 65, 85, 0.92)",s.fill(),s.fillStyle="#f8fafc",s.textBaseline="middle",s.fillText(V,21,25),hn(s,12+ee+6,12,te,26,6),s.fillStyle=W?"rgba(13, 148, 136, 0.9)":"rgba(217, 119, 6, 0.9)",s.fill(),s.fillStyle="#ffffff",s.fillText($,22+ee+6,25),hn(s,12+ee+te+12,12,ye,26,6),s.fillStyle=se.curbCollision?"rgba(220, 38, 38, 0.94)":"rgba(21, 128, 61, 0.9)",s.fill(),s.fillStyle="#ffffff",s.fillText(de,22+ee+te+12,25);const ke=[{color:"#38bdf8",label:"Ideal Centerline"},{color:"rgba(56, 189, 248, 0.55)",label:"Swept Envelope"},{color:"#ef4444",label:"Curb Strike"},{color:"#22d3ee",label:"4WS Linkage"}],We=26,Ue=m-We-12;hn(s,12,Ue,392,We,6),s.fillStyle="rgba(15, 23, 42, 0.85)",s.fill(),s.strokeStyle="rgba(148, 163, 184, 0.24)",s.lineWidth=1,s.stroke(),s.font="500 10.5px ui-sans-serif, system-ui, sans-serif";let Fe=22;for(const w of ke)s.fillStyle=w.color,s.fillRect(Fe,Ue+9,10,8),s.fillStyle="#e2e8f0",s.fillText(w.label,Fe+14,Ue+13.5),Fe+=s.measureText(w.label).width+28;const C=oe?_.scale>30?2:5:_.scale>12?5:10,Te=C*_.scale,me=oe?`${C} m (${Cd(C)})`:`${C} m`;s.font="600 10px ui-monospace, monospace";const xe=s.measureText(me).width,ue=Math.max(Te,xe)+20,qe=u-ue/2-12-Te/2,Se=m-22;hn(s,u-ue-12,Se-18,ue,28,6),s.fillStyle="rgba(15, 23, 42, 0.85)",s.fill(),s.strokeStyle="#f8fafc",s.lineWidth=2,s.beginPath(),s.moveTo(qe,Se),s.lineTo(qe+Te,Se),s.moveTo(qe,Se-4),s.lineTo(qe,Se+2),s.moveTo(qe+Te,Se-4),s.lineTo(qe+Te,Se+2),s.stroke(),s.fillStyle="#e2e8f0",s.textAlign="center",s.fillText(me,u-ue/2-12,Se-9),s.restore()}function J(){const Q=a.getState(),se=a.getTelemetry(),oe=Q.config.scaleProfile==="us-mini";s.save(),s.setTransform(v,0,0,v,0,0),M(oe),s.save(),s.translate(u*.5,m*.5),s.scale(_.scale,-_.scale),s.translate(-_.x,-_.y),y(Q),U(Q),F(Q),K(Q,se),s.restore(),G(Q,se),s.restore()}function q(){typeof t=="function"&&t(a.getTelemetry(),a.getState())}function pe(Q){const se=Math.min(.05,Math.max(.001,(Q-g)/1e3));g=Q,l&&(a.finished?(S+=se,S>=1.4&&(S=0,a.reset())):a.step(se*h));const oe=a.getState();b(se,oe),J(),O+=se,O>=.08&&(O=0,q()),T=requestAnimationFrame(pe)}return b(1,a.getState()),J(),q(),T=requestAnimationFrame(pe),{setConfig(Q={}){const se={...Q};Q.surface!==void 0&&Q.surfaceOverride===void 0&&(se.surfaceOverride=Q.surface),a.updateConfig(se),S=0,_.initialized=!1,b(1,a.getState()),J(),q()},play(){l=!0,g=performance.now()},pause(){l=!1},reset(){S=0,a.reset(),_.initialized=!1,b(1,a.getState()),J(),q()},setCameraMode(Q){c=Q==="follow"?"follow":"fit",_.initialized=!1,b(1,a.getState()),J()},setShowEnvelope(Q){p=!!Q,J()},setSpeedMultiplier(Q){h=Math.max(.25,Math.min(5,Number(Q)||1))},getComparisonSummary(){return L()},destroy(){T!==null&&(cancelAnimationFrame(T),T=null),P&&P.disconnect(),o.parentNode===i&&i.removeChild(o)}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const vo="170",ta={ROTATE:0,DOLLY:1,PAN:2},Ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Pd=0,Bo=1,Ld=2,bc=1,Ec=2,qn=3,ui=0,on=1,An=2,di=0,na=1,zo=2,Ho=3,Go=4,Dd=5,Mi=100,Id=101,kd=102,Ud=103,Nd=104,Fd=200,Od=201,Bd=202,zd=203,ws=204,As=205,Hd=206,Gd=207,Vd=208,Wd=209,qd=210,Xd=211,$d=212,Kd=213,Yd=214,Cs=0,Rs=1,Ps=2,ra=3,Ls=4,Ds=5,Is=6,ks=7,Tc=0,jd=1,Zd=2,hi=0,Jd=1,Qd=2,eh=3,wc=4,th=5,nh=6,ih=7,Ac=300,sa=301,oa=302,Us=303,Ns=304,Pr=306,Fs=1e3,Ti=1001,Os=1002,Pn=1003,ah=1004,Wa=1005,In=1006,Or=1007,wi=1008,jn=1009,Cc=1010,Rc=1011,Na=1012,yo=1013,Ai=1014,$n=1015,Oa=1016,_o=1017,xo=1018,la=1020,Pc=35902,Lc=1021,Dc=1022,Rn=1023,Ic=1024,kc=1025,ia=1026,ca=1027,Uc=1028,So=1029,Nc=1030,Mo=1031,bo=1033,gr=33776,vr=33777,yr=33778,_r=33779,Bs=35840,zs=35841,Hs=35842,Gs=35843,Vs=36196,Ws=37492,qs=37496,Xs=37808,$s=37809,Ks=37810,Ys=37811,js=37812,Zs=37813,Js=37814,Qs=37815,eo=37816,to=37817,no=37818,io=37819,ao=37820,ro=37821,xr=36492,so=36494,oo=36495,Fc=36283,lo=36284,co=36285,ho=36286,rh=3200,sh=3201,Oc=0,oh=1,ci="",xn="srgb",ha="srgb-linear",Lr="linear",yt="srgb",Ni=7680,Vo=519,lh=512,ch=513,dh=514,Bc=515,hh=516,uh=517,fh=518,ph=519,Wo=35044,qo="300 es",Kn=2e3,Er=2001;class Pi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const r=a.indexOf(t);r!==-1&&a.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const a=n.slice(0);for(let r=0,o=a.length;r<o;r++)a[r].call(this,e);e.target=null}}}const Kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xo=1234567;const Pa=Math.PI/180,Fa=180/Math.PI;function ua(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Kt[i&255]+Kt[i>>8&255]+Kt[i>>16&255]+Kt[i>>24&255]+"-"+Kt[e&255]+Kt[e>>8&255]+"-"+Kt[e>>16&15|64]+Kt[e>>24&255]+"-"+Kt[t&63|128]+Kt[t>>8&255]+"-"+Kt[t>>16&255]+Kt[t>>24&255]+Kt[n&255]+Kt[n>>8&255]+Kt[n>>16&255]+Kt[n>>24&255]).toLowerCase()}function zt(i,e,t){return Math.max(e,Math.min(t,i))}function Eo(i,e){return(i%e+e)%e}function mh(i,e,t,n,a){return n+(i-e)*(a-n)/(t-e)}function gh(i,e,t){return i!==e?(t-i)/(e-i):0}function La(i,e,t){return(1-t)*i+t*e}function vh(i,e,t,n){return La(i,e,1-Math.exp(-t*n))}function yh(i,e=1){return e-Math.abs(Eo(i,e*2)-e)}function _h(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function xh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Sh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Mh(i,e){return i+Math.random()*(e-i)}function bh(i){return i*(.5-Math.random())}function Eh(i){i!==void 0&&(Xo=i);let e=Xo+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Th(i){return i*Pa}function wh(i){return i*Fa}function Ah(i){return(i&i-1)===0&&i!==0}function Ch(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Rh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ph(i,e,t,n,a){const r=Math.cos,o=Math.sin,s=r(t/2),l=o(t/2),c=r((e+n)/2),p=o((e+n)/2),h=r((e-n)/2),u=o((e-n)/2),m=r((n-e)/2),v=o((n-e)/2);switch(a){case"XYX":i.set(s*p,l*h,l*u,s*c);break;case"YZY":i.set(l*u,s*p,l*h,s*c);break;case"ZXZ":i.set(l*h,l*u,s*p,s*c);break;case"XZX":i.set(s*p,l*v,l*m,s*c);break;case"YXY":i.set(l*m,s*p,l*v,s*c);break;case"ZYZ":i.set(l*v,l*m,s*p,s*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function Zi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function nn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const zc={DEG2RAD:Pa,RAD2DEG:Fa,generateUUID:ua,clamp:zt,euclideanModulo:Eo,mapLinear:mh,inverseLerp:gh,lerp:La,damp:vh,pingpong:yh,smoothstep:_h,smootherstep:xh,randInt:Sh,randFloat:Mh,randFloatSpread:bh,seededRandom:Eh,degToRad:Th,radToDeg:wh,isPowerOfTwo:Ah,ceilPowerOfTwo:Ch,floorPowerOfTwo:Rh,setQuaternionFromProperEuler:Ph,normalize:nn,denormalize:Zi};class Ve{constructor(e=0,t=0){Ve.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6],this.y=a[1]*t+a[4]*n+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),a=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*a+e.x,this.y=r*a+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class at{constructor(e,t,n,a,r,o,s,l,c){at.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,o,s,l,c)}set(e,t,n,a,r,o,s,l,c){const p=this.elements;return p[0]=e,p[1]=a,p[2]=s,p[3]=t,p[4]=r,p[5]=l,p[6]=n,p[7]=o,p[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,r=this.elements,o=n[0],s=n[3],l=n[6],c=n[1],p=n[4],h=n[7],u=n[2],m=n[5],v=n[8],_=a[0],d=a[3],f=a[6],T=a[1],g=a[4],S=a[7],O=a[2],k=a[5],P=a[8];return r[0]=o*_+s*T+l*O,r[3]=o*d+s*g+l*k,r[6]=o*f+s*S+l*P,r[1]=c*_+p*T+h*O,r[4]=c*d+p*g+h*k,r[7]=c*f+p*S+h*P,r[2]=u*_+m*T+v*O,r[5]=u*d+m*g+v*k,r[8]=u*f+m*S+v*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],p=e[8];return t*o*p-t*s*c-n*r*p+n*s*l+a*r*c-a*o*l}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],p=e[8],h=p*o-s*c,u=s*l-p*r,m=c*r-o*l,v=t*h+n*u+a*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return e[0]=h*_,e[1]=(a*c-p*n)*_,e[2]=(s*n-a*o)*_,e[3]=u*_,e[4]=(p*t-a*l)*_,e[5]=(a*r-s*t)*_,e[6]=m*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,a,r,o,s){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*s)+o+e,-a*c,a*l,-a*(-c*o+l*s)+s+t,0,0,1),this}scale(e,t){return this.premultiply(Br.makeScale(e,t)),this}rotate(e){return this.premultiply(Br.makeRotation(-e)),this}translate(e,t){return this.premultiply(Br.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<9;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Br=new at;function Hc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lh(){const i=Tr("canvas");return i.style.display="block",i}const $o={};function Ta(i){i in $o||($o[i]=!0,console.warn(i))}function Dh(i,e,t){return new Promise(function(n,a){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ih(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function kh(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const pt={enabled:!0,workingColorSpace:ha,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===yt&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===yt&&(i.r=aa(i.r),i.g=aa(i.g),i.b=aa(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ci?Lr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function aa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Ko=[.64,.33,.3,.6,.15,.06],Yo=[.2126,.7152,.0722],jo=[.3127,.329],Zo=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jo=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);pt.define({[ha]:{primaries:Ko,whitePoint:jo,transfer:Lr,toXYZ:Zo,fromXYZ:Jo,luminanceCoefficients:Yo,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:Ko,whitePoint:jo,transfer:yt,toXYZ:Zo,fromXYZ:Jo,luminanceCoefficients:Yo,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}});let Fi;class Uh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Fi===void 0&&(Fi=Tr("canvas")),Fi.width=e.width,Fi.height=e.height;const n=Fi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Fi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Tr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const a=n.getImageData(0,0,e.width,e.height),r=a.data;for(let o=0;o<r.length;o++)r[o]=Yn(r[o]/255)*255;return n.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Yn(t[n]/255)*255):t[n]=Yn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Nh=0;class Gc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=ua(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},a=this.data;if(a!==null){let r;if(Array.isArray(a)){r=[];for(let o=0,s=a.length;o<s;o++)a[o].isDataTexture?r.push(zr(a[o].image)):r.push(zr(a[o]))}else r=zr(a);n.url=r}return t||(e.images[this.uuid]=n),n}}function zr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Uh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fh=0;class ln extends Pi{constructor(e=ln.DEFAULT_IMAGE,t=ln.DEFAULT_MAPPING,n=Ti,a=Ti,r=In,o=wi,s=Rn,l=jn,c=ln.DEFAULT_ANISOTROPY,p=ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=ua(),this.name="",this.source=new Gc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=a,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=s,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ac)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fs:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case Os:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fs:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case Os:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Ac;ln.DEFAULT_ANISOTROPY=1;class Pt{constructor(e=0,t=0,n=0,a=1){Pt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,a){return this.x=e,this.y=t,this.z=n,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*a+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*a+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*a+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*a+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,a,r;const l=e.elements,c=l[0],p=l[4],h=l[8],u=l[1],m=l[5],v=l[9],_=l[2],d=l[6],f=l[10];if(Math.abs(p-u)<.01&&Math.abs(h-_)<.01&&Math.abs(v-d)<.01){if(Math.abs(p+u)<.1&&Math.abs(h+_)<.1&&Math.abs(v+d)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(c+1)/2,S=(m+1)/2,O=(f+1)/2,k=(p+u)/4,P=(h+_)/4,L=(v+d)/4;return g>S&&g>O?g<.01?(n=0,a=.707106781,r=.707106781):(n=Math.sqrt(g),a=k/n,r=P/n):S>O?S<.01?(n=.707106781,a=0,r=.707106781):(a=Math.sqrt(S),n=k/a,r=L/a):O<.01?(n=.707106781,a=.707106781,r=0):(r=Math.sqrt(O),n=P/r,a=L/r),this.set(n,a,r,t),this}let T=Math.sqrt((d-v)*(d-v)+(h-_)*(h-_)+(u-p)*(u-p));return Math.abs(T)<.001&&(T=1),this.x=(d-v)/T,this.y=(h-_)/T,this.z=(u-p)/T,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Oh extends Pi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Pt(0,0,e,t),this.scissorTest=!1,this.viewport=new Pt(0,0,e,t);const a={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new ln(a,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let s=0;s<o;s++)this.textures[s]=r.clone(),this.textures[s].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,a=e.textures.length;n<a;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Gc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends Oh{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Vc extends ln{constructor(e=null,t=1,n=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bh extends ln{constructor(e=null,t=1,n=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:a},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ri{constructor(e=0,t=0,n=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=a}static slerpFlat(e,t,n,a,r,o,s){let l=n[a+0],c=n[a+1],p=n[a+2],h=n[a+3];const u=r[o+0],m=r[o+1],v=r[o+2],_=r[o+3];if(s===0){e[t+0]=l,e[t+1]=c,e[t+2]=p,e[t+3]=h;return}if(s===1){e[t+0]=u,e[t+1]=m,e[t+2]=v,e[t+3]=_;return}if(h!==_||l!==u||c!==m||p!==v){let d=1-s;const f=l*u+c*m+p*v+h*_,T=f>=0?1:-1,g=1-f*f;if(g>Number.EPSILON){const O=Math.sqrt(g),k=Math.atan2(O,f*T);d=Math.sin(d*k)/O,s=Math.sin(s*k)/O}const S=s*T;if(l=l*d+u*S,c=c*d+m*S,p=p*d+v*S,h=h*d+_*S,d===1-s){const O=1/Math.sqrt(l*l+c*c+p*p+h*h);l*=O,c*=O,p*=O,h*=O}}e[t]=l,e[t+1]=c,e[t+2]=p,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,a,r,o){const s=n[a],l=n[a+1],c=n[a+2],p=n[a+3],h=r[o],u=r[o+1],m=r[o+2],v=r[o+3];return e[t]=s*v+p*h+l*m-c*u,e[t+1]=l*v+p*u+c*h-s*m,e[t+2]=c*v+p*m+s*u-l*h,e[t+3]=p*v-s*h-l*u-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,a){return this._x=e,this._y=t,this._z=n,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,a=e._y,r=e._z,o=e._order,s=Math.cos,l=Math.sin,c=s(n/2),p=s(a/2),h=s(r/2),u=l(n/2),m=l(a/2),v=l(r/2);switch(o){case"XYZ":this._x=u*p*h+c*m*v,this._y=c*m*h-u*p*v,this._z=c*p*v+u*m*h,this._w=c*p*h-u*m*v;break;case"YXZ":this._x=u*p*h+c*m*v,this._y=c*m*h-u*p*v,this._z=c*p*v-u*m*h,this._w=c*p*h+u*m*v;break;case"ZXY":this._x=u*p*h-c*m*v,this._y=c*m*h+u*p*v,this._z=c*p*v+u*m*h,this._w=c*p*h-u*m*v;break;case"ZYX":this._x=u*p*h-c*m*v,this._y=c*m*h+u*p*v,this._z=c*p*v-u*m*h,this._w=c*p*h+u*m*v;break;case"YZX":this._x=u*p*h+c*m*v,this._y=c*m*h+u*p*v,this._z=c*p*v-u*m*h,this._w=c*p*h-u*m*v;break;case"XZY":this._x=u*p*h-c*m*v,this._y=c*m*h-u*p*v,this._z=c*p*v+u*m*h,this._w=c*p*h+u*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,a=Math.sin(n);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],a=t[4],r=t[8],o=t[1],s=t[5],l=t[9],c=t[2],p=t[6],h=t[10],u=n+s+h;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(p-l)*m,this._y=(r-c)*m,this._z=(o-a)*m}else if(n>s&&n>h){const m=2*Math.sqrt(1+n-s-h);this._w=(p-l)/m,this._x=.25*m,this._y=(a+o)/m,this._z=(r+c)/m}else if(s>h){const m=2*Math.sqrt(1+s-n-h);this._w=(r-c)/m,this._x=(a+o)/m,this._y=.25*m,this._z=(l+p)/m}else{const m=2*Math.sqrt(1+h-n-s);this._w=(o-a)/m,this._x=(r+c)/m,this._y=(l+p)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const a=Math.min(1,t/n);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,a=e._y,r=e._z,o=e._w,s=t._x,l=t._y,c=t._z,p=t._w;return this._x=n*p+o*s+a*c-r*l,this._y=a*p+o*l+r*s-n*c,this._z=r*p+o*c+n*l-a*s,this._w=o*p-n*s-a*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,a=this._y,r=this._z,o=this._w;let s=o*e._w+n*e._x+a*e._y+r*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=o,this._x=n,this._y=a,this._z=r,this;const l=1-s*s;if(l<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*a+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),p=Math.atan2(c,s),h=Math.sin((1-t)*p)/c,u=Math.sin(t*p)/c;return this._w=o*h+this._w*u,this._x=n*h+this._x*u,this._y=a*h+this._y*u,this._z=r*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),a=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(a*Math.sin(e),a*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qo.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qo.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*a,this.y=r[1]*t+r[4]*n+r[7]*a,this.z=r[2]*t+r[5]*n+r[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,a=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*a+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*a+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*a+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*a+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,a=this.z,r=e.x,o=e.y,s=e.z,l=e.w,c=2*(o*a-s*n),p=2*(s*t-r*a),h=2*(r*n-o*t);return this.x=t+l*c+o*h-s*p,this.y=n+l*p+s*c-r*h,this.z=a+l*h+r*p-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,a=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*a,this.y=r[1]*t+r[5]*n+r[9]*a,this.z=r[2]*t+r[6]*n+r[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,a=e.y,r=e.z,o=t.x,s=t.y,l=t.z;return this.x=a*l-r*s,this.y=r*o-n*l,this.z=n*s-a*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Hr.copy(this).projectOnVector(e),this.sub(Hr)}reflect(e){return this.sub(Hr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,a=this.z-e.z;return t*t+n*n+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const a=Math.sin(t)*e;return this.x=a*Math.sin(n),this.y=Math.cos(t)*e,this.z=a*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Hr=new D,Qo=new Ri;class Ba{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,s=r.count;o<s;o++)e.isMesh===!0?e.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),qa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(e.matrixWorld),this.union(qa)}const a=e.children;for(let r=0,o=a.length;r<o;r++)this.expandByObject(a[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ya),Xa.subVectors(this.max,ya),Oi.subVectors(e.a,ya),Bi.subVectors(e.b,ya),zi.subVectors(e.c,ya),ei.subVectors(Bi,Oi),ti.subVectors(zi,Bi),mi.subVectors(Oi,zi);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-mi.z,mi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,mi.z,0,-mi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-mi.y,mi.x,0];return!Gr(t,Oi,Bi,zi,Xa)||(t=[1,0,0,0,1,0,0,0,1],!Gr(t,Oi,Bi,zi,Xa))?!1:($a.crossVectors(ei,ti),t=[$a.x,$a.y,$a.z],Gr(t,Oi,Bi,zi,Xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Bn=[new D,new D,new D,new D,new D,new D,new D,new D],Mn=new D,qa=new Ba,Oi=new D,Bi=new D,zi=new D,ei=new D,ti=new D,mi=new D,ya=new D,Xa=new D,$a=new D,gi=new D;function Gr(i,e,t,n,a){for(let r=0,o=i.length-3;r<=o;r+=3){gi.fromArray(i,r);const s=a.x*Math.abs(gi.x)+a.y*Math.abs(gi.y)+a.z*Math.abs(gi.z),l=e.dot(gi),c=t.dot(gi),p=n.dot(gi);if(Math.max(-Math.max(l,c,p),Math.min(l,c,p))>s)return!1}return!0}const zh=new Ba,_a=new D,Vr=new D;class Dr{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):zh.setFromPoints(e).getCenter(n);let a=0;for(let r=0,o=e.length;r<o;r++)a=Math.max(a,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_a.subVectors(e,this.center);const t=_a.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),a=(n-this.radius)*.5;this.center.addScaledVector(_a,a/n),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_a.copy(e.center).add(Vr)),this.expandByPoint(_a.copy(e.center).sub(Vr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zn=new D,Wr=new D,Ka=new D,ni=new D,qr=new D,Ya=new D,Xr=new D;class Ir{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zn.copy(this.origin).addScaledVector(this.direction,t),zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,a){Wr.copy(e).add(t).multiplyScalar(.5),Ka.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(Wr);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Ka),s=ni.dot(this.direction),l=-ni.dot(Ka),c=ni.lengthSq(),p=Math.abs(1-o*o);let h,u,m,v;if(p>0)if(h=o*l-s,u=o*s-l,v=r*p,h>=0)if(u>=-v)if(u<=v){const _=1/p;h*=_,u*=_,m=h*(h+o*u+2*s)+u*(o*h+u+2*l)+c}else u=r,h=Math.max(0,-(o*u+s)),m=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(o*u+s)),m=-h*h+u*(u+2*l)+c;else u<=-v?(h=Math.max(0,-(-o*r+s)),u=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+u*(u+2*l)+c):u<=v?(h=0,u=Math.min(Math.max(-r,-l),r),m=u*(u+2*l)+c):(h=Math.max(0,-(o*r+s)),u=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+u*(u+2*l)+c);else u=o>0?-r:r,h=Math.max(0,-(o*u+s)),m=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),a&&a.copy(Wr).addScaledVector(Ka,u),m}intersectSphere(e,t){zn.subVectors(e.center,this.origin);const n=zn.dot(this.direction),a=zn.dot(zn)-n*n,r=e.radius*e.radius;if(a>r)return null;const o=Math.sqrt(r-a),s=n-o,l=n+o;return l<0?null:s<0?this.at(l,t):this.at(s,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,a,r,o,s,l;const c=1/this.direction.x,p=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,a=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,a=(e.min.x-u.x)*c),p>=0?(r=(e.min.y-u.y)*p,o=(e.max.y-u.y)*p):(r=(e.max.y-u.y)*p,o=(e.min.y-u.y)*p),n>o||r>a||((r>n||isNaN(n))&&(n=r),(o<a||isNaN(a))&&(a=o),h>=0?(s=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(s=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),n>l||s>a)||((s>n||n!==n)&&(n=s),(l<a||a!==a)&&(a=l),a<0)?null:this.at(n>=0?n:a,t)}intersectsBox(e){return this.intersectBox(e,zn)!==null}intersectTriangle(e,t,n,a,r){qr.subVectors(t,e),Ya.subVectors(n,e),Xr.crossVectors(qr,Ya);let o=this.direction.dot(Xr),s;if(o>0){if(a)return null;s=1}else if(o<0)s=-1,o=-o;else return null;ni.subVectors(this.origin,e);const l=s*this.direction.dot(Ya.crossVectors(ni,Ya));if(l<0)return null;const c=s*this.direction.dot(qr.cross(ni));if(c<0||l+c>o)return null;const p=-s*ni.dot(Xr);return p<0?null:this.at(p/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Et{constructor(e,t,n,a,r,o,s,l,c,p,h,u,m,v,_,d){Et.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,a,r,o,s,l,c,p,h,u,m,v,_,d)}set(e,t,n,a,r,o,s,l,c,p,h,u,m,v,_,d){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=a,f[1]=r,f[5]=o,f[9]=s,f[13]=l,f[2]=c,f[6]=p,f[10]=h,f[14]=u,f[3]=m,f[7]=v,f[11]=_,f[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Et().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,a=1/Hi.setFromMatrixColumn(e,0).length(),r=1/Hi.setFromMatrixColumn(e,1).length(),o=1/Hi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*a,t[1]=n[1]*a,t[2]=n[2]*a,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,a=e.y,r=e.z,o=Math.cos(n),s=Math.sin(n),l=Math.cos(a),c=Math.sin(a),p=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const u=o*p,m=o*h,v=s*p,_=s*h;t[0]=l*p,t[4]=-l*h,t[8]=c,t[1]=m+v*c,t[5]=u-_*c,t[9]=-s*l,t[2]=_-u*c,t[6]=v+m*c,t[10]=o*l}else if(e.order==="YXZ"){const u=l*p,m=l*h,v=c*p,_=c*h;t[0]=u+_*s,t[4]=v*s-m,t[8]=o*c,t[1]=o*h,t[5]=o*p,t[9]=-s,t[2]=m*s-v,t[6]=_+u*s,t[10]=o*l}else if(e.order==="ZXY"){const u=l*p,m=l*h,v=c*p,_=c*h;t[0]=u-_*s,t[4]=-o*h,t[8]=v+m*s,t[1]=m+v*s,t[5]=o*p,t[9]=_-u*s,t[2]=-o*c,t[6]=s,t[10]=o*l}else if(e.order==="ZYX"){const u=o*p,m=o*h,v=s*p,_=s*h;t[0]=l*p,t[4]=v*c-m,t[8]=u*c+_,t[1]=l*h,t[5]=_*c+u,t[9]=m*c-v,t[2]=-c,t[6]=s*l,t[10]=o*l}else if(e.order==="YZX"){const u=o*l,m=o*c,v=s*l,_=s*c;t[0]=l*p,t[4]=_-u*h,t[8]=v*h+m,t[1]=h,t[5]=o*p,t[9]=-s*p,t[2]=-c*p,t[6]=m*h+v,t[10]=u-_*h}else if(e.order==="XZY"){const u=o*l,m=o*c,v=s*l,_=s*c;t[0]=l*p,t[4]=-h,t[8]=c*p,t[1]=u*h+_,t[5]=o*p,t[9]=m*h-v,t[2]=v*h-m,t[6]=s*p,t[10]=_*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hh,e,Gh)}lookAt(e,t,n){const a=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),ii.crossVectors(n,un),ii.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),ii.crossVectors(n,un)),ii.normalize(),ja.crossVectors(un,ii),a[0]=ii.x,a[4]=ja.x,a[8]=un.x,a[1]=ii.y,a[5]=ja.y,a[9]=un.y,a[2]=ii.z,a[6]=ja.z,a[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,a=t.elements,r=this.elements,o=n[0],s=n[4],l=n[8],c=n[12],p=n[1],h=n[5],u=n[9],m=n[13],v=n[2],_=n[6],d=n[10],f=n[14],T=n[3],g=n[7],S=n[11],O=n[15],k=a[0],P=a[4],L=a[8],b=a[12],M=a[1],y=a[5],U=a[9],F=a[13],A=a[2],K=a[6],G=a[10],J=a[14],q=a[3],pe=a[7],Q=a[11],se=a[15];return r[0]=o*k+s*M+l*A+c*q,r[4]=o*P+s*y+l*K+c*pe,r[8]=o*L+s*U+l*G+c*Q,r[12]=o*b+s*F+l*J+c*se,r[1]=p*k+h*M+u*A+m*q,r[5]=p*P+h*y+u*K+m*pe,r[9]=p*L+h*U+u*G+m*Q,r[13]=p*b+h*F+u*J+m*se,r[2]=v*k+_*M+d*A+f*q,r[6]=v*P+_*y+d*K+f*pe,r[10]=v*L+_*U+d*G+f*Q,r[14]=v*b+_*F+d*J+f*se,r[3]=T*k+g*M+S*A+O*q,r[7]=T*P+g*y+S*K+O*pe,r[11]=T*L+g*U+S*G+O*Q,r[15]=T*b+g*F+S*J+O*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],a=e[8],r=e[12],o=e[1],s=e[5],l=e[9],c=e[13],p=e[2],h=e[6],u=e[10],m=e[14],v=e[3],_=e[7],d=e[11],f=e[15];return v*(+r*l*h-a*c*h-r*s*u+n*c*u+a*s*m-n*l*m)+_*(+t*l*m-t*c*u+r*o*u-a*o*m+a*c*p-r*l*p)+d*(+t*c*h-t*s*m-r*o*h+n*o*m+r*s*p-n*c*p)+f*(-a*s*p-t*l*h+t*s*u+a*o*h-n*o*u+n*l*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],a=e[2],r=e[3],o=e[4],s=e[5],l=e[6],c=e[7],p=e[8],h=e[9],u=e[10],m=e[11],v=e[12],_=e[13],d=e[14],f=e[15],T=h*d*c-_*u*c+_*l*m-s*d*m-h*l*f+s*u*f,g=v*u*c-p*d*c-v*l*m+o*d*m+p*l*f-o*u*f,S=p*_*c-v*h*c+v*s*m-o*_*m-p*s*f+o*h*f,O=v*h*l-p*_*l-v*s*u+o*_*u+p*s*d-o*h*d,k=t*T+n*g+a*S+r*O;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/k;return e[0]=T*P,e[1]=(_*u*r-h*d*r-_*a*m+n*d*m+h*a*f-n*u*f)*P,e[2]=(s*d*r-_*l*r+_*a*c-n*d*c-s*a*f+n*l*f)*P,e[3]=(h*l*r-s*u*r-h*a*c+n*u*c+s*a*m-n*l*m)*P,e[4]=g*P,e[5]=(p*d*r-v*u*r+v*a*m-t*d*m-p*a*f+t*u*f)*P,e[6]=(v*l*r-o*d*r-v*a*c+t*d*c+o*a*f-t*l*f)*P,e[7]=(o*u*r-p*l*r+p*a*c-t*u*c-o*a*m+t*l*m)*P,e[8]=S*P,e[9]=(v*h*r-p*_*r-v*n*m+t*_*m+p*n*f-t*h*f)*P,e[10]=(o*_*r-v*s*r+v*n*c-t*_*c-o*n*f+t*s*f)*P,e[11]=(p*s*r-o*h*r-p*n*c+t*h*c+o*n*m-t*s*m)*P,e[12]=O*P,e[13]=(p*_*a-v*h*a+v*n*u-t*_*u-p*n*d+t*h*d)*P,e[14]=(v*s*a-o*_*a-v*n*l+t*_*l+o*n*d-t*s*d)*P,e[15]=(o*h*a-p*s*a+p*n*l-t*h*l-o*n*u+t*s*u)*P,this}scale(e){const t=this.elements,n=e.x,a=e.y,r=e.z;return t[0]*=n,t[4]*=a,t[8]*=r,t[1]*=n,t[5]*=a,t[9]*=r,t[2]*=n,t[6]*=a,t[10]*=r,t[3]*=n,t[7]*=a,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,a))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),a=Math.sin(t),r=1-n,o=e.x,s=e.y,l=e.z,c=r*o,p=r*s;return this.set(c*o+n,c*s-a*l,c*l+a*s,0,c*s+a*l,p*s+n,p*l-a*o,0,c*l-a*s,p*l+a*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,a,r,o){return this.set(1,n,r,0,e,1,o,0,t,a,1,0,0,0,0,1),this}compose(e,t,n){const a=this.elements,r=t._x,o=t._y,s=t._z,l=t._w,c=r+r,p=o+o,h=s+s,u=r*c,m=r*p,v=r*h,_=o*p,d=o*h,f=s*h,T=l*c,g=l*p,S=l*h,O=n.x,k=n.y,P=n.z;return a[0]=(1-(_+f))*O,a[1]=(m+S)*O,a[2]=(v-g)*O,a[3]=0,a[4]=(m-S)*k,a[5]=(1-(u+f))*k,a[6]=(d+T)*k,a[7]=0,a[8]=(v+g)*P,a[9]=(d-T)*P,a[10]=(1-(u+_))*P,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,n){const a=this.elements;let r=Hi.set(a[0],a[1],a[2]).length();const o=Hi.set(a[4],a[5],a[6]).length(),s=Hi.set(a[8],a[9],a[10]).length();this.determinant()<0&&(r=-r),e.x=a[12],e.y=a[13],e.z=a[14],bn.copy(this);const c=1/r,p=1/o,h=1/s;return bn.elements[0]*=c,bn.elements[1]*=c,bn.elements[2]*=c,bn.elements[4]*=p,bn.elements[5]*=p,bn.elements[6]*=p,bn.elements[8]*=h,bn.elements[9]*=h,bn.elements[10]*=h,t.setFromRotationMatrix(bn),n.x=r,n.y=o,n.z=s,this}makePerspective(e,t,n,a,r,o,s=Kn){const l=this.elements,c=2*r/(t-e),p=2*r/(n-a),h=(t+e)/(t-e),u=(n+a)/(n-a);let m,v;if(s===Kn)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(s===Er)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+s);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=p,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,a,r,o,s=Kn){const l=this.elements,c=1/(t-e),p=1/(n-a),h=1/(o-r),u=(t+e)*c,m=(n+a)*p;let v,_;if(s===Kn)v=(o+r)*h,_=-2*h;else if(s===Er)v=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+s);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*p,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=_,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let a=0;a<16;a++)if(t[a]!==n[a])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Hi=new D,bn=new Et,Hh=new D(0,0,0),Gh=new D(1,1,1),ii=new D,ja=new D,un=new D,el=new Et,tl=new Ri;class Un{constructor(e=0,t=0,n=0,a=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,a=this._order){return this._x=e,this._y=t,this._z=n,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const a=e.elements,r=a[0],o=a[4],s=a[8],l=a[1],c=a[5],p=a[9],h=a[2],u=a[6],m=a[10];switch(t){case"XYZ":this._y=Math.asin(zt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-p,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(s,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(s,m));break;case"XZY":this._z=Math.asin(-zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(s,r)):(this._x=Math.atan2(-p,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return el.makeRotationFromQuaternion(e),this.setFromRotationMatrix(el,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tl.setFromEuler(this),this.setFromQuaternion(tl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class To{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vh=0;const nl=new D,Gi=new Ri,Hn=new Et,Za=new D,xa=new D,Wh=new D,qh=new Ri,il=new D(1,0,0),al=new D(0,1,0),rl=new D(0,0,1),sl={type:"added"},Xh={type:"removed"},Vi={type:"childadded",child:null},$r={type:"childremoved",child:null};class qt extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vh++}),this.uuid=ua(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qt.DEFAULT_UP.clone();const e=new D,t=new Un,n=new Ri,a=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Et},normalMatrix:{value:new at}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new To,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.multiply(Gi),this}rotateOnWorldAxis(e,t){return Gi.setFromAxisAngle(e,t),this.quaternion.premultiply(Gi),this}rotateX(e){return this.rotateOnAxis(il,e)}rotateY(e){return this.rotateOnAxis(al,e)}rotateZ(e){return this.rotateOnAxis(rl,e)}translateOnAxis(e,t){return nl.copy(e).applyQuaternion(this.quaternion),this.position.add(nl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(il,e)}translateY(e){return this.translateOnAxis(al,e)}translateZ(e){return this.translateOnAxis(rl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Za.copy(e):Za.set(e,t,n);const a=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(xa,Za,this.up):Hn.lookAt(Za,xa,this.up),this.quaternion.setFromRotationMatrix(Hn),a&&(Hn.extractRotation(a.matrixWorld),Gi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Gi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sl),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xh),$r.child=e,this.dispatchEvent($r),$r.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sl),Vi.child=e,this.dispatchEvent(Vi),Vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,a=this.children.length;n<a;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,e,Wh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,qh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,a=t.length;n<a;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(s=>({boxInitialized:s.boxInitialized,boxMin:s.box.min.toArray(),boxMax:s.box.max.toArray(),sphereInitialized:s.sphereInitialized,sphereRadius:s.sphere.radius,sphereCenter:s.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function r(s,l){return s[l.uuid]===void 0&&(s[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=r(e.geometries,this.geometry);const s=this.geometry.parameters;if(s!==void 0&&s.shapes!==void 0){const l=s.shapes;if(Array.isArray(l))for(let c=0,p=l.length;c<p;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const s=[];for(let l=0,c=this.material.length;l<c;l++)s.push(r(e.materials,this.material[l]));a.material=s}else a.material=r(e.materials,this.material);if(this.children.length>0){a.children=[];for(let s=0;s<this.children.length;s++)a.children.push(this.children[s].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let s=0;s<this.animations.length;s++){const l=this.animations[s];a.animations.push(r(e.animations,l))}}if(t){const s=o(e.geometries),l=o(e.materials),c=o(e.textures),p=o(e.images),h=o(e.shapes),u=o(e.skeletons),m=o(e.animations),v=o(e.nodes);s.length>0&&(n.geometries=s),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),p.length>0&&(n.images=p),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=a,n;function o(s){const l=[];for(const c in s){const p=s[c];delete p.metadata,l.push(p)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const a=e.children[n];this.add(a.clone())}return this}}qt.DEFAULT_UP=new D(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new D,Gn=new D,Kr=new D,Vn=new D,Wi=new D,qi=new D,ol=new D,Yr=new D,jr=new D,Zr=new D,Jr=new Pt,Qr=new Pt,es=new Pt;class Cn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,a){a.subVectors(n,t),En.subVectors(e,t),a.cross(En);const r=a.lengthSq();return r>0?a.multiplyScalar(1/Math.sqrt(r)):a.set(0,0,0)}static getBarycoord(e,t,n,a,r){En.subVectors(a,t),Gn.subVectors(n,t),Kr.subVectors(e,t);const o=En.dot(En),s=En.dot(Gn),l=En.dot(Kr),c=Gn.dot(Gn),p=Gn.dot(Kr),h=o*c-s*s;if(h===0)return r.set(0,0,0),null;const u=1/h,m=(c*l-s*p)*u,v=(o*p-s*l)*u;return r.set(1-m-v,v,m)}static containsPoint(e,t,n,a){return this.getBarycoord(e,t,n,a,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,a,r,o,s,l){return this.getBarycoord(e,t,n,a,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(o,Vn.y),l.addScaledVector(s,Vn.z),l)}static getInterpolatedAttribute(e,t,n,a,r,o){return Jr.setScalar(0),Qr.setScalar(0),es.setScalar(0),Jr.fromBufferAttribute(e,t),Qr.fromBufferAttribute(e,n),es.fromBufferAttribute(e,a),o.setScalar(0),o.addScaledVector(Jr,r.x),o.addScaledVector(Qr,r.y),o.addScaledVector(es,r.z),o}static isFrontFacing(e,t,n,a){return En.subVectors(n,t),Gn.subVectors(e,t),En.cross(Gn).dot(a)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,a){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,n,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),En.cross(Gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,a,r){return Cn.getInterpolation(e,this.a,this.b,this.c,t,n,a,r)}containsPoint(e){return Cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,a=this.b,r=this.c;let o,s;Wi.subVectors(a,n),qi.subVectors(r,n),Yr.subVectors(e,n);const l=Wi.dot(Yr),c=qi.dot(Yr);if(l<=0&&c<=0)return t.copy(n);jr.subVectors(e,a);const p=Wi.dot(jr),h=qi.dot(jr);if(p>=0&&h<=p)return t.copy(a);const u=l*h-p*c;if(u<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(n).addScaledVector(Wi,o);Zr.subVectors(e,r);const m=Wi.dot(Zr),v=qi.dot(Zr);if(v>=0&&m<=v)return t.copy(r);const _=m*c-l*v;if(_<=0&&c>=0&&v<=0)return s=c/(c-v),t.copy(n).addScaledVector(qi,s);const d=p*v-m*h;if(d<=0&&h-p>=0&&m-v>=0)return ol.subVectors(r,a),s=(h-p)/(h-p+(m-v)),t.copy(a).addScaledVector(ol,s);const f=1/(d+_+u);return o=_*f,s=u*f,t.copy(n).addScaledVector(Wi,o).addScaledVector(qi,s)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},Ja={h:0,s:0,l:0};function ts(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class it{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,a=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.toWorkingColorSpace(this,a),this}setHSL(e,t,n,a=pt.workingColorSpace){if(e=Eo(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ts(o,r,e+1/3),this.g=ts(o,r,e),this.b=ts(o,r,e-1/3)}return pt.toWorkingColorSpace(this,a),this}setStyle(e,t=xn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=a[1],s=a[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=a[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){const n=Wc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yn(e.r),this.g=Yn(e.g),this.b=Yn(e.b),this}copyLinearToSRGB(e){return this.r=aa(e.r),this.g=aa(e.g),this.b=aa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return pt.fromWorkingColorSpace(Yt.copy(this),e),Math.round(zt(Yt.r*255,0,255))*65536+Math.round(zt(Yt.g*255,0,255))*256+Math.round(zt(Yt.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(Yt.copy(this),t);const n=Yt.r,a=Yt.g,r=Yt.b,o=Math.max(n,a,r),s=Math.min(n,a,r);let l,c;const p=(s+o)/2;if(s===o)l=0,c=0;else{const h=o-s;switch(c=p<=.5?h/(o+s):h/(2-o-s),o){case n:l=(a-r)/h+(a<r?6:0);break;case a:l=(r-n)/h+2;break;case r:l=(n-a)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=p,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e=xn){pt.fromWorkingColorSpace(Yt.copy(this),e);const t=Yt.r,n=Yt.g,a=Yt.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(a*255)})`}offsetHSL(e,t,n){return this.getHSL(ai),this.setHSL(ai.h+e,ai.s+t,ai.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ai),e.getHSL(Ja);const n=La(ai.h,Ja.h,t),a=La(ai.s,Ja.s,t),r=La(ai.l,Ja.l,t);return this.setHSL(n,a,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,a=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*a,this.g=r[1]*t+r[4]*n+r[7]*a,this.b=r[2]*t+r[5]*n+r[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Yt=new it;it.NAMES=Wc;let $h=0;class Li extends Pi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$h++}),this.uuid=ua(),this.name="",this.blending=na,this.side=ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ws,this.blendDst=As,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(n):a&&a.isVector3&&n&&n.isVector3?a.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==na&&(n.blending=this.blending),this.side!==ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ws&&(n.blendSrc=this.blendSrc),this.blendDst!==As&&(n.blendDst=this.blendDst),this.blendEquation!==Mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ra&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function a(r){const o=[];for(const s in r){const l=r[s];delete l.metadata,o.push(l)}return o}if(t){const r=a(e.textures),o=a(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const a=t.length;n=new Array(a);for(let r=0;r!==a;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qc extends Li{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new D,Qa=new Ve;class kn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wo,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let a=0,r=this.itemSize;a<r;a++)this.array[e+a]=t.array[n+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Qa.fromBufferAttribute(this,t),Qa.applyMatrix3(e),this.setXY(t,Qa.x,Qa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=nn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=nn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,a){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array),a=nn(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this}setXYZW(e,t,n,a,r){return e*=this.itemSize,this.normalized&&(t=nn(t,this.array),n=nn(n,this.array),a=nn(a,this.array),r=nn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=a,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wo&&(e.usage=this.usage),e}}class Xc extends kn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class $c extends kn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Rt extends kn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Kh=0;const yn=new Et,ns=new qt,Xi=new D,fn=new Ba,Sa=new Ba,Wt=new D;class mn extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=ua(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hc(e)?$c:Xc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return ns.lookAt(e),ns.updateMatrix(),this.applyMatrix4(ns.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let a=0,r=e.length;a<r;a++){const o=e[a];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rt(n,3))}else{for(let n=0,a=t.count;n<a;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ba);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,a=t.length;n<a;n++){const r=t[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const s=t[r];Sa.setFromBufferAttribute(s),this.morphTargetsRelative?(Wt.addVectors(fn.min,Sa.min),fn.expandByPoint(Wt),Wt.addVectors(fn.max,Sa.max),fn.expandByPoint(Wt)):(fn.expandByPoint(Sa.min),fn.expandByPoint(Sa.max))}fn.getCenter(n);let a=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),a=Math.max(a,n.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){const s=t[r],l=this.morphTargetsRelative;for(let c=0,p=s.count;c<p;c++)Wt.fromBufferAttribute(s,c),l&&(Xi.fromBufferAttribute(e,c),Wt.add(Xi)),a=Math.max(a,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,a=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new kn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),s=[],l=[];for(let L=0;L<n.count;L++)s[L]=new D,l[L]=new D;const c=new D,p=new D,h=new D,u=new Ve,m=new Ve,v=new Ve,_=new D,d=new D;function f(L,b,M){c.fromBufferAttribute(n,L),p.fromBufferAttribute(n,b),h.fromBufferAttribute(n,M),u.fromBufferAttribute(r,L),m.fromBufferAttribute(r,b),v.fromBufferAttribute(r,M),p.sub(c),h.sub(c),m.sub(u),v.sub(u);const y=1/(m.x*v.y-v.x*m.y);isFinite(y)&&(_.copy(p).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(y),d.copy(h).multiplyScalar(m.x).addScaledVector(p,-v.x).multiplyScalar(y),s[L].add(_),s[b].add(_),s[M].add(_),l[L].add(d),l[b].add(d),l[M].add(d))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let L=0,b=T.length;L<b;++L){const M=T[L],y=M.start,U=M.count;for(let F=y,A=y+U;F<A;F+=3)f(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const g=new D,S=new D,O=new D,k=new D;function P(L){O.fromBufferAttribute(a,L),k.copy(O);const b=s[L];g.copy(b),g.sub(O.multiplyScalar(O.dot(b))).normalize(),S.crossVectors(k,b);const y=S.dot(l[L])<0?-1:1;o.setXYZW(L,g.x,g.y,g.z,y)}for(let L=0,b=T.length;L<b;++L){const M=T[L],y=M.start,U=M.count;for(let F=y,A=y+U;F<A;F+=3)P(e.getX(F+0)),P(e.getX(F+1)),P(e.getX(F+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new kn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);const a=new D,r=new D,o=new D,s=new D,l=new D,c=new D,p=new D,h=new D;if(e)for(let u=0,m=e.count;u<m;u+=3){const v=e.getX(u+0),_=e.getX(u+1),d=e.getX(u+2);a.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,d),p.subVectors(o,r),h.subVectors(a,r),p.cross(h),s.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,d),s.add(p),l.add(p),c.add(p),n.setXYZ(v,s.x,s.y,s.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let u=0,m=t.count;u<m;u+=3)a.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),p.subVectors(o,r),h.subVectors(a,r),p.cross(h),n.setXYZ(u+0,p.x,p.y,p.z),n.setXYZ(u+1,p.x,p.y,p.z),n.setXYZ(u+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(s,l){const c=s.array,p=s.itemSize,h=s.normalized,u=new c.constructor(l.length*p);let m=0,v=0;for(let _=0,d=l.length;_<d;_++){s.isInterleavedBufferAttribute?m=l[_]*s.data.stride+s.offset:m=l[_]*p;for(let f=0;f<p;f++)u[v++]=c[m++]}return new kn(u,p,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new mn,n=this.index.array,a=this.attributes;for(const s in a){const l=a[s],c=e(l,n);t.setAttribute(s,c)}const r=this.morphAttributes;for(const s in r){const l=[],c=r[s];for(let p=0,h=c.length;p<h;p++){const u=c[p],m=e(u,n);l.push(m)}t.morphAttributes[s]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let s=0,l=o.length;s<l;s++){const c=o[s];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const a={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],p=[];for(let h=0,u=c.length;h<u;h++){const m=c[h];p.push(m.toJSON(e.data))}p.length>0&&(a[l]=p,r=!0)}r&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const s=this.boundingSphere;return s!==null&&(e.data.boundingSphere={center:s.center.toArray(),radius:s.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const a=e.attributes;for(const c in a){const p=a[c];this.setAttribute(c,p.clone(t))}const r=e.morphAttributes;for(const c in r){const p=[],h=r[c];for(let u=0,m=h.length;u<m;u++)p.push(h[u].clone(t));this.morphAttributes[c]=p}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,p=o.length;c<p;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const s=e.boundingBox;s!==null&&(this.boundingBox=s.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ll=new Et,vi=new Ir,er=new Dr,cl=new D,tr=new D,nr=new D,ir=new D,is=new D,ar=new D,dl=new D,rr=new D;class Je extends qt{constructor(e=new mn,t=new qc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=a.length;r<o;r++){const s=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}getVertexPosition(e,t){const n=this.geometry,a=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(a,e);const s=this.morphTargetInfluences;if(r&&s){ar.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const p=s[l],h=r[l];p!==0&&(is.fromBufferAttribute(h,e),o?ar.addScaledVector(is,p):ar.addScaledVector(is.sub(t),p))}t.add(ar)}return t}raycast(e,t){const n=this.geometry,a=this.material,r=this.matrixWorld;a!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),er.copy(n.boundingSphere),er.applyMatrix4(r),vi.copy(e.ray).recast(e.near),!(er.containsPoint(vi.origin)===!1&&(vi.intersectSphere(er,cl)===null||vi.origin.distanceToSquared(cl)>(e.far-e.near)**2))&&(ll.copy(r).invert(),vi.copy(e.ray).applyMatrix4(ll),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vi)))}_computeIntersections(e,t,n){let a;const r=this.geometry,o=this.material,s=r.index,l=r.attributes.position,c=r.attributes.uv,p=r.attributes.uv1,h=r.attributes.normal,u=r.groups,m=r.drawRange;if(s!==null)if(Array.isArray(o))for(let v=0,_=u.length;v<_;v++){const d=u[v],f=o[d.materialIndex],T=Math.max(d.start,m.start),g=Math.min(s.count,Math.min(d.start+d.count,m.start+m.count));for(let S=T,O=g;S<O;S+=3){const k=s.getX(S),P=s.getX(S+1),L=s.getX(S+2);a=sr(this,f,e,n,c,p,h,k,P,L),a&&(a.faceIndex=Math.floor(S/3),a.face.materialIndex=d.materialIndex,t.push(a))}}else{const v=Math.max(0,m.start),_=Math.min(s.count,m.start+m.count);for(let d=v,f=_;d<f;d+=3){const T=s.getX(d),g=s.getX(d+1),S=s.getX(d+2);a=sr(this,o,e,n,c,p,h,T,g,S),a&&(a.faceIndex=Math.floor(d/3),t.push(a))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,_=u.length;v<_;v++){const d=u[v],f=o[d.materialIndex],T=Math.max(d.start,m.start),g=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let S=T,O=g;S<O;S+=3){const k=S,P=S+1,L=S+2;a=sr(this,f,e,n,c,p,h,k,P,L),a&&(a.faceIndex=Math.floor(S/3),a.face.materialIndex=d.materialIndex,t.push(a))}}else{const v=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let d=v,f=_;d<f;d+=3){const T=d,g=d+1,S=d+2;a=sr(this,o,e,n,c,p,h,T,g,S),a&&(a.faceIndex=Math.floor(d/3),t.push(a))}}}}function Yh(i,e,t,n,a,r,o,s){let l;if(e.side===on?l=n.intersectTriangle(o,r,a,!0,s):l=n.intersectTriangle(a,r,o,e.side===ui,s),l===null)return null;rr.copy(s),rr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(rr);return c<t.near||c>t.far?null:{distance:c,point:rr.clone(),object:i}}function sr(i,e,t,n,a,r,o,s,l,c){i.getVertexPosition(s,tr),i.getVertexPosition(l,nr),i.getVertexPosition(c,ir);const p=Yh(i,e,t,n,tr,nr,ir,dl);if(p){const h=new D;Cn.getBarycoord(dl,tr,nr,ir,h),a&&(p.uv=Cn.getInterpolatedAttribute(a,s,l,c,h,new Ve)),r&&(p.uv1=Cn.getInterpolatedAttribute(r,s,l,c,h,new Ve)),o&&(p.normal=Cn.getInterpolatedAttribute(o,s,l,c,h,new D),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));const u={a:s,b:l,c,normal:new D,materialIndex:0};Cn.getNormal(tr,nr,ir,u.normal),p.face=u,p.barycoord=h}return p}class fa extends mn{constructor(e=1,t=1,n=1,a=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:a,heightSegments:r,depthSegments:o};const s=this;a=Math.floor(a),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],p=[],h=[];let u=0,m=0;v("z","y","x",-1,-1,n,t,e,o,r,0),v("z","y","x",1,-1,n,t,-e,o,r,1),v("x","z","y",1,1,e,n,t,a,o,2),v("x","z","y",1,-1,e,n,-t,a,o,3),v("x","y","z",1,-1,e,t,n,a,r,4),v("x","y","z",-1,-1,e,t,-n,a,r,5),this.setIndex(l),this.setAttribute("position",new Rt(c,3)),this.setAttribute("normal",new Rt(p,3)),this.setAttribute("uv",new Rt(h,2));function v(_,d,f,T,g,S,O,k,P,L,b){const M=S/P,y=O/L,U=S/2,F=O/2,A=k/2,K=P+1,G=L+1;let J=0,q=0;const pe=new D;for(let Q=0;Q<G;Q++){const se=Q*y-F;for(let oe=0;oe<K;oe++){const W=oe*M-U;pe[_]=W*T,pe[d]=se*g,pe[f]=A,c.push(pe.x,pe.y,pe.z),pe[_]=0,pe[d]=0,pe[f]=k>0?1:-1,p.push(pe.x,pe.y,pe.z),h.push(oe/P),h.push(1-Q/L),J+=1}}for(let Q=0;Q<L;Q++)for(let se=0;se<P;se++){const oe=u+se+K*Q,W=u+se+K*(Q+1),V=u+(se+1)+K*(Q+1),$=u+(se+1)+K*Q;l.push(oe,W,$),l.push(W,V,$),q+=6}s.addGroup(m,q,b),m+=q,u+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fa(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function da(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const a=i[t][n];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=a.clone():Array.isArray(a)?e[t][n]=a.slice():e[t][n]=a}}return e}function an(i){const e={};for(let t=0;t<i.length;t++){const n=da(i[t]);for(const a in n)e[a]=n[a]}return e}function jh(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Kc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const Zh={clone:da,merge:an};var Jh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fi extends Li{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jh,this.fragmentShader=Qh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=da(e.uniforms),this.uniformsGroups=jh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const o=this.uniforms[a].value;o&&o.isTexture?t.uniforms[a]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[a]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[a]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[a]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[a]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[a]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[a]={type:"m4",value:o.toArray()}:t.uniforms[a]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const a in this.extensions)this.extensions[a]===!0&&(n[a]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Yc extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=Kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ri=new D,hl=new Ve,ul=new Ve;class Sn extends Yc{constructor(e=50,t=1,n=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Fa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,hl,ul),t.subVectors(ul,hl)}setViewOffset(e,t,n,a,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Pa*.5*this.fov)/this.zoom,n=2*t,a=this.aspect*n,r=-.5*a;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*a/l,t-=o.offsetY*n/c,a*=o.width/l,n*=o.height/c}const s=this.filmOffset;s!==0&&(r+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+a,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const $i=-90,Ki=1;class eu extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Sn($i,Ki,e,t);a.layers=this.layers,this.add(a);const r=new Sn($i,Ki,e,t);r.layers=this.layers,this.add(r);const o=new Sn($i,Ki,e,t);o.layers=this.layers,this.add(o);const s=new Sn($i,Ki,e,t);s.layers=this.layers,this.add(s);const l=new Sn($i,Ki,e,t);l.layers=this.layers,this.add(l);const c=new Sn($i,Ki,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,a,r,o,s,l]=t;for(const c of t)this.remove(c);if(e===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Er)n.up.set(0,-1,0),n.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,s,l,c,p]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,a),e.render(t,r),e.setRenderTarget(n,1,a),e.render(t,o),e.setRenderTarget(n,2,a),e.render(t,s),e.setRenderTarget(n,3,a),e.render(t,l),e.setRenderTarget(n,4,a),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,a),e.render(t,p),e.setRenderTarget(h,u,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class jc extends ln{constructor(e,t,n,a,r,o,s,l,c,p){e=e!==void 0?e:[],t=t!==void 0?t:sa,super(e,t,n,a,r,o,s,l,c,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class tu extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},a=[n,n,n,n,n,n];this.texture=new jc(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:In}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new fa(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:da(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:di});r.uniforms.tEquirect.value=t;const o=new Je(a,r),s=t.minFilter;return t.minFilter===wi&&(t.minFilter=In),new eu(1,10,this).update(e,o),t.minFilter=s,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,a){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,a);e.setRenderTarget(r)}}const as=new D,nu=new D,iu=new at;class si{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,a){return this.normal.set(e,t,n),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const a=as.subVectors(n,t).cross(nu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(as),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/a;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||iu.getNormalMatrix(e),a=this.coplanarPoint(as).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-a.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const yi=new Dr,or=new D;class wo{constructor(e=new si,t=new si,n=new si,a=new si,r=new si,o=new si){this.planes=[e,t,n,a,r,o]}set(e,t,n,a,r,o){const s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(n),s[3].copy(a),s[4].copy(r),s[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Kn){const n=this.planes,a=e.elements,r=a[0],o=a[1],s=a[2],l=a[3],c=a[4],p=a[5],h=a[6],u=a[7],m=a[8],v=a[9],_=a[10],d=a[11],f=a[12],T=a[13],g=a[14],S=a[15];if(n[0].setComponents(l-r,u-c,d-m,S-f).normalize(),n[1].setComponents(l+r,u+c,d+m,S+f).normalize(),n[2].setComponents(l+o,u+p,d+v,S+T).normalize(),n[3].setComponents(l-o,u-p,d-v,S-T).normalize(),n[4].setComponents(l-s,u-h,d-_,S-g).normalize(),t===Kn)n[5].setComponents(l+s,u+h,d+_,S+g).normalize();else if(t===Er)n[5].setComponents(s,h,_,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){return yi.center.set(0,0,0),yi.radius=.7071067811865476,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){const t=this.planes,n=e.center,a=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const a=t[n];if(or.x=a.normal.x>0?e.max.x:e.min.x,or.y=a.normal.y>0?e.max.y:e.min.y,or.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(or)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Zc(){let i=null,e=!1,t=null,n=null;function a(r,o){t(r,o),n=i.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(a),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function au(i){const e=new WeakMap;function t(s,l){const c=s.array,p=s.usage,h=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,p),s.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)s.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:s.version,size:h}}function n(s,l,c){const p=l.array,h=l.updateRanges;if(i.bindBuffer(c,s),h.length===0)i.bufferSubData(c,0,p);else{h.sort((m,v)=>m.start-v.start);let u=0;for(let m=1;m<h.length;m++){const v=h[u],_=h[m];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++u,h[u]=_)}h.length=u+1;for(let m=0,v=h.length;m<v;m++){const _=h[m];i.bufferSubData(c,_.start*p.BYTES_PER_ELEMENT,p,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(s){return s.isInterleavedBufferAttribute&&(s=s.data),e.get(s)}function r(s){s.isInterleavedBufferAttribute&&(s=s.data);const l=e.get(s);l&&(i.deleteBuffer(l.buffer),e.delete(s))}function o(s,l){if(s.isInterleavedBufferAttribute&&(s=s.data),s.isGLBufferAttribute){const p=e.get(s);(!p||p.version<s.version)&&e.set(s,{buffer:s.buffer,type:s.type,bytesPerElement:s.elementSize,version:s.version});return}const c=e.get(s);if(c===void 0)e.set(s,t(s,l));else if(c.version<s.version){if(c.size!==s.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,s,l),c.version=s.version}}return{get:a,remove:r,update:o}}class za extends mn{constructor(e=1,t=1,n=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:a};const r=e/2,o=t/2,s=Math.floor(n),l=Math.floor(a),c=s+1,p=l+1,h=e/s,u=t/l,m=[],v=[],_=[],d=[];for(let f=0;f<p;f++){const T=f*u-o;for(let g=0;g<c;g++){const S=g*h-r;v.push(S,-T,0),_.push(0,0,1),d.push(g/s),d.push(1-f/l)}}for(let f=0;f<l;f++)for(let T=0;T<s;T++){const g=T+c*f,S=T+c*(f+1),O=T+1+c*(f+1),k=T+1+c*f;m.push(g,S,k),m.push(S,O,k)}this.setIndex(m),this.setAttribute("position",new Rt(v,3)),this.setAttribute("normal",new Rt(_,3)),this.setAttribute("uv",new Rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new za(e.width,e.height,e.widthSegments,e.heightSegments)}}var ru=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,su=`#ifdef USE_ALPHAHASH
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
#endif`,ou=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,du=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hu=`#ifdef USE_AOMAP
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
#endif`,uu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fu=`#ifdef USE_BATCHING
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
#endif`,pu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yu=`#ifdef USE_IRIDESCENCE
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
#endif`,_u=`#ifdef USE_BUMPMAP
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
#endif`,xu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Eu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Tu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Au=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Cu=`#define PI 3.141592653589793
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
} // validated`,Ru=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pu=`vec3 transformedNormal = objectNormal;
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
#endif`,Lu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Du=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Iu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ku=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Uu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fu=`#ifdef USE_ENVMAP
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
#endif`,Ou=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bu=`#ifdef USE_ENVMAP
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
#endif`,zu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hu=`#ifdef USE_ENVMAP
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
#endif`,Gu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xu=`#ifdef USE_GRADIENTMAP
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
}`,$u=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ku=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ju=`uniform bool receiveShadow;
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
#endif`,Zu=`#ifdef USE_ENVMAP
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
#endif`,Ju=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ef=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,nf=`PhysicalMaterial material;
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
#endif`,af=`struct PhysicalMaterial {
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
}`,rf=`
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
#endif`,sf=`#if defined( RE_IndirectDiffuse )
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
#endif`,of=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,df=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,uf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ff=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mf=`#if defined( USE_POINTS_UV )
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
#endif`,gf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_f=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sf=`#ifdef USE_MORPHTARGETS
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
#endif`,Mf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ef=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Af=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cf=`#ifdef USE_NORMALMAP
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
#endif`,Rf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Df=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,If=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Uf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Nf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ff=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Of=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Hf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wf=`float getShadowMask() {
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
}`,qf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xf=`#ifdef USE_SKINNING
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
#endif`,$f=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kf=`#ifdef USE_SKINNING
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
#endif`,Yf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qf=`#ifdef USE_TRANSMISSION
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
#endif`,ep=`#ifdef USE_TRANSMISSION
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
#endif`,tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sp=`uniform sampler2D t2D;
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
}`,op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hp=`#include <common>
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
}`,up=`#if DEPTH_PACKING == 3200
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
}`,fp=`#define DISTANCE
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
}`,pp=`#define DISTANCE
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`uniform float scale;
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
}`,yp=`uniform vec3 diffuse;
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
}`,_p=`#include <common>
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
}`,xp=`uniform vec3 diffuse;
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
}`,Sp=`#define LAMBERT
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
}`,Mp=`#define LAMBERT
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
}`,bp=`#define MATCAP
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
}`,Ep=`#define MATCAP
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
}`,Tp=`#define NORMAL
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
}`,wp=`#define NORMAL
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
}`,Ap=`#define PHONG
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
}`,Cp=`#define PHONG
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
}`,Rp=`#define STANDARD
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
}`,Pp=`#define STANDARD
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
}`,Lp=`#define TOON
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
}`,Dp=`#define TOON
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
}`,Ip=`uniform float size;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Up=`#include <common>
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
}`,Np=`uniform vec3 color;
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
}`,Fp=`uniform float rotation;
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
}`,Op=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:ru,alphahash_pars_fragment:su,alphamap_fragment:ou,alphamap_pars_fragment:lu,alphatest_fragment:cu,alphatest_pars_fragment:du,aomap_fragment:hu,aomap_pars_fragment:uu,batching_pars_vertex:fu,batching_vertex:pu,begin_vertex:mu,beginnormal_vertex:gu,bsdfs:vu,iridescence_fragment:yu,bumpmap_pars_fragment:_u,clipping_planes_fragment:xu,clipping_planes_pars_fragment:Su,clipping_planes_pars_vertex:Mu,clipping_planes_vertex:bu,color_fragment:Eu,color_pars_fragment:Tu,color_pars_vertex:wu,color_vertex:Au,common:Cu,cube_uv_reflection_fragment:Ru,defaultnormal_vertex:Pu,displacementmap_pars_vertex:Lu,displacementmap_vertex:Du,emissivemap_fragment:Iu,emissivemap_pars_fragment:ku,colorspace_fragment:Uu,colorspace_pars_fragment:Nu,envmap_fragment:Fu,envmap_common_pars_fragment:Ou,envmap_pars_fragment:Bu,envmap_pars_vertex:zu,envmap_physical_pars_fragment:Zu,envmap_vertex:Hu,fog_vertex:Gu,fog_pars_vertex:Vu,fog_fragment:Wu,fog_pars_fragment:qu,gradientmap_pars_fragment:Xu,lightmap_pars_fragment:$u,lights_lambert_fragment:Ku,lights_lambert_pars_fragment:Yu,lights_pars_begin:ju,lights_toon_fragment:Ju,lights_toon_pars_fragment:Qu,lights_phong_fragment:ef,lights_phong_pars_fragment:tf,lights_physical_fragment:nf,lights_physical_pars_fragment:af,lights_fragment_begin:rf,lights_fragment_maps:sf,lights_fragment_end:of,logdepthbuf_fragment:lf,logdepthbuf_pars_fragment:cf,logdepthbuf_pars_vertex:df,logdepthbuf_vertex:hf,map_fragment:uf,map_pars_fragment:ff,map_particle_fragment:pf,map_particle_pars_fragment:mf,metalnessmap_fragment:gf,metalnessmap_pars_fragment:vf,morphinstance_vertex:yf,morphcolor_vertex:_f,morphnormal_vertex:xf,morphtarget_pars_vertex:Sf,morphtarget_vertex:Mf,normal_fragment_begin:bf,normal_fragment_maps:Ef,normal_pars_fragment:Tf,normal_pars_vertex:wf,normal_vertex:Af,normalmap_pars_fragment:Cf,clearcoat_normal_fragment_begin:Rf,clearcoat_normal_fragment_maps:Pf,clearcoat_pars_fragment:Lf,iridescence_pars_fragment:Df,opaque_fragment:If,packing:kf,premultiplied_alpha_fragment:Uf,project_vertex:Nf,dithering_fragment:Ff,dithering_pars_fragment:Of,roughnessmap_fragment:Bf,roughnessmap_pars_fragment:zf,shadowmap_pars_fragment:Hf,shadowmap_pars_vertex:Gf,shadowmap_vertex:Vf,shadowmask_pars_fragment:Wf,skinbase_vertex:qf,skinning_pars_vertex:Xf,skinning_vertex:$f,skinnormal_vertex:Kf,specularmap_fragment:Yf,specularmap_pars_fragment:jf,tonemapping_fragment:Zf,tonemapping_pars_fragment:Jf,transmission_fragment:Qf,transmission_pars_fragment:ep,uv_pars_fragment:tp,uv_pars_vertex:np,uv_vertex:ip,worldpos_vertex:ap,background_vert:rp,background_frag:sp,backgroundCube_vert:op,backgroundCube_frag:lp,cube_vert:cp,cube_frag:dp,depth_vert:hp,depth_frag:up,distanceRGBA_vert:fp,distanceRGBA_frag:pp,equirect_vert:mp,equirect_frag:gp,linedashed_vert:vp,linedashed_frag:yp,meshbasic_vert:_p,meshbasic_frag:xp,meshlambert_vert:Sp,meshlambert_frag:Mp,meshmatcap_vert:bp,meshmatcap_frag:Ep,meshnormal_vert:Tp,meshnormal_frag:wp,meshphong_vert:Ap,meshphong_frag:Cp,meshphysical_vert:Rp,meshphysical_frag:Pp,meshtoon_vert:Lp,meshtoon_frag:Dp,points_vert:Ip,points_frag:kp,shadow_vert:Up,shadow_frag:Np,sprite_vert:Fp,sprite_frag:Op},Le={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Dn={basic:{uniforms:an([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:an([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new it(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:an([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:an([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:an([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new it(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:an([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:an([Le.points,Le.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:an([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:an([Le.common,Le.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:an([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:an([Le.sprite,Le.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:an([Le.common,Le.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:an([Le.lights,Le.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Dn.physical={uniforms:an([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const lr={r:0,b:0,g:0},_i=new Un,Bp=new Et;function zp(i,e,t,n,a,r,o){const s=new it(0);let l=r===!0?0:1,c,p,h=null,u=0,m=null;function v(T){let g=T.isScene===!0?T.background:null;return g&&g.isTexture&&(g=(T.backgroundBlurriness>0?t:e).get(g)),g}function _(T){let g=!1;const S=v(T);S===null?f(s,l):S&&S.isColor&&(f(S,1),g=!0);const O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,o):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(T,g){const S=v(g);S&&(S.isCubeTexture||S.mapping===Pr)?(p===void 0&&(p=new Je(new fa(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:da(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(O,k,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(p)),_i.copy(g.backgroundRotation),_i.x*=-1,_i.y*=-1,_i.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),p.material.uniforms.envMap.value=S,p.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(Bp.makeRotationFromEuler(_i)),p.material.toneMapped=pt.getTransfer(S.colorSpace)!==yt,(h!==S||u!==S.version||m!==i.toneMapping)&&(p.material.needsUpdate=!0,h=S,u=S.version,m=i.toneMapping),p.layers.enableAll(),T.unshift(p,p.geometry,p.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new Je(new za(2,2),new fi({name:"BackgroundMaterial",uniforms:da(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:ui,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=pt.getTransfer(S.colorSpace)!==yt,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,m=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,g){T.getRGB(lr,Kc(i)),n.buffers.color.setClear(lr.r,lr.g,lr.b,g,o)}return{getClearColor:function(){return s},setClearColor:function(T,g=1){s.set(T),l=g,f(s,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,f(s,l)},render:_,addToRenderList:d}}function Hp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},a=u(null);let r=a,o=!1;function s(M,y,U,F,A){let K=!1;const G=h(F,U,y);r!==G&&(r=G,c(r.object)),K=m(M,F,U,A),K&&v(M,F,U,A),A!==null&&e.update(A,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,S(M,y,U,F),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(A).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function p(M){return i.deleteVertexArray(M)}function h(M,y,U){const F=U.wireframe===!0;let A=n[M.id];A===void 0&&(A={},n[M.id]=A);let K=A[y.id];K===void 0&&(K={},A[y.id]=K);let G=K[F];return G===void 0&&(G=u(l()),K[F]=G),G}function u(M){const y=[],U=[],F=[];for(let A=0;A<t;A++)y[A]=0,U[A]=0,F[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:U,attributeDivisors:F,object:M,attributes:{},index:null}}function m(M,y,U,F){const A=r.attributes,K=y.attributes;let G=0;const J=U.getAttributes();for(const q in J)if(J[q].location>=0){const Q=A[q];let se=K[q];if(se===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(se=M.instanceColor)),Q===void 0||Q.attribute!==se||se&&Q.data!==se.data)return!0;G++}return r.attributesNum!==G||r.index!==F}function v(M,y,U,F){const A={},K=y.attributes;let G=0;const J=U.getAttributes();for(const q in J)if(J[q].location>=0){let Q=K[q];Q===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor));const se={};se.attribute=Q,Q&&Q.data&&(se.data=Q.data),A[q]=se,G++}r.attributes=A,r.attributesNum=G,r.index=F}function _(){const M=r.newAttributes;for(let y=0,U=M.length;y<U;y++)M[y]=0}function d(M){f(M,0)}function f(M,y){const U=r.newAttributes,F=r.enabledAttributes,A=r.attributeDivisors;U[M]=1,F[M]===0&&(i.enableVertexAttribArray(M),F[M]=1),A[M]!==y&&(i.vertexAttribDivisor(M,y),A[M]=y)}function T(){const M=r.newAttributes,y=r.enabledAttributes;for(let U=0,F=y.length;U<F;U++)y[U]!==M[U]&&(i.disableVertexAttribArray(U),y[U]=0)}function g(M,y,U,F,A,K,G){G===!0?i.vertexAttribIPointer(M,y,U,A,K):i.vertexAttribPointer(M,y,U,F,A,K)}function S(M,y,U,F){_();const A=F.attributes,K=U.getAttributes(),G=y.defaultAttributeValues;for(const J in K){const q=K[J];if(q.location>=0){let pe=A[J];if(pe===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor)),pe!==void 0){const Q=pe.normalized,se=pe.itemSize,oe=e.get(pe);if(oe===void 0)continue;const W=oe.buffer,V=oe.type,$=oe.bytesPerElement,de=V===i.INT||V===i.UNSIGNED_INT||pe.gpuType===yo;if(pe.isInterleavedBufferAttribute){const ee=pe.data,te=ee.stride,ye=pe.offset;if(ee.isInstancedInterleavedBuffer){for(let ke=0;ke<q.locationSize;ke++)f(q.location+ke,ee.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ke=0;ke<q.locationSize;ke++)d(q.location+ke);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ke=0;ke<q.locationSize;ke++)g(q.location+ke,se/q.locationSize,V,Q,te*$,(ye+se/q.locationSize*ke)*$,de)}else{if(pe.isInstancedBufferAttribute){for(let ee=0;ee<q.locationSize;ee++)f(q.location+ee,pe.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let ee=0;ee<q.locationSize;ee++)d(q.location+ee);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ee=0;ee<q.locationSize;ee++)g(q.location+ee,se/q.locationSize,V,Q,se*$,se/q.locationSize*ee*$,de)}}else if(G!==void 0){const Q=G[J];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(q.location,Q);break;case 3:i.vertexAttrib3fv(q.location,Q);break;case 4:i.vertexAttrib4fv(q.location,Q);break;default:i.vertexAttrib1fv(q.location,Q)}}}}T()}function O(){L();for(const M in n){const y=n[M];for(const U in y){const F=y[U];for(const A in F)p(F[A].object),delete F[A];delete y[U]}delete n[M]}}function k(M){if(n[M.id]===void 0)return;const y=n[M.id];for(const U in y){const F=y[U];for(const A in F)p(F[A].object),delete F[A];delete y[U]}delete n[M.id]}function P(M){for(const y in n){const U=n[y];if(U[M.id]===void 0)continue;const F=U[M.id];for(const A in F)p(F[A].object),delete F[A];delete U[M.id]}}function L(){b(),o=!0,r!==a&&(r=a,c(r.object))}function b(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:s,reset:L,resetDefaultState:b,dispose:O,releaseStatesOfGeometry:k,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:d,disableUnusedAttributes:T}}function Gp(i,e,t){let n;function a(c){n=c}function r(c,p){i.drawArrays(n,c,p),t.update(p,n,1)}function o(c,p,h){h!==0&&(i.drawArraysInstanced(n,c,p,h),t.update(p,n,h))}function s(c,p,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,p,0,h);let m=0;for(let v=0;v<h;v++)m+=p[v];t.update(m,n,1)}function l(c,p,h,u){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<c.length;v++)o(c[v],p[v],u[v]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,p,0,u,0,h);let v=0;for(let _=0;_<h;_++)v+=p[_]*u[_];t.update(v,n,1)}}this.setMode=a,this.render=r,this.renderInstances=o,this.renderMultiDraw=s,this.renderMultiDrawInstances=l}function Vp(i,e,t,n){let a;function r(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function o(P){return!(P!==Rn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function s(P){const L=P===Oa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==jn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==$n&&!L)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const p=l(c);p!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",p,"instead."),c=p);const h=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),g=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=v>0,k=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:s,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:d,maxAttributes:f,maxVertexUniforms:T,maxVaryings:g,maxFragmentUniforms:S,vertexTextures:O,maxSamples:k}}function Wp(i){const e=this;let t=null,n=0,a=!1,r=!1;const o=new si,s=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const m=h.length!==0||u||n!==0||a;return a=u,n=h.length,m},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=p(h,u,0)},this.setState=function(h,u,m){const v=h.clippingPlanes,_=h.clipIntersection,d=h.clipShadows,f=i.get(h);if(!a||v===null||v.length===0||r&&!d)r?p(null):c();else{const T=r?0:n,g=T*4;let S=f.clippingState||null;l.value=S,S=p(v,u,g,m);for(let O=0;O!==g;++O)S[O]=t[O];f.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(h,u,m,v){const _=h!==null?h.length:0;let d=null;if(_!==0){if(d=l.value,v!==!0||d===null){const f=m+_*4,T=u.matrixWorldInverse;s.getNormalMatrix(T),(d===null||d.length<f)&&(d=new Float32Array(f));for(let g=0,S=m;g!==_;++g,S+=4)o.copy(h[g]).applyMatrix4(T,s),o.normal.toArray(d,S),d[S+3]=o.constant}l.value=d,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,d}}function qp(i){let e=new WeakMap;function t(o,s){return s===Us?o.mapping=sa:s===Ns&&(o.mapping=oa),o}function n(o){if(o&&o.isTexture){const s=o.mapping;if(s===Us||s===Ns)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new tu(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",a),t(c.texture,o.mapping)}else return null}}return o}function a(o){const s=o.target;s.removeEventListener("dispose",a);const l=e.get(s);l!==void 0&&(e.delete(s),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class Jc extends Yc{constructor(e=-1,t=1,n=1,a=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=a,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,a,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=a,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let r=n-e,o=n+e,s=a+t,l=a-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,s-=p*this.view.offsetY,l=s-p*this.view.height}this.projectionMatrix.makeOrthographic(r,o,s,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Qi=4,fl=[.125,.215,.35,.446,.526,.582],bi=20,rs=new Jc,pl=new it;let ss=null,os=0,ls=0,cs=!1;const Si=(1+Math.sqrt(5))/2,Yi=1/Si,ml=[new D(-Si,Yi,0),new D(Si,Yi,0),new D(-Yi,0,Si),new D(Yi,0,Si),new D(0,Si,-Yi),new D(0,Si,Yi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class gl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,a=100){ss=this._renderer.getRenderTarget(),os=this._renderer.getActiveCubeFace(),ls=this._renderer.getActiveMipmapLevel(),cs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,a,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_l(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ss,os,ls),this._renderer.xr.enabled=cs,e.scissorTest=!1,cr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===sa||e.mapping===oa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ss=this._renderer.getRenderTarget(),os=this._renderer.getActiveCubeFace(),ls=this._renderer.getActiveMipmapLevel(),cs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:Oa,format:Rn,colorSpace:ha,depthBuffer:!1},a=vl(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vl(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Xp(r)),this._blurMaterial=$p(r,e,t)}return a}_compileMaterial(e){const t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,rs)}_sceneToCubeUV(e,t,n,a){const s=new Sn(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],p=this._renderer,h=p.autoClear,u=p.toneMapping;p.getClearColor(pl),p.toneMapping=hi,p.autoClear=!1;const m=new qc({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),v=new Je(new fa,m);let _=!1;const d=e.background;d?d.isColor&&(m.color.copy(d),e.background=null,_=!0):(m.color.copy(pl),_=!0);for(let f=0;f<6;f++){const T=f%3;T===0?(s.up.set(0,l[f],0),s.lookAt(c[f],0,0)):T===1?(s.up.set(0,0,l[f]),s.lookAt(0,c[f],0)):(s.up.set(0,l[f],0),s.lookAt(0,0,c[f]));const g=this._cubeSize;cr(a,T*g,f>2?g:0,g,g),p.setRenderTarget(a),_&&p.render(v,s),p.render(e,s)}v.geometry.dispose(),v.material.dispose(),p.toneMapping=u,p.autoClear=h,e.background=d}_textureToCubeUV(e,t){const n=this._renderer,a=e.mapping===sa||e.mapping===oa;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=_l()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yl());const r=a?this._cubemapMaterial:this._equirectMaterial,o=new Je(this._lodPlanes[0],r),s=r.uniforms;s.envMap.value=e;const l=this._cubeSize;cr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,rs)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let r=1;r<a;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),s=ml[(a-r-1)%ml.length];this._blur(e,r-1,r,o,s)}t.autoClear=n}_blur(e,t,n,a,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,a,"latitudinal",r),this._halfBlur(o,e,n,n,a,"longitudinal",r)}_halfBlur(e,t,n,a,r,o,s){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const p=3,h=new Je(this._lodPlanes[a],c),u=c.uniforms,m=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*bi-1),_=r/v,d=isFinite(r)?1+Math.floor(p*_):bi;d>bi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${bi}`);const f=[];let T=0;for(let P=0;P<bi;++P){const L=P/_,b=Math.exp(-L*L/2);f.push(b),P===0?T+=b:P<d&&(T+=2*b)}for(let P=0;P<f.length;P++)f[P]=f[P]/T;u.envMap.value=e.texture,u.samples.value=d,u.weights.value=f,u.latitudinal.value=o==="latitudinal",s&&(u.poleAxis.value=s);const{_lodMax:g}=this;u.dTheta.value=v,u.mipInt.value=g-n;const S=this._sizeLods[a],O=3*S*(a>g-Qi?a-g+Qi:0),k=4*(this._cubeSize-S);cr(t,O,k,3*S,2*S),l.setRenderTarget(t),l.render(h,rs)}}function Xp(i){const e=[],t=[],n=[];let a=i;const r=i-Qi+1+fl.length;for(let o=0;o<r;o++){const s=Math.pow(2,a);t.push(s);let l=1/s;o>i-Qi?l=fl[o-i+Qi-1]:o===0&&(l=0),n.push(l);const c=1/(s-2),p=-c,h=1+c,u=[p,p,h,p,h,h,p,p,h,h,p,h],m=6,v=6,_=3,d=2,f=1,T=new Float32Array(_*v*m),g=new Float32Array(d*v*m),S=new Float32Array(f*v*m);for(let k=0;k<m;k++){const P=k%3*2/3-1,L=k>2?0:-1,b=[P,L,0,P+2/3,L,0,P+2/3,L+1,0,P,L,0,P+2/3,L+1,0,P,L+1,0];T.set(b,_*v*k),g.set(u,d*v*k);const M=[k,k,k,k,k,k];S.set(M,f*v*k)}const O=new mn;O.setAttribute("position",new kn(T,_)),O.setAttribute("uv",new kn(g,d)),O.setAttribute("faceIndex",new kn(S,f)),e.push(O),a>Qi&&a--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function vl(i,e,t){const n=new Ci(i,e,t);return n.texture.mapping=Pr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cr(i,e,t,n,a){i.viewport.set(e,t,n,a),i.scissor.set(e,t,n,a)}function $p(i,e,t){const n=new Float32Array(bi),a=new D(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Ao(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function yl(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ao(),fragmentShader:`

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
		`,blending:di,depthTest:!1,depthWrite:!1})}function _l(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ao(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:di,depthTest:!1,depthWrite:!1})}function Ao(){return`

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
	`}function Kp(i){let e=new WeakMap,t=null;function n(s){if(s&&s.isTexture){const l=s.mapping,c=l===Us||l===Ns,p=l===sa||l===oa;if(c||p){let h=e.get(s);const u=h!==void 0?h.texture.pmremVersion:0;if(s.isRenderTargetTexture&&s.pmremVersion!==u)return t===null&&(t=new gl(i)),h=c?t.fromEquirectangular(s,h):t.fromCubemap(s,h),h.texture.pmremVersion=s.pmremVersion,e.set(s,h),h.texture;if(h!==void 0)return h.texture;{const m=s.image;return c&&m&&m.height>0||p&&m&&a(m)?(t===null&&(t=new gl(i)),h=c?t.fromEquirectangular(s):t.fromCubemap(s),h.texture.pmremVersion=s.pmremVersion,e.set(s,h),s.addEventListener("dispose",r),h.texture):null}}}return s}function a(s){let l=0;const c=6;for(let p=0;p<c;p++)s[p]!==void 0&&l++;return l===c}function r(s){const l=s.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Yp(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let a;switch(n){case"WEBGL_depth_texture":a=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=i.getExtension(n)}return e[n]=a,a}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const a=t(n);return a===null&&Ta("THREE.WebGLRenderer: "+n+" extension not supported."),a}}}function jp(i,e,t,n){const a={},r=new WeakMap;function o(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const v in u.attributes)e.remove(u.attributes[v]);for(const v in u.morphAttributes){const _=u.morphAttributes[v];for(let d=0,f=_.length;d<f;d++)e.remove(_[d])}u.removeEventListener("dispose",o),delete a[u.id];const m=r.get(u);m&&(e.remove(m),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function s(h,u){return a[u.id]===!0||(u.addEventListener("dispose",o),a[u.id]=!0,t.memory.geometries++),u}function l(h){const u=h.attributes;for(const v in u)e.update(u[v],i.ARRAY_BUFFER);const m=h.morphAttributes;for(const v in m){const _=m[v];for(let d=0,f=_.length;d<f;d++)e.update(_[d],i.ARRAY_BUFFER)}}function c(h){const u=[],m=h.index,v=h.attributes.position;let _=0;if(m!==null){const T=m.array;_=m.version;for(let g=0,S=T.length;g<S;g+=3){const O=T[g+0],k=T[g+1],P=T[g+2];u.push(O,k,k,P,P,O)}}else if(v!==void 0){const T=v.array;_=v.version;for(let g=0,S=T.length/3-1;g<S;g+=3){const O=g+0,k=g+1,P=g+2;u.push(O,k,k,P,P,O)}}else return;const d=new(Hc(u)?$c:Xc)(u,1);d.version=_;const f=r.get(h);f&&e.remove(f),r.set(h,d)}function p(h){const u=r.get(h);if(u){const m=h.index;m!==null&&u.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:s,update:l,getWireframeAttribute:p}}function Zp(i,e,t){let n;function a(u){n=u}let r,o;function s(u){r=u.type,o=u.bytesPerElement}function l(u,m){i.drawElements(n,m,r,u*o),t.update(m,n,1)}function c(u,m,v){v!==0&&(i.drawElementsInstanced(n,m,r,u*o,v),t.update(m,n,v))}function p(u,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,u,0,v);let d=0;for(let f=0;f<v;f++)d+=m[f];t.update(d,n,1)}function h(u,m,v,_){if(v===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<u.length;f++)c(u[f]/o,m[f],_[f]);else{d.multiDrawElementsInstancedWEBGL(n,m,0,r,u,0,_,0,v);let f=0;for(let T=0;T<v;T++)f+=m[T]*_[T];t.update(f,n,1)}}this.setMode=a,this.setIndex=s,this.render=l,this.renderInstances=c,this.renderMultiDraw=p,this.renderMultiDrawInstances=h}function Jp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,s){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=s*(r/3);break;case i.LINES:t.lines+=s*(r/2);break;case i.LINE_STRIP:t.lines+=s*(r-1);break;case i.LINE_LOOP:t.lines+=s*r;break;case i.POINTS:t.points+=s*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:n}}function Qp(i,e,t){const n=new WeakMap,a=new Pt;function r(o,s,l){const c=o.morphTargetInfluences,p=s.morphAttributes.position||s.morphAttributes.normal||s.morphAttributes.color,h=p!==void 0?p.length:0;let u=n.get(s);if(u===void 0||u.count!==h){let M=function(){L.dispose(),n.delete(s),s.removeEventListener("dispose",M)};var m=M;u!==void 0&&u.texture.dispose();const v=s.morphAttributes.position!==void 0,_=s.morphAttributes.normal!==void 0,d=s.morphAttributes.color!==void 0,f=s.morphAttributes.position||[],T=s.morphAttributes.normal||[],g=s.morphAttributes.color||[];let S=0;v===!0&&(S=1),_===!0&&(S=2),d===!0&&(S=3);let O=s.attributes.position.count*S,k=1;O>e.maxTextureSize&&(k=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const P=new Float32Array(O*k*4*h),L=new Vc(P,O,k,h);L.type=$n,L.needsUpdate=!0;const b=S*4;for(let y=0;y<h;y++){const U=f[y],F=T[y],A=g[y],K=O*k*4*y;for(let G=0;G<U.count;G++){const J=G*b;v===!0&&(a.fromBufferAttribute(U,G),P[K+J+0]=a.x,P[K+J+1]=a.y,P[K+J+2]=a.z,P[K+J+3]=0),_===!0&&(a.fromBufferAttribute(F,G),P[K+J+4]=a.x,P[K+J+5]=a.y,P[K+J+6]=a.z,P[K+J+7]=0),d===!0&&(a.fromBufferAttribute(A,G),P[K+J+8]=a.x,P[K+J+9]=a.y,P[K+J+10]=a.z,P[K+J+11]=A.itemSize===4?a.w:1)}}u={count:h,texture:L,size:new Ve(O,k)},n.set(s,u),s.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let v=0;for(let d=0;d<c.length;d++)v+=c[d];const _=s.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function em(i,e,t,n){let a=new WeakMap;function r(l){const c=n.render.frame,p=l.geometry,h=e.get(l,p);if(a.get(h)!==c&&(e.update(h),a.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",s)===!1&&l.addEventListener("dispose",s),a.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;a.get(u)!==c&&(u.update(),a.set(u,c))}return h}function o(){a=new WeakMap}function s(l){const c=l.target;c.removeEventListener("dispose",s),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}class Qc extends ln{constructor(e,t,n,a,r,o,s,l,c,p=ia){if(p!==ia&&p!==ca)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&p===ia&&(n=Ai),n===void 0&&p===ca&&(n=la),super(null,a,r,o,s,l,p,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=s!==void 0?s:Pn,this.minFilter=l!==void 0?l:Pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const ed=new ln,xl=new Qc(1,1),td=new Vc,nd=new Bh,id=new jc,Sl=[],Ml=[],bl=new Float32Array(16),El=new Float32Array(9),Tl=new Float32Array(4);function pa(i,e,t){const n=i[0];if(n<=0||n>0)return i;const a=e*t;let r=Sl[a];if(r===void 0&&(r=new Float32Array(a),Sl[a]=r),e!==0){n.toArray(r,0);for(let o=1,s=0;o!==e;++o)s+=t,i[o].toArray(r,s)}return r}function Ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function kr(i,e){let t=Ml[e];t===void 0&&(t=new Int32Array(e),Ml[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function tm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function nm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function im(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ht(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function am(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function rm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;Tl.set(n),i.uniformMatrix2fv(this.addr,!1,Tl),Gt(t,n)}}function sm(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;El.set(n),i.uniformMatrix3fv(this.addr,!1,El),Gt(t,n)}}function om(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Ht(t,n))return;bl.set(n),i.uniformMatrix4fv(this.addr,!1,bl),Gt(t,n)}}function lm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function cm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function dm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function hm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function um(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function fm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ht(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function pm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ht(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function mm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ht(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function gm(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a);let r;this.type===i.SAMPLER_2D_SHADOW?(xl.compareFunction=Bc,r=xl):r=ed,t.setTexture2D(e||r,a)}function vm(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture3D(e||nd,a)}function ym(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTextureCube(e||id,a)}function _m(i,e,t){const n=this.cache,a=t.allocateTextureUnit();n[0]!==a&&(i.uniform1i(this.addr,a),n[0]=a),t.setTexture2DArray(e||td,a)}function xm(i){switch(i){case 5126:return tm;case 35664:return nm;case 35665:return im;case 35666:return am;case 35674:return rm;case 35675:return sm;case 35676:return om;case 5124:case 35670:return lm;case 35667:case 35671:return cm;case 35668:case 35672:return dm;case 35669:case 35673:return hm;case 5125:return um;case 36294:return fm;case 36295:return pm;case 36296:return mm;case 35678:case 36198:case 36298:case 36306:case 35682:return gm;case 35679:case 36299:case 36307:return vm;case 35680:case 36300:case 36308:case 36293:return ym;case 36289:case 36303:case 36311:case 36292:return _m}}function Sm(i,e){i.uniform1fv(this.addr,e)}function Mm(i,e){const t=pa(e,this.size,2);i.uniform2fv(this.addr,t)}function bm(i,e){const t=pa(e,this.size,3);i.uniform3fv(this.addr,t)}function Em(i,e){const t=pa(e,this.size,4);i.uniform4fv(this.addr,t)}function Tm(i,e){const t=pa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function wm(i,e){const t=pa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Am(i,e){const t=pa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Cm(i,e){i.uniform1iv(this.addr,e)}function Rm(i,e){i.uniform2iv(this.addr,e)}function Pm(i,e){i.uniform3iv(this.addr,e)}function Lm(i,e){i.uniform4iv(this.addr,e)}function Dm(i,e){i.uniform1uiv(this.addr,e)}function Im(i,e){i.uniform2uiv(this.addr,e)}function km(i,e){i.uniform3uiv(this.addr,e)}function Um(i,e){i.uniform4uiv(this.addr,e)}function Nm(i,e,t){const n=this.cache,a=e.length,r=kr(t,a);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==a;++o)t.setTexture2D(e[o]||ed,r[o])}function Fm(i,e,t){const n=this.cache,a=e.length,r=kr(t,a);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==a;++o)t.setTexture3D(e[o]||nd,r[o])}function Om(i,e,t){const n=this.cache,a=e.length,r=kr(t,a);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==a;++o)t.setTextureCube(e[o]||id,r[o])}function Bm(i,e,t){const n=this.cache,a=e.length,r=kr(t,a);Ht(n,r)||(i.uniform1iv(this.addr,r),Gt(n,r));for(let o=0;o!==a;++o)t.setTexture2DArray(e[o]||td,r[o])}function zm(i){switch(i){case 5126:return Sm;case 35664:return Mm;case 35665:return bm;case 35666:return Em;case 35674:return Tm;case 35675:return wm;case 35676:return Am;case 5124:case 35670:return Cm;case 35667:case 35671:return Rm;case 35668:case 35672:return Pm;case 35669:case 35673:return Lm;case 5125:return Dm;case 36294:return Im;case 36295:return km;case 36296:return Um;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return Bm}}class Hm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=xm(t.type)}}class Gm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zm(t.type)}}class Vm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const a=this.seq;for(let r=0,o=a.length;r!==o;++r){const s=a[r];s.setValue(e,t[s.id],n)}}}const ds=/(\w+)(\])?(\[|\.)?/g;function wl(i,e){i.seq.push(e),i.map[e.id]=e}function Wm(i,e,t){const n=i.name,a=n.length;for(ds.lastIndex=0;;){const r=ds.exec(n),o=ds.lastIndex;let s=r[1];const l=r[2]==="]",c=r[3];if(l&&(s=s|0),c===void 0||c==="["&&o+2===a){wl(t,c===void 0?new Hm(s,i,e):new Gm(s,i,e));break}else{let h=t.map[s];h===void 0&&(h=new Vm(s),wl(t,h)),t=h}}}class Sr{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const r=e.getActiveUniform(t,a),o=e.getUniformLocation(t,r.name);Wm(r,o,this)}}setValue(e,t,n,a){const r=this.map[t];r!==void 0&&r.setValue(e,n,a)}setOptional(e,t,n){const a=t[n];a!==void 0&&this.setValue(e,n,a)}static upload(e,t,n,a){for(let r=0,o=t.length;r!==o;++r){const s=t[r],l=n[s.id];l.needsUpdate!==!1&&s.setValue(e,l.value,a)}}static seqWithValue(e,t){const n=[];for(let a=0,r=e.length;a!==r;++a){const o=e[a];o.id in t&&n.push(o)}return n}}function Al(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const qm=37297;let Xm=0;function $m(i,e){const t=i.split(`
`),n=[],a=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=a;o<r;o++){const s=o+1;n.push(`${s===e?">":" "} ${s}: ${t[o]}`)}return n.join(`
`)}const Cl=new at;function Km(i){pt._getMatrix(Cl,pt.workingColorSpace,i);const e=`mat3( ${Cl.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case Lr:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rl(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),a=i.getShaderInfoLog(e).trim();if(n&&a==="")return"";const r=/ERROR: 0:(\d+)/.exec(a);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+$m(i.getShaderSource(e),o)}else return a}function Ym(i,e){const t=Km(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function jm(i,e){let t;switch(e){case Jd:t="Linear";break;case Qd:t="Reinhard";break;case eh:t="Cineon";break;case wc:t="ACESFilmic";break;case nh:t="AgX";break;case ih:t="Neutral";break;case th:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const dr=new D;function Zm(){pt.getLuminanceCoefficients(dr);const i=dr.x.toFixed(4),e=dr.y.toFixed(4),t=dr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Jm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function Qm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function eg(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){const r=i.getActiveAttrib(e,a),o=r.name;let s=1;r.type===i.FLOAT_MAT2&&(s=2),r.type===i.FLOAT_MAT3&&(s=3),r.type===i.FLOAT_MAT4&&(s=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:s}}return t}function wa(i){return i!==""}function Pl(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ll(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const tg=/^[ \t]*#include +<([\w\d./]+)>/gm;function uo(i){return i.replace(tg,ig)}const ng=new Map;function ig(i,e){let t=rt[e];if(t===void 0){const n=ng.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return uo(t)}const ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dl(i){return i.replace(ag,rg)}function rg(i,e,t,n){let a="";for(let r=parseInt(e);r<parseInt(t);r++)a+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return a}function Il(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function sg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ec?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function og(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case sa:case oa:e="ENVMAP_TYPE_CUBE";break;case Pr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function lg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case oa:e="ENVMAP_MODE_REFRACTION";break}return e}function cg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Tc:e="ENVMAP_BLENDING_MULTIPLY";break;case jd:e="ENVMAP_BLENDING_MIX";break;case Zd:e="ENVMAP_BLENDING_ADD";break}return e}function dg(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function hg(i,e,t,n){const a=i.getContext(),r=t.defines;let o=t.vertexShader,s=t.fragmentShader;const l=sg(t),c=og(t),p=lg(t),h=cg(t),u=dg(t),m=Jm(t),v=Qm(r),_=a.createProgram();let d,f,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(wa).join(`
`),d.length>0&&(d+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(wa).join(`
`),f.length>0&&(f+=`
`)):(d=[Il(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),f=[Il(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+p:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?rt.tonemapping_pars_fragment:"",t.toneMapping!==hi?jm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,Ym("linearToOutputTexel",t.outputColorSpace),Zm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wa).join(`
`)),o=uo(o),o=Pl(o,t),o=Ll(o,t),s=uo(s),s=Pl(s,t),s=Ll(s,t),o=Dl(o),s=Dl(s),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,d=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,f=["#define varying in",t.glslVersion===qo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const g=T+d+o,S=T+f+s,O=Al(a,a.VERTEX_SHADER,g),k=Al(a,a.FRAGMENT_SHADER,S);a.attachShader(_,O),a.attachShader(_,k),t.index0AttributeName!==void 0?a.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(_,0,"position"),a.linkProgram(_);function P(y){if(i.debug.checkShaderErrors){const U=a.getProgramInfoLog(_).trim(),F=a.getShaderInfoLog(O).trim(),A=a.getShaderInfoLog(k).trim();let K=!0,G=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,_,O,k);else{const J=Rl(a,O,"vertex"),q=Rl(a,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+U+`
`+J+`
`+q)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(F===""||A==="")&&(G=!1);G&&(y.diagnostics={runnable:K,programLog:U,vertexShader:{log:F,prefix:d},fragmentShader:{log:A,prefix:f}})}a.deleteShader(O),a.deleteShader(k),L=new Sr(a,_),b=eg(a,_)}let L;this.getUniforms=function(){return L===void 0&&P(this),L};let b;this.getAttributes=function(){return b===void 0&&P(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=a.getProgramParameter(_,qm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=O,this.fragmentShader=k,this}let ug=0;class fg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,a=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(a)===!1&&(o.add(a),a.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new pg(e),t.set(e,n)),n}}class pg{constructor(e){this.id=ug++,this.code=e,this.usedTimes=0}}function mg(i,e,t,n,a,r,o){const s=new To,l=new fg,c=new Set,p=[],h=a.logarithmicDepthBuffer,u=a.vertexTextures;let m=a.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function d(b,M,y,U,F){const A=U.fog,K=F.geometry,G=b.isMeshStandardMaterial?U.environment:null,J=(b.isMeshStandardMaterial?t:e).get(b.envMap||G),q=J&&J.mapping===Pr?J.image.height:null,pe=v[b.type];b.precision!==null&&(m=a.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const Q=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,se=Q!==void 0?Q.length:0;let oe=0;K.morphAttributes.position!==void 0&&(oe=1),K.morphAttributes.normal!==void 0&&(oe=2),K.morphAttributes.color!==void 0&&(oe=3);let W,V,$,de;if(pe){const et=Dn[pe];W=et.vertexShader,V=et.fragmentShader}else W=b.vertexShader,V=b.fragmentShader,l.update(b),$=l.getVertexShaderID(b),de=l.getFragmentShaderID(b);const ee=i.getRenderTarget(),te=i.state.buffers.depth.getReversed(),ye=F.isInstancedMesh===!0,ke=F.isBatchedMesh===!0,We=!!b.map,Ue=!!b.matcap,Fe=!!J,C=!!b.aoMap,Te=!!b.lightMap,me=!!b.bumpMap,xe=!!b.normalMap,ue=!!b.displacementMap,qe=!!b.emissiveMap,Se=!!b.metalnessMap,w=!!b.roughnessMap,x=b.anisotropy>0,N=b.clearcoat>0,Y=b.dispersion>0,re=b.iridescence>0,ie=b.sheen>0,Ie=b.transmission>0,he=x&&!!b.anisotropyMap,Me=N&&!!b.clearcoatMap,tt=N&&!!b.clearcoatNormalMap,fe=N&&!!b.clearcoatRoughnessMap,Ce=re&&!!b.iridescenceMap,Be=re&&!!b.iridescenceThicknessMap,He=ie&&!!b.sheenColorMap,we=ie&&!!b.sheenRoughnessMap,ne=!!b.specularMap,H=!!b.specularColorMap,R=!!b.specularIntensityMap,I=Ie&&!!b.transmissionMap,ce=Ie&&!!b.thicknessMap,X=!!b.gradientMap,ae=!!b.alphaMap,_e=b.alphaTest>0,ve=!!b.alphaHash,Xe=!!b.extensions;let ot=hi;b.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ot=i.toneMapping);const ut={shaderID:pe,shaderType:b.type,shaderName:b.name,vertexShader:W,fragmentShader:V,defines:b.defines,customVertexShaderID:$,customFragmentShaderID:de,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:ke,batchingColor:ke&&F._colorsTexture!==null,instancing:ye,instancingColor:ye&&F.instanceColor!==null,instancingMorph:ye&&F.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ee===null?i.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:ha,alphaToCoverage:!!b.alphaToCoverage,map:We,matcap:Ue,envMap:Fe,envMapMode:Fe&&J.mapping,envMapCubeUVHeight:q,aoMap:C,lightMap:Te,bumpMap:me,normalMap:xe,displacementMap:u&&ue,emissiveMap:qe,normalMapObjectSpace:xe&&b.normalMapType===oh,normalMapTangentSpace:xe&&b.normalMapType===Oc,metalnessMap:Se,roughnessMap:w,anisotropy:x,anisotropyMap:he,clearcoat:N,clearcoatMap:Me,clearcoatNormalMap:tt,clearcoatRoughnessMap:fe,dispersion:Y,iridescence:re,iridescenceMap:Ce,iridescenceThicknessMap:Be,sheen:ie,sheenColorMap:He,sheenRoughnessMap:we,specularMap:ne,specularColorMap:H,specularIntensityMap:R,transmission:Ie,transmissionMap:I,thicknessMap:ce,gradientMap:X,opaque:b.transparent===!1&&b.blending===na&&b.alphaToCoverage===!1,alphaMap:ae,alphaTest:_e,alphaHash:ve,combine:b.combine,mapUv:We&&_(b.map.channel),aoMapUv:C&&_(b.aoMap.channel),lightMapUv:Te&&_(b.lightMap.channel),bumpMapUv:me&&_(b.bumpMap.channel),normalMapUv:xe&&_(b.normalMap.channel),displacementMapUv:ue&&_(b.displacementMap.channel),emissiveMapUv:qe&&_(b.emissiveMap.channel),metalnessMapUv:Se&&_(b.metalnessMap.channel),roughnessMapUv:w&&_(b.roughnessMap.channel),anisotropyMapUv:he&&_(b.anisotropyMap.channel),clearcoatMapUv:Me&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:tt&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:fe&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:He&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:we&&_(b.sheenRoughnessMap.channel),specularMapUv:ne&&_(b.specularMap.channel),specularColorMapUv:H&&_(b.specularColorMap.channel),specularIntensityMapUv:R&&_(b.specularIntensityMap.channel),transmissionMapUv:I&&_(b.transmissionMap.channel),thicknessMapUv:ce&&_(b.thicknessMap.channel),alphaMapUv:ae&&_(b.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(xe||x),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!K.attributes.uv&&(We||ae),fog:!!A,useFog:b.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:te,skinning:F.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:oe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&y.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:We&&b.map.isVideoTexture===!0&&pt.getTransfer(b.map.colorSpace)===yt,decodeVideoTextureEmissive:qe&&b.emissiveMap.isVideoTexture===!0&&pt.getTransfer(b.emissiveMap.colorSpace)===yt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===An,flipSided:b.side===on,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Xe&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&b.extensions.multiDraw===!0||ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function f(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const y in b.defines)M.push(y),M.push(b.defines[y]);return b.isRawShaderMaterial===!1&&(T(M,b),g(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function T(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function g(b,M){s.disableAll(),M.supportsVertexTextures&&s.enable(0),M.instancing&&s.enable(1),M.instancingColor&&s.enable(2),M.instancingMorph&&s.enable(3),M.matcap&&s.enable(4),M.envMap&&s.enable(5),M.normalMapObjectSpace&&s.enable(6),M.normalMapTangentSpace&&s.enable(7),M.clearcoat&&s.enable(8),M.iridescence&&s.enable(9),M.alphaTest&&s.enable(10),M.vertexColors&&s.enable(11),M.vertexAlphas&&s.enable(12),M.vertexUv1s&&s.enable(13),M.vertexUv2s&&s.enable(14),M.vertexUv3s&&s.enable(15),M.vertexTangents&&s.enable(16),M.anisotropy&&s.enable(17),M.alphaHash&&s.enable(18),M.batching&&s.enable(19),M.dispersion&&s.enable(20),M.batchingColor&&s.enable(21),b.push(s.mask),s.disableAll(),M.fog&&s.enable(0),M.useFog&&s.enable(1),M.flatShading&&s.enable(2),M.logarithmicDepthBuffer&&s.enable(3),M.reverseDepthBuffer&&s.enable(4),M.skinning&&s.enable(5),M.morphTargets&&s.enable(6),M.morphNormals&&s.enable(7),M.morphColors&&s.enable(8),M.premultipliedAlpha&&s.enable(9),M.shadowMapEnabled&&s.enable(10),M.doubleSided&&s.enable(11),M.flipSided&&s.enable(12),M.useDepthPacking&&s.enable(13),M.dithering&&s.enable(14),M.transmission&&s.enable(15),M.sheen&&s.enable(16),M.opaque&&s.enable(17),M.pointsUvs&&s.enable(18),M.decodeVideoTexture&&s.enable(19),M.decodeVideoTextureEmissive&&s.enable(20),M.alphaToCoverage&&s.enable(21),b.push(s.mask)}function S(b){const M=v[b.type];let y;if(M){const U=Dn[M];y=Zh.clone(U.uniforms)}else y=b.uniforms;return y}function O(b,M){let y;for(let U=0,F=p.length;U<F;U++){const A=p[U];if(A.cacheKey===M){y=A,++y.usedTimes;break}}return y===void 0&&(y=new hg(i,M,b,r),p.push(y)),y}function k(b){if(--b.usedTimes===0){const M=p.indexOf(b);p[M]=p[p.length-1],p.pop(),b.destroy()}}function P(b){l.remove(b)}function L(){l.dispose()}return{getParameters:d,getProgramCacheKey:f,getUniforms:S,acquireProgram:O,releaseProgram:k,releaseShaderCache:P,programs:p,dispose:L}}function gg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let s=i.get(o);return s===void 0&&(s={},i.set(o,s)),s}function n(o){i.delete(o)}function a(o,s,l){i.get(o)[s]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:a,dispose:r}}function vg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function kl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ul(){const i=[];let e=0;const t=[],n=[],a=[];function r(){e=0,t.length=0,n.length=0,a.length=0}function o(h,u,m,v,_,d){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:u,material:m,groupOrder:v,renderOrder:h.renderOrder,z:_,group:d},i[e]=f):(f.id=h.id,f.object=h,f.geometry=u,f.material=m,f.groupOrder=v,f.renderOrder=h.renderOrder,f.z=_,f.group=d),e++,f}function s(h,u,m,v,_,d){const f=o(h,u,m,v,_,d);m.transmission>0?n.push(f):m.transparent===!0?a.push(f):t.push(f)}function l(h,u,m,v,_,d){const f=o(h,u,m,v,_,d);m.transmission>0?n.unshift(f):m.transparent===!0?a.unshift(f):t.unshift(f)}function c(h,u){t.length>1&&t.sort(h||vg),n.length>1&&n.sort(u||kl),a.length>1&&a.sort(u||kl)}function p(){for(let h=e,u=i.length;h<u;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:a,init:r,push:s,unshift:l,finish:p,sort:c}}function yg(){let i=new WeakMap;function e(n,a){const r=i.get(n);let o;return r===void 0?(o=new Ul,i.set(n,[o])):a>=r.length?(o=new Ul,r.push(o)):o=r[a],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function _g(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new it};break;case"SpotLight":t={position:new D,direction:new D,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function xg(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Sg=0;function Mg(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function bg(i){const e=new _g,t=xg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const a=new D,r=new Et,o=new Et;function s(c){let p=0,h=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,v=0,_=0,d=0,f=0,T=0,g=0,S=0,O=0,k=0,P=0;c.sort(Mg);for(let b=0,M=c.length;b<M;b++){const y=c[b],U=y.color,F=y.intensity,A=y.distance,K=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)p+=U.r*F,h+=U.g*F,u+=U.b*F;else if(y.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(y.sh.coefficients[G],F);P++}else if(y.isDirectionalLight){const G=e.get(y);if(G.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const J=y.shadow,q=t.get(y);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,n.directionalShadow[m]=q,n.directionalShadowMap[m]=K,n.directionalShadowMatrix[m]=y.shadow.matrix,T++}n.directional[m]=G,m++}else if(y.isSpotLight){const G=e.get(y);G.position.setFromMatrixPosition(y.matrixWorld),G.color.copy(U).multiplyScalar(F),G.distance=A,G.coneCos=Math.cos(y.angle),G.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),G.decay=y.decay,n.spot[_]=G;const J=y.shadow;if(y.map&&(n.spotLightMap[O]=y.map,O++,J.updateMatrices(y),y.castShadow&&k++),n.spotLightMatrix[_]=J.matrix,y.castShadow){const q=t.get(y);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=K,S++}_++}else if(y.isRectAreaLight){const G=e.get(y);G.color.copy(U).multiplyScalar(F),G.halfWidth.set(y.width*.5,0,0),G.halfHeight.set(0,y.height*.5,0),n.rectArea[d]=G,d++}else if(y.isPointLight){const G=e.get(y);if(G.color.copy(y.color).multiplyScalar(y.intensity),G.distance=y.distance,G.decay=y.decay,y.castShadow){const J=y.shadow,q=t.get(y);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,q.shadowCameraNear=J.camera.near,q.shadowCameraFar=J.camera.far,n.pointShadow[v]=q,n.pointShadowMap[v]=K,n.pointShadowMatrix[v]=y.shadow.matrix,g++}n.point[v]=G,v++}else if(y.isHemisphereLight){const G=e.get(y);G.skyColor.copy(y.color).multiplyScalar(F),G.groundColor.copy(y.groundColor).multiplyScalar(F),n.hemi[f]=G,f++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Le.LTC_FLOAT_1,n.rectAreaLTC2=Le.LTC_FLOAT_2):(n.rectAreaLTC1=Le.LTC_HALF_1,n.rectAreaLTC2=Le.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=h,n.ambient[2]=u;const L=n.hash;(L.directionalLength!==m||L.pointLength!==v||L.spotLength!==_||L.rectAreaLength!==d||L.hemiLength!==f||L.numDirectionalShadows!==T||L.numPointShadows!==g||L.numSpotShadows!==S||L.numSpotMaps!==O||L.numLightProbes!==P)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=d,n.point.length=v,n.hemi.length=f,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=g,n.pointShadowMap.length=g,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=g,n.spotLightMatrix.length=S+O-k,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=P,L.directionalLength=m,L.pointLength=v,L.spotLength=_,L.rectAreaLength=d,L.hemiLength=f,L.numDirectionalShadows=T,L.numPointShadows=g,L.numSpotShadows=S,L.numSpotMaps=O,L.numLightProbes=P,n.version=Sg++)}function l(c,p){let h=0,u=0,m=0,v=0,_=0;const d=p.matrixWorldInverse;for(let f=0,T=c.length;f<T;f++){const g=c[f];if(g.isDirectionalLight){const S=n.directional[h];S.direction.setFromMatrixPosition(g.matrixWorld),a.setFromMatrixPosition(g.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(d),h++}else if(g.isSpotLight){const S=n.spot[m];S.position.setFromMatrixPosition(g.matrixWorld),S.position.applyMatrix4(d),S.direction.setFromMatrixPosition(g.matrixWorld),a.setFromMatrixPosition(g.target.matrixWorld),S.direction.sub(a),S.direction.transformDirection(d),m++}else if(g.isRectAreaLight){const S=n.rectArea[v];S.position.setFromMatrixPosition(g.matrixWorld),S.position.applyMatrix4(d),o.identity(),r.copy(g.matrixWorld),r.premultiply(d),o.extractRotation(r),S.halfWidth.set(g.width*.5,0,0),S.halfHeight.set(0,g.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(g.isPointLight){const S=n.point[u];S.position.setFromMatrixPosition(g.matrixWorld),S.position.applyMatrix4(d),u++}else if(g.isHemisphereLight){const S=n.hemi[_];S.direction.setFromMatrixPosition(g.matrixWorld),S.direction.transformDirection(d),_++}}}return{setup:s,setupView:l,state:n}}function Nl(i){const e=new bg(i),t=[],n=[];function a(p){c.camera=p,t.length=0,n.length=0}function r(p){t.push(p)}function o(p){n.push(p)}function s(){e.setup(t)}function l(p){e.setupView(t,p)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:s,setupLightsView:l,pushLight:r,pushShadow:o}}function Eg(i){let e=new WeakMap;function t(a,r=0){const o=e.get(a);let s;return o===void 0?(s=new Nl(i),e.set(a,[s])):r>=o.length?(s=new Nl(i),o.push(s)):s=o[r],s}function n(){e=new WeakMap}return{get:t,dispose:n}}class Tg extends Li{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=rh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class wg extends Li{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cg=`uniform sampler2D shadow_pass;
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
}`;function Rg(i,e,t){let n=new wo;const a=new Ve,r=new Ve,o=new Pt,s=new Tg({depthPacking:sh}),l=new wg,c={},p=t.maxTextureSize,h={[ui]:on,[on]:ui,[An]:An},u=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:Ag,fragmentShader:Cg}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const v=new mn;v.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Je(v,u),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bc;let f=this.type;this.render=function(k,P,L){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||k.length===0)return;const b=i.getRenderTarget(),M=i.getActiveCubeFace(),y=i.getActiveMipmapLevel(),U=i.state;U.setBlending(di),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const F=f!==qn&&this.type===qn,A=f===qn&&this.type!==qn;for(let K=0,G=k.length;K<G;K++){const J=k[K],q=J.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;a.copy(q.mapSize);const pe=q.getFrameExtents();if(a.multiply(pe),r.copy(q.mapSize),(a.x>p||a.y>p)&&(a.x>p&&(r.x=Math.floor(p/pe.x),a.x=r.x*pe.x,q.mapSize.x=r.x),a.y>p&&(r.y=Math.floor(p/pe.y),a.y=r.y*pe.y,q.mapSize.y=r.y)),q.map===null||F===!0||A===!0){const se=this.type!==qn?{minFilter:Pn,magFilter:Pn}:{};q.map!==null&&q.map.dispose(),q.map=new Ci(a.x,a.y,se),q.map.texture.name=J.name+".shadowMap",q.camera.updateProjectionMatrix()}i.setRenderTarget(q.map),i.clear();const Q=q.getViewportCount();for(let se=0;se<Q;se++){const oe=q.getViewport(se);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),U.viewport(o),q.updateMatrices(J,se),n=q.getFrustum(),S(P,L,q.camera,J,this.type)}q.isPointLightShadow!==!0&&this.type===qn&&T(q,L),q.needsUpdate=!1}f=this.type,d.needsUpdate=!1,i.setRenderTarget(b,M,y)};function T(k,P){const L=e.update(_);u.defines.VSM_SAMPLES!==k.blurSamples&&(u.defines.VSM_SAMPLES=k.blurSamples,m.defines.VSM_SAMPLES=k.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new Ci(a.x,a.y)),u.uniforms.shadow_pass.value=k.map.texture,u.uniforms.resolution.value=k.mapSize,u.uniforms.radius.value=k.radius,i.setRenderTarget(k.mapPass),i.clear(),i.renderBufferDirect(P,null,L,u,_,null),m.uniforms.shadow_pass.value=k.mapPass.texture,m.uniforms.resolution.value=k.mapSize,m.uniforms.radius.value=k.radius,i.setRenderTarget(k.map),i.clear(),i.renderBufferDirect(P,null,L,m,_,null)}function g(k,P,L,b){let M=null;const y=L.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(y!==void 0)M=y;else if(M=L.isPointLight===!0?l:s,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const U=M.uuid,F=P.uuid;let A=c[U];A===void 0&&(A={},c[U]=A);let K=A[F];K===void 0&&(K=M.clone(),A[F]=K,P.addEventListener("dispose",O)),M=K}if(M.visible=P.visible,M.wireframe=P.wireframe,b===qn?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:h[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=i.properties.get(M);U.light=L}return M}function S(k,P,L,b,M){if(k.visible===!1)return;if(k.layers.test(P.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&M===qn)&&(!k.frustumCulled||n.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,k.matrixWorld);const F=e.update(k),A=k.material;if(Array.isArray(A)){const K=F.groups;for(let G=0,J=K.length;G<J;G++){const q=K[G],pe=A[q.materialIndex];if(pe&&pe.visible){const Q=g(k,pe,b,M);k.onBeforeShadow(i,k,P,L,F,Q,q),i.renderBufferDirect(L,null,F,Q,k,q),k.onAfterShadow(i,k,P,L,F,Q,q)}}}else if(A.visible){const K=g(k,A,b,M);k.onBeforeShadow(i,k,P,L,F,K,null),i.renderBufferDirect(L,null,F,K,k,null),k.onAfterShadow(i,k,P,L,F,K,null)}}const U=k.children;for(let F=0,A=U.length;F<A;F++)S(U[F],P,L,b,M)}function O(k){k.target.removeEventListener("dispose",O);for(const L in c){const b=c[L],M=k.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const Pg={[Cs]:Rs,[Ps]:Is,[Ls]:ks,[ra]:Ds,[Rs]:Cs,[Is]:Ps,[ks]:Ls,[Ds]:ra};function Lg(i,e){function t(){let I=!1;const ce=new Pt;let X=null;const ae=new Pt(0,0,0,0);return{setMask:function(_e){X!==_e&&!I&&(i.colorMask(_e,_e,_e,_e),X=_e)},setLocked:function(_e){I=_e},setClear:function(_e,ve,Xe,ot,ut){ut===!0&&(_e*=ot,ve*=ot,Xe*=ot),ce.set(_e,ve,Xe,ot),ae.equals(ce)===!1&&(i.clearColor(_e,ve,Xe,ot),ae.copy(ce))},reset:function(){I=!1,X=null,ae.set(-1,0,0,0)}}}function n(){let I=!1,ce=!1,X=null,ae=null,_e=null;return{setReversed:function(ve){if(ce!==ve){const Xe=e.get("EXT_clip_control");ce?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT);const ot=_e;_e=null,this.setClear(ot)}ce=ve},getReversed:function(){return ce},setTest:function(ve){ve?ee(i.DEPTH_TEST):te(i.DEPTH_TEST)},setMask:function(ve){X!==ve&&!I&&(i.depthMask(ve),X=ve)},setFunc:function(ve){if(ce&&(ve=Pg[ve]),ae!==ve){switch(ve){case Cs:i.depthFunc(i.NEVER);break;case Rs:i.depthFunc(i.ALWAYS);break;case Ps:i.depthFunc(i.LESS);break;case ra:i.depthFunc(i.LEQUAL);break;case Ls:i.depthFunc(i.EQUAL);break;case Ds:i.depthFunc(i.GEQUAL);break;case Is:i.depthFunc(i.GREATER);break;case ks:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ae=ve}},setLocked:function(ve){I=ve},setClear:function(ve){_e!==ve&&(ce&&(ve=1-ve),i.clearDepth(ve),_e=ve)},reset:function(){I=!1,X=null,ae=null,_e=null,ce=!1}}}function a(){let I=!1,ce=null,X=null,ae=null,_e=null,ve=null,Xe=null,ot=null,ut=null;return{setTest:function(et){I||(et?ee(i.STENCIL_TEST):te(i.STENCIL_TEST))},setMask:function(et){ce!==et&&!I&&(i.stencilMask(et),ce=et)},setFunc:function(et,Tt,It){(X!==et||ae!==Tt||_e!==It)&&(i.stencilFunc(et,Tt,It),X=et,ae=Tt,_e=It)},setOp:function(et,Tt,It){(ve!==et||Xe!==Tt||ot!==It)&&(i.stencilOp(et,Tt,It),ve=et,Xe=Tt,ot=It)},setLocked:function(et){I=et},setClear:function(et){ut!==et&&(i.clearStencil(et),ut=et)},reset:function(){I=!1,ce=null,X=null,ae=null,_e=null,ve=null,Xe=null,ot=null,ut=null}}}const r=new t,o=new n,s=new a,l=new WeakMap,c=new WeakMap;let p={},h={},u=new WeakMap,m=[],v=null,_=!1,d=null,f=null,T=null,g=null,S=null,O=null,k=null,P=new it(0,0,0),L=0,b=!1,M=null,y=null,U=null,F=null,A=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,J=0;const q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=J>=2);let pe=null,Q={};const se=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),W=new Pt().fromArray(se),V=new Pt().fromArray(oe);function $(I,ce,X,ae){const _e=new Uint8Array(4),ve=i.createTexture();i.bindTexture(I,ve),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xe=0;Xe<X;Xe++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,ae,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ce+Xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return ve}const de={};de[i.TEXTURE_2D]=$(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=$(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=$(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=$(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ee(i.DEPTH_TEST),o.setFunc(ra),me(!1),xe(Bo),ee(i.CULL_FACE),C(di);function ee(I){p[I]!==!0&&(i.enable(I),p[I]=!0)}function te(I){p[I]!==!1&&(i.disable(I),p[I]=!1)}function ye(I,ce){return h[I]!==ce?(i.bindFramebuffer(I,ce),h[I]=ce,I===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ce),I===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function ke(I,ce){let X=m,ae=!1;if(I){X=u.get(ce),X===void 0&&(X=[],u.set(ce,X));const _e=I.textures;if(X.length!==_e.length||X[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Xe=_e.length;ve<Xe;ve++)X[ve]=i.COLOR_ATTACHMENT0+ve;X.length=_e.length,ae=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,ae=!0);ae&&i.drawBuffers(X)}function We(I){return v!==I?(i.useProgram(I),v=I,!0):!1}const Ue={[Mi]:i.FUNC_ADD,[Id]:i.FUNC_SUBTRACT,[kd]:i.FUNC_REVERSE_SUBTRACT};Ue[Ud]=i.MIN,Ue[Nd]=i.MAX;const Fe={[Fd]:i.ZERO,[Od]:i.ONE,[Bd]:i.SRC_COLOR,[ws]:i.SRC_ALPHA,[qd]:i.SRC_ALPHA_SATURATE,[Vd]:i.DST_COLOR,[Hd]:i.DST_ALPHA,[zd]:i.ONE_MINUS_SRC_COLOR,[As]:i.ONE_MINUS_SRC_ALPHA,[Wd]:i.ONE_MINUS_DST_COLOR,[Gd]:i.ONE_MINUS_DST_ALPHA,[Xd]:i.CONSTANT_COLOR,[$d]:i.ONE_MINUS_CONSTANT_COLOR,[Kd]:i.CONSTANT_ALPHA,[Yd]:i.ONE_MINUS_CONSTANT_ALPHA};function C(I,ce,X,ae,_e,ve,Xe,ot,ut,et){if(I===di){_===!0&&(te(i.BLEND),_=!1);return}if(_===!1&&(ee(i.BLEND),_=!0),I!==Dd){if(I!==d||et!==b){if((f!==Mi||S!==Mi)&&(i.blendEquation(i.FUNC_ADD),f=Mi,S=Mi),et)switch(I){case na:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zo:i.blendFunc(i.ONE,i.ONE);break;case Ho:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Go:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case na:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ho:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Go:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}T=null,g=null,O=null,k=null,P.set(0,0,0),L=0,d=I,b=et}return}_e=_e||ce,ve=ve||X,Xe=Xe||ae,(ce!==f||_e!==S)&&(i.blendEquationSeparate(Ue[ce],Ue[_e]),f=ce,S=_e),(X!==T||ae!==g||ve!==O||Xe!==k)&&(i.blendFuncSeparate(Fe[X],Fe[ae],Fe[ve],Fe[Xe]),T=X,g=ae,O=ve,k=Xe),(ot.equals(P)===!1||ut!==L)&&(i.blendColor(ot.r,ot.g,ot.b,ut),P.copy(ot),L=ut),d=I,b=!1}function Te(I,ce){I.side===An?te(i.CULL_FACE):ee(i.CULL_FACE);let X=I.side===on;ce&&(X=!X),me(X),I.blending===na&&I.transparent===!1?C(di):C(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const ae=I.stencilWrite;s.setTest(ae),ae&&(s.setMask(I.stencilWriteMask),s.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),s.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),qe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ee(i.SAMPLE_ALPHA_TO_COVERAGE):te(i.SAMPLE_ALPHA_TO_COVERAGE)}function me(I){M!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),M=I)}function xe(I){I!==Pd?(ee(i.CULL_FACE),I!==y&&(I===Bo?i.cullFace(i.BACK):I===Ld?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):te(i.CULL_FACE),y=I}function ue(I){I!==U&&(G&&i.lineWidth(I),U=I)}function qe(I,ce,X){I?(ee(i.POLYGON_OFFSET_FILL),(F!==ce||A!==X)&&(i.polygonOffset(ce,X),F=ce,A=X)):te(i.POLYGON_OFFSET_FILL)}function Se(I){I?ee(i.SCISSOR_TEST):te(i.SCISSOR_TEST)}function w(I){I===void 0&&(I=i.TEXTURE0+K-1),pe!==I&&(i.activeTexture(I),pe=I)}function x(I,ce,X){X===void 0&&(pe===null?X=i.TEXTURE0+K-1:X=pe);let ae=Q[X];ae===void 0&&(ae={type:void 0,texture:void 0},Q[X]=ae),(ae.type!==I||ae.texture!==ce)&&(pe!==X&&(i.activeTexture(X),pe=X),i.bindTexture(I,ce||de[I]),ae.type=I,ae.texture=ce)}function N(){const I=Q[pe];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function re(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ie(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function he(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function tt(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function fe(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ce(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Be(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function He(I){W.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),W.copy(I))}function we(I){V.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),V.copy(I))}function ne(I,ce){let X=c.get(ce);X===void 0&&(X=new WeakMap,c.set(ce,X));let ae=X.get(I);ae===void 0&&(ae=i.getUniformBlockIndex(ce,I.name),X.set(I,ae))}function H(I,ce){const ae=c.get(ce).get(I);l.get(ce)!==ae&&(i.uniformBlockBinding(ce,ae,I.__bindingPointIndex),l.set(ce,ae))}function R(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),p={},pe=null,Q={},h={},u=new WeakMap,m=[],v=null,_=!1,d=null,f=null,T=null,g=null,S=null,O=null,k=null,P=new it(0,0,0),L=0,b=!1,M=null,y=null,U=null,F=null,A=null,W.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),s.reset()}return{buffers:{color:r,depth:o,stencil:s},enable:ee,disable:te,bindFramebuffer:ye,drawBuffers:ke,useProgram:We,setBlending:C,setMaterial:Te,setFlipSided:me,setCullFace:xe,setLineWidth:ue,setPolygonOffset:qe,setScissorTest:Se,activeTexture:w,bindTexture:x,unbindTexture:N,compressedTexImage2D:Y,compressedTexImage3D:re,texImage2D:Ce,texImage3D:Be,updateUBOMapping:ne,uniformBlockBinding:H,texStorage2D:tt,texStorage3D:fe,texSubImage2D:ie,texSubImage3D:Ie,compressedTexSubImage2D:he,compressedTexSubImage3D:Me,scissor:He,viewport:we,reset:R}}function Fl(i,e,t,n){const a=Dg(n);switch(t){case Lc:return i*e;case Ic:return i*e;case kc:return i*e*2;case Uc:return i*e/a.components*a.byteLength;case So:return i*e/a.components*a.byteLength;case Nc:return i*e*2/a.components*a.byteLength;case Mo:return i*e*2/a.components*a.byteLength;case Dc:return i*e*3/a.components*a.byteLength;case Rn:return i*e*4/a.components*a.byteLength;case bo:return i*e*4/a.components*a.byteLength;case gr:case vr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case yr:case _r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zs:case Gs:return Math.max(i,16)*Math.max(e,8)/4;case Bs:case Hs:return Math.max(i,8)*Math.max(e,8)/2;case Vs:case Ws:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $s:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ks:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ys:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case js:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Zs:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Js:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qs:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case eo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case to:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case no:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case io:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ao:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ro:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xr:case so:case oo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fc:case lo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case co:case ho:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Dg(i){switch(i){case jn:case Cc:return{byteLength:1,components:1};case Na:case Rc:case Oa:return{byteLength:2,components:1};case _o:case xo:return{byteLength:2,components:4};case Ai:case yo:case $n:return{byteLength:4,components:1};case Pc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ig(i,e,t,n,a,r,o){const s=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,p=new WeakMap;let h;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(w,x){return m?new OffscreenCanvas(w,x):Tr("canvas")}function _(w,x,N){let Y=1;const re=Se(w);if((re.width>N||re.height>N)&&(Y=N/Math.max(re.width,re.height)),Y<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const ie=Math.floor(Y*re.width),Ie=Math.floor(Y*re.height);h===void 0&&(h=v(ie,Ie));const he=x?v(ie,Ie):h;return he.width=ie,he.height=Ie,he.getContext("2d").drawImage(w,0,0,ie,Ie),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ie+"x"+Ie+")."),he}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),w;return w}function d(w){return w.generateMipmaps}function f(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function g(w,x,N,Y,re=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ie=x;if(x===i.RED&&(N===i.FLOAT&&(ie=i.R32F),N===i.HALF_FLOAT&&(ie=i.R16F),N===i.UNSIGNED_BYTE&&(ie=i.R8)),x===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(ie=i.R8UI),N===i.UNSIGNED_SHORT&&(ie=i.R16UI),N===i.UNSIGNED_INT&&(ie=i.R32UI),N===i.BYTE&&(ie=i.R8I),N===i.SHORT&&(ie=i.R16I),N===i.INT&&(ie=i.R32I)),x===i.RG&&(N===i.FLOAT&&(ie=i.RG32F),N===i.HALF_FLOAT&&(ie=i.RG16F),N===i.UNSIGNED_BYTE&&(ie=i.RG8)),x===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(ie=i.RG8UI),N===i.UNSIGNED_SHORT&&(ie=i.RG16UI),N===i.UNSIGNED_INT&&(ie=i.RG32UI),N===i.BYTE&&(ie=i.RG8I),N===i.SHORT&&(ie=i.RG16I),N===i.INT&&(ie=i.RG32I)),x===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),N===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),N===i.UNSIGNED_INT&&(ie=i.RGB32UI),N===i.BYTE&&(ie=i.RGB8I),N===i.SHORT&&(ie=i.RGB16I),N===i.INT&&(ie=i.RGB32I)),x===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),N===i.UNSIGNED_INT&&(ie=i.RGBA32UI),N===i.BYTE&&(ie=i.RGBA8I),N===i.SHORT&&(ie=i.RGBA16I),N===i.INT&&(ie=i.RGBA32I)),x===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),x===i.RGBA){const Ie=re?Lr:pt.getTransfer(Y);N===i.FLOAT&&(ie=i.RGBA32F),N===i.HALF_FLOAT&&(ie=i.RGBA16F),N===i.UNSIGNED_BYTE&&(ie=Ie===yt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function S(w,x){let N;return w?x===null||x===Ai||x===la?N=i.DEPTH24_STENCIL8:x===$n?N=i.DEPTH32F_STENCIL8:x===Na&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ai||x===la?N=i.DEPTH_COMPONENT24:x===$n?N=i.DEPTH_COMPONENT32F:x===Na&&(N=i.DEPTH_COMPONENT16),N}function O(w,x){return d(w)===!0||w.isFramebufferTexture&&w.minFilter!==Pn&&w.minFilter!==In?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function k(w){const x=w.target;x.removeEventListener("dispose",k),L(x),x.isVideoTexture&&p.delete(x)}function P(w){const x=w.target;x.removeEventListener("dispose",P),M(x)}function L(w){const x=n.get(w);if(x.__webglInit===void 0)return;const N=w.source,Y=u.get(N);if(Y){const re=Y[x.__cacheKey];re.usedTimes--,re.usedTimes===0&&b(w),Object.keys(Y).length===0&&u.delete(N)}n.remove(w)}function b(w){const x=n.get(w);i.deleteTexture(x.__webglTexture);const N=w.source,Y=u.get(N);delete Y[x.__cacheKey],o.memory.textures--}function M(w){const x=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let re=0;re<x.__webglFramebuffer[Y].length;re++)i.deleteFramebuffer(x.__webglFramebuffer[Y][re]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const N=w.textures;for(let Y=0,re=N.length;Y<re;Y++){const ie=n.get(N[Y]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(N[Y])}n.remove(w)}let y=0;function U(){y=0}function F(){const w=y;return w>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+a.maxTextures),y+=1,w}function A(w){const x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function K(w,x){const N=n.get(w);if(w.isVideoTexture&&ue(w),w.isRenderTargetTexture===!1&&w.version>0&&N.__version!==w.version){const Y=w.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(N,w,x);return}}t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+x)}function G(w,x){const N=n.get(w);if(w.version>0&&N.__version!==w.version){V(N,w,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+x)}function J(w,x){const N=n.get(w);if(w.version>0&&N.__version!==w.version){V(N,w,x);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+x)}function q(w,x){const N=n.get(w);if(w.version>0&&N.__version!==w.version){$(N,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+x)}const pe={[Fs]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[Os]:i.MIRRORED_REPEAT},Q={[Pn]:i.NEAREST,[ah]:i.NEAREST_MIPMAP_NEAREST,[Wa]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[Or]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},se={[lh]:i.NEVER,[ph]:i.ALWAYS,[ch]:i.LESS,[Bc]:i.LEQUAL,[dh]:i.EQUAL,[fh]:i.GEQUAL,[hh]:i.GREATER,[uh]:i.NOTEQUAL};function oe(w,x){if(x.type===$n&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===In||x.magFilter===Or||x.magFilter===Wa||x.magFilter===wi||x.minFilter===In||x.minFilter===Or||x.minFilter===Wa||x.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,pe[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,pe[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,pe[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,Q[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,Q[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,se[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Pn||x.minFilter!==Wa&&x.minFilter!==wi||x.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,a.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function W(w,x){let N=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",k));const Y=x.source;let re=u.get(Y);re===void 0&&(re={},u.set(Y,re));const ie=A(x);if(ie!==w.__cacheKey){re[ie]===void 0&&(re[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),re[ie].usedTimes++;const Ie=re[w.__cacheKey];Ie!==void 0&&(re[w.__cacheKey].usedTimes--,Ie.usedTimes===0&&b(x)),w.__cacheKey=ie,w.__webglTexture=re[ie].texture}return N}function V(w,x,N){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);const re=W(w,x),ie=x.source;t.bindTexture(Y,w.__webglTexture,i.TEXTURE0+N);const Ie=n.get(ie);if(ie.version!==Ie.__version||re===!0){t.activeTexture(i.TEXTURE0+N);const he=pt.getPrimaries(pt.workingColorSpace),Me=x.colorSpace===ci?null:pt.getPrimaries(x.colorSpace),tt=x.colorSpace===ci||he===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let fe=_(x.image,!1,a.maxTextureSize);fe=qe(x,fe);const Ce=r.convert(x.format,x.colorSpace),Be=r.convert(x.type);let He=g(x.internalFormat,Ce,Be,x.colorSpace,x.isVideoTexture);oe(Y,x);let we;const ne=x.mipmaps,H=x.isVideoTexture!==!0,R=Ie.__version===void 0||re===!0,I=ie.dataReady,ce=O(x,fe);if(x.isDepthTexture)He=S(x.format===ca,x.type),R&&(H?t.texStorage2D(i.TEXTURE_2D,1,He,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,He,fe.width,fe.height,0,Ce,Be,null));else if(x.isDataTexture)if(ne.length>0){H&&R&&t.texStorage2D(i.TEXTURE_2D,ce,He,ne[0].width,ne[0].height);for(let X=0,ae=ne.length;X<ae;X++)we=ne[X],H?I&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,we.width,we.height,Ce,Be,we.data):t.texImage2D(i.TEXTURE_2D,X,He,we.width,we.height,0,Ce,Be,we.data);x.generateMipmaps=!1}else H?(R&&t.texStorage2D(i.TEXTURE_2D,ce,He,fe.width,fe.height),I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe.width,fe.height,Ce,Be,fe.data)):t.texImage2D(i.TEXTURE_2D,0,He,fe.width,fe.height,0,Ce,Be,fe.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){H&&R&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,He,ne[0].width,ne[0].height,fe.depth);for(let X=0,ae=ne.length;X<ae;X++)if(we=ne[X],x.format!==Rn)if(Ce!==null)if(H){if(I)if(x.layerUpdates.size>0){const _e=Fl(we.width,we.height,x.format,x.type);for(const ve of x.layerUpdates){const Xe=we.data.subarray(ve*_e/we.data.BYTES_PER_ELEMENT,(ve+1)*_e/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,ve,we.width,we.height,1,Ce,Xe)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,we.width,we.height,fe.depth,Ce,we.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,He,we.width,we.height,fe.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?I&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,we.width,we.height,fe.depth,Ce,Be,we.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,He,we.width,we.height,fe.depth,0,Ce,Be,we.data)}else{H&&R&&t.texStorage2D(i.TEXTURE_2D,ce,He,ne[0].width,ne[0].height);for(let X=0,ae=ne.length;X<ae;X++)we=ne[X],x.format!==Rn?Ce!==null?H?I&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,we.width,we.height,Ce,we.data):t.compressedTexImage2D(i.TEXTURE_2D,X,He,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?I&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,we.width,we.height,Ce,Be,we.data):t.texImage2D(i.TEXTURE_2D,X,He,we.width,we.height,0,Ce,Be,we.data)}else if(x.isDataArrayTexture)if(H){if(R&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ce,He,fe.width,fe.height,fe.depth),I)if(x.layerUpdates.size>0){const X=Fl(fe.width,fe.height,x.format,x.type);for(const ae of x.layerUpdates){const _e=fe.data.subarray(ae*X/fe.data.BYTES_PER_ELEMENT,(ae+1)*X/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,fe.width,fe.height,1,Ce,Be,_e)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ce,Be,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,He,fe.width,fe.height,fe.depth,0,Ce,Be,fe.data);else if(x.isData3DTexture)H?(R&&t.texStorage3D(i.TEXTURE_3D,ce,He,fe.width,fe.height,fe.depth),I&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ce,Be,fe.data)):t.texImage3D(i.TEXTURE_3D,0,He,fe.width,fe.height,fe.depth,0,Ce,Be,fe.data);else if(x.isFramebufferTexture){if(R)if(H)t.texStorage2D(i.TEXTURE_2D,ce,He,fe.width,fe.height);else{let X=fe.width,ae=fe.height;for(let _e=0;_e<ce;_e++)t.texImage2D(i.TEXTURE_2D,_e,He,X,ae,0,Ce,Be,null),X>>=1,ae>>=1}}else if(ne.length>0){if(H&&R){const X=Se(ne[0]);t.texStorage2D(i.TEXTURE_2D,ce,He,X.width,X.height)}for(let X=0,ae=ne.length;X<ae;X++)we=ne[X],H?I&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Ce,Be,we):t.texImage2D(i.TEXTURE_2D,X,He,Ce,Be,we);x.generateMipmaps=!1}else if(H){if(R){const X=Se(fe);t.texStorage2D(i.TEXTURE_2D,ce,He,X.width,X.height)}I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Be,fe)}else t.texImage2D(i.TEXTURE_2D,0,He,Ce,Be,fe);d(x)&&f(Y),Ie.__version=ie.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function $(w,x,N){if(x.image.length!==6)return;const Y=W(w,x),re=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+N);const ie=n.get(re);if(re.version!==ie.__version||Y===!0){t.activeTexture(i.TEXTURE0+N);const Ie=pt.getPrimaries(pt.workingColorSpace),he=x.colorSpace===ci?null:pt.getPrimaries(x.colorSpace),Me=x.colorSpace===ci||Ie===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const tt=x.isCompressedTexture||x.image[0].isCompressedTexture,fe=x.image[0]&&x.image[0].isDataTexture,Ce=[];for(let ae=0;ae<6;ae++)!tt&&!fe?Ce[ae]=_(x.image[ae],!0,a.maxCubemapSize):Ce[ae]=fe?x.image[ae].image:x.image[ae],Ce[ae]=qe(x,Ce[ae]);const Be=Ce[0],He=r.convert(x.format,x.colorSpace),we=r.convert(x.type),ne=g(x.internalFormat,He,we,x.colorSpace),H=x.isVideoTexture!==!0,R=ie.__version===void 0||Y===!0,I=re.dataReady;let ce=O(x,Be);oe(i.TEXTURE_CUBE_MAP,x);let X;if(tt){H&&R&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ce,ne,Be.width,Be.height);for(let ae=0;ae<6;ae++){X=Ce[ae].mipmaps;for(let _e=0;_e<X.length;_e++){const ve=X[_e];x.format!==Rn?He!==null?H?I&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e,0,0,ve.width,ve.height,He,ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e,ne,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e,0,0,ve.width,ve.height,He,we,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e,ne,ve.width,ve.height,0,He,we,ve.data)}}}else{if(X=x.mipmaps,H&&R){X.length>0&&ce++;const ae=Se(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ce,ne,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(fe){H?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Ce[ae].width,Ce[ae].height,He,we,Ce[ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ne,Ce[ae].width,Ce[ae].height,0,He,we,Ce[ae].data);for(let _e=0;_e<X.length;_e++){const Xe=X[_e].image[ae].image;H?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e+1,0,0,Xe.width,Xe.height,He,we,Xe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e+1,ne,Xe.width,Xe.height,0,He,we,Xe.data)}}else{H?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,He,we,Ce[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,ne,He,we,Ce[ae]);for(let _e=0;_e<X.length;_e++){const ve=X[_e];H?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e+1,0,0,He,we,ve.image[ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,_e+1,ne,He,we,ve.image[ae])}}}d(x)&&f(i.TEXTURE_CUBE_MAP),ie.__version=re.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function de(w,x,N,Y,re,ie){const Ie=r.convert(N.format,N.colorSpace),he=r.convert(N.type),Me=g(N.internalFormat,Ie,he,N.colorSpace),tt=n.get(x),fe=n.get(N);if(fe.__renderTarget=x,!tt.__hasExternalTextures){const Ce=Math.max(1,x.width>>ie),Be=Math.max(1,x.height>>ie);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,ie,Me,Ce,Be,x.depth,0,Ie,he,null):t.texImage2D(re,ie,Me,Ce,Be,0,Ie,he,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),xe(x)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,re,fe.__webglTexture,0,me(x)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,re,fe.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ee(w,x,N){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){const Y=x.depthTexture,re=Y&&Y.isDepthTexture?Y.type:null,ie=S(x.stencilBuffer,re),Ie=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=me(x);xe(x)?s.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,ie,x.width,x.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,ie,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ie,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,w)}else{const Y=x.textures;for(let re=0;re<Y.length;re++){const ie=Y[re],Ie=r.convert(ie.format,ie.colorSpace),he=r.convert(ie.type),Me=g(ie.internalFormat,Ie,he,ie.colorSpace),tt=me(x);N&&xe(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,Me,x.width,x.height):xe(x)?s.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,Me,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Me,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function te(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),K(x.depthTexture,0);const re=Y.__webglTexture,ie=me(x);if(x.depthTexture.format===ia)xe(x)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(x.depthTexture.format===ca)xe(x)?s.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ye(w){const x=n.get(w),N=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){const Y=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){const re=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",re)};Y.addEventListener("dispose",re),x.__depthDisposeCallback=re}x.__boundDepthTexture=Y}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");te(x.__webglFramebuffer,w)}else if(N){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),ee(x.__webglDepthbuffer[Y],w,!1);else{const re=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ie)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ee(x.__webglDepthbuffer,w,!1);else{const Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,re)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ke(w,x,N){const Y=n.get(w);x!==void 0&&de(Y.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&ye(w)}function We(w){const x=w.texture,N=n.get(w),Y=n.get(x);w.addEventListener("dispose",P);const re=w.textures,ie=w.isWebGLCubeRenderTarget===!0,Ie=re.length>1;if(Ie||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,o.memory.textures++),ie){N.__webglFramebuffer=[];for(let he=0;he<6;he++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[he]=[];for(let Me=0;Me<x.mipmaps.length;Me++)N.__webglFramebuffer[he][Me]=i.createFramebuffer()}else N.__webglFramebuffer[he]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let he=0;he<x.mipmaps.length;he++)N.__webglFramebuffer[he]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let he=0,Me=re.length;he<Me;he++){const tt=n.get(re[he]);tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&xe(w)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let he=0;he<re.length;he++){const Me=re[he];N.__webglColorRenderbuffer[he]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[he]);const tt=r.convert(Me.format,Me.colorSpace),fe=r.convert(Me.type),Ce=g(Me.internalFormat,tt,fe,Me.colorSpace,w.isXRRenderTarget===!0),Be=me(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Ce,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,N.__webglColorRenderbuffer[he])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ee(N.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),oe(i.TEXTURE_CUBE_MAP,x);for(let he=0;he<6;he++)if(x.mipmaps&&x.mipmaps.length>0)for(let Me=0;Me<x.mipmaps.length;Me++)de(N.__webglFramebuffer[he][Me],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,Me);else de(N.__webglFramebuffer[he],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);d(x)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let he=0,Me=re.length;he<Me;he++){const tt=re[he],fe=n.get(tt);t.bindTexture(i.TEXTURE_2D,fe.__webglTexture),oe(i.TEXTURE_2D,tt),de(N.__webglFramebuffer,w,tt,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,0),d(tt)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let he=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(he=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,Y.__webglTexture),oe(he,x),x.mipmaps&&x.mipmaps.length>0)for(let Me=0;Me<x.mipmaps.length;Me++)de(N.__webglFramebuffer[Me],w,x,i.COLOR_ATTACHMENT0,he,Me);else de(N.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,he,0);d(x)&&f(he),t.unbindTexture()}w.depthBuffer&&ye(w)}function Ue(w){const x=w.textures;for(let N=0,Y=x.length;N<Y;N++){const re=x[N];if(d(re)){const ie=T(w),Ie=n.get(re).__webglTexture;t.bindTexture(ie,Ie),f(ie),t.unbindTexture()}}}const Fe=[],C=[];function Te(w){if(w.samples>0){if(xe(w)===!1){const x=w.textures,N=w.width,Y=w.height;let re=i.COLOR_BUFFER_BIT;const ie=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(w),he=x.length>1;if(he)for(let Me=0;Me<x.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Me=0;Me<x.length;Me++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),he){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Me]);const tt=n.get(x[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,N,Y,0,0,N,Y,re,i.NEAREST),l===!0&&(Fe.length=0,C.length=0,Fe.push(i.COLOR_ATTACHMENT0+Me),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Fe.push(ie),C.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),he)for(let Me=0;Me<x.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Me]);const tt=n.get(x[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,tt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function me(w){return Math.min(a.maxSamples,w.samples)}function xe(w){const x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ue(w){const x=o.render.frame;p.get(w)!==x&&(p.set(w,x),w.update())}function qe(w,x){const N=w.colorSpace,Y=w.format,re=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||N!==ha&&N!==ci&&(pt.getTransfer(N)===yt?(Y!==Rn||re!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function Se(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=U,this.setTexture2D=K,this.setTexture2DArray=G,this.setTexture3D=J,this.setTextureCube=q,this.rebindTextures=ke,this.setupRenderTarget=We,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=de,this.useMultisampledRTT=xe}function kg(i,e){function t(n,a=ci){let r;const o=pt.getTransfer(a);if(n===jn)return i.UNSIGNED_BYTE;if(n===_o)return i.UNSIGNED_SHORT_4_4_4_4;if(n===xo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Pc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cc)return i.BYTE;if(n===Rc)return i.SHORT;if(n===Na)return i.UNSIGNED_SHORT;if(n===yo)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===Oa)return i.HALF_FLOAT;if(n===Lc)return i.ALPHA;if(n===Dc)return i.RGB;if(n===Rn)return i.RGBA;if(n===Ic)return i.LUMINANCE;if(n===kc)return i.LUMINANCE_ALPHA;if(n===ia)return i.DEPTH_COMPONENT;if(n===ca)return i.DEPTH_STENCIL;if(n===Uc)return i.RED;if(n===So)return i.RED_INTEGER;if(n===Nc)return i.RG;if(n===Mo)return i.RG_INTEGER;if(n===bo)return i.RGBA_INTEGER;if(n===gr||n===vr||n===yr||n===_r)if(o===yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===gr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===gr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bs||n===zs||n===Hs||n===Gs)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bs)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zs)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hs)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gs)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vs||n===Ws||n===qs)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vs||n===Ws)return o===yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qs)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Xs||n===$s||n===Ks||n===Ys||n===js||n===Zs||n===Js||n===Qs||n===eo||n===to||n===no||n===io||n===ao||n===ro)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xs)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$s)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ks)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ys)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===js)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Zs)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Js)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qs)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eo)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===to)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===no)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===io)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ao)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ro)return o===yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xr||n===so||n===oo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xr)return o===yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===so)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fc||n===lo||n===co||n===ho)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===xr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===la?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Ug extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Ze extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ng={type:"move"};class hs{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let a=null,r=null,o=null;const s=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const _ of e.hand.values()){const d=t.getJointPose(_,n),f=this._getHandJoint(c,_);d!==null&&(f.matrix.fromArray(d.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=d.radius),f.visible=d!==null}const p=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=p.position.distanceTo(h.position),m=.02,v=.005;c.inputState.pinching&&u>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));s!==null&&(a=t.getPose(e.targetRaySpace,n),a===null&&r!==null&&(a=r),a!==null&&(s.matrix.fromArray(a.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,a.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(a.linearVelocity)):s.hasLinearVelocity=!1,a.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(a.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return s!==null&&(s.visible=a!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Ze;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Fg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Og=`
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

}`;class Bg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const a=new ln,r=e.properties.get(a);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new fi({vertexShader:Fg,fragmentShader:Og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new za(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zg extends Pi{constructor(e,t){super();const n=this;let a=null,r=1,o=null,s="local-floor",l=1,c=null,p=null,h=null,u=null,m=null,v=null;const _=new Bg,d=t.getContextAttributes();let f=null,T=null;const g=[],S=[],O=new Ve;let k=null;const P=new Sn;P.viewport=new Pt;const L=new Sn;L.viewport=new Pt;const b=[P,L],M=new Ug;let y=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=g[V];return $===void 0&&($=new hs,g[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=g[V];return $===void 0&&($=new hs,g[V]=$),$.getGripSpace()},this.getHand=function(V){let $=g[V];return $===void 0&&($=new hs,g[V]=$),$.getHandSpace()};function F(V){const $=S.indexOf(V.inputSource);if($===-1)return;const de=g[$];de!==void 0&&(de.update(V.inputSource,V.frame,c||o),de.dispatchEvent({type:V.type,data:V.inputSource}))}function A(){a.removeEventListener("select",F),a.removeEventListener("selectstart",F),a.removeEventListener("selectend",F),a.removeEventListener("squeeze",F),a.removeEventListener("squeezestart",F),a.removeEventListener("squeezeend",F),a.removeEventListener("end",A),a.removeEventListener("inputsourceschange",K);for(let V=0;V<g.length;V++){const $=S[V];$!==null&&(S[V]=null,g[V].disconnect($))}y=null,U=null,_.reset(),e.setRenderTarget(f),m=null,u=null,h=null,a=null,T=null,W.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){s=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return a},this.setSession=async function(V){if(a=V,a!==null){if(f=e.getRenderTarget(),a.addEventListener("select",F),a.addEventListener("selectstart",F),a.addEventListener("selectend",F),a.addEventListener("squeeze",F),a.addEventListener("squeezestart",F),a.addEventListener("squeezeend",F),a.addEventListener("end",A),a.addEventListener("inputsourceschange",K),d.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),a.renderState.layers===void 0){const $={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(a,t,$),a.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new Ci(m.framebufferWidth,m.framebufferHeight,{format:Rn,type:jn,colorSpace:e.outputColorSpace,stencilBuffer:d.stencil})}else{let $=null,de=null,ee=null;d.depth&&(ee=d.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=d.stencil?ca:ia,de=d.stencil?la:Ai);const te={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:r};h=new XRWebGLBinding(a,t),u=h.createProjectionLayer(te),a.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),T=new Ci(u.textureWidth,u.textureHeight,{format:Rn,type:jn,depthTexture:new Qc(u.textureWidth,u.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:d.stencil,colorSpace:e.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await a.requestReferenceSpace(s),W.setContext(a),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(V){for(let $=0;$<V.removed.length;$++){const de=V.removed[$],ee=S.indexOf(de);ee>=0&&(S[ee]=null,g[ee].disconnect(de))}for(let $=0;$<V.added.length;$++){const de=V.added[$];let ee=S.indexOf(de);if(ee===-1){for(let ye=0;ye<g.length;ye++)if(ye>=S.length){S.push(de),ee=ye;break}else if(S[ye]===null){S[ye]=de,ee=ye;break}if(ee===-1)break}const te=g[ee];te&&te.connect(de)}}const G=new D,J=new D;function q(V,$,de){G.setFromMatrixPosition($.matrixWorld),J.setFromMatrixPosition(de.matrixWorld);const ee=G.distanceTo(J),te=$.projectionMatrix.elements,ye=de.projectionMatrix.elements,ke=te[14]/(te[10]-1),We=te[14]/(te[10]+1),Ue=(te[9]+1)/te[5],Fe=(te[9]-1)/te[5],C=(te[8]-1)/te[0],Te=(ye[8]+1)/ye[0],me=ke*C,xe=ke*Te,ue=ee/(-C+Te),qe=ue*-C;if($.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(qe),V.translateZ(ue),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),te[10]===-1)V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const Se=ke+ue,w=We+ue,x=me-qe,N=xe+(ee-qe),Y=Ue*We/w*Se,re=Fe*We/w*Se;V.projectionMatrix.makePerspective(x,N,Y,re,Se,w),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function pe(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(a===null)return;let $=V.near,de=V.far;_.texture!==null&&(_.depthNear>0&&($=_.depthNear),_.depthFar>0&&(de=_.depthFar)),M.near=L.near=P.near=$,M.far=L.far=P.far=de,(y!==M.near||U!==M.far)&&(a.updateRenderState({depthNear:M.near,depthFar:M.far}),y=M.near,U=M.far),P.layers.mask=V.layers.mask|2,L.layers.mask=V.layers.mask|4,M.layers.mask=P.layers.mask|L.layers.mask;const ee=V.parent,te=M.cameras;pe(M,ee);for(let ye=0;ye<te.length;ye++)pe(te[ye],ee);te.length===2?q(M,P,L):M.projectionMatrix.copy(P.projectionMatrix),Q(V,M,ee)};function Q(V,$,de){de===null?V.matrix.copy($.matrixWorld):(V.matrix.copy(de.matrixWorld),V.matrix.invert(),V.matrix.multiply($.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Fa*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function(V){l=V,u!==null&&(u.fixedFoveation=V),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=V)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let se=null;function oe(V,$){if(p=$.getViewerPose(c||o),v=$,p!==null){const de=p.views;m!==null&&(e.setRenderTargetFramebuffer(T,m.framebuffer),e.setRenderTarget(T));let ee=!1;de.length!==M.cameras.length&&(M.cameras.length=0,ee=!0);for(let ye=0;ye<de.length;ye++){const ke=de[ye];let We=null;if(m!==null)We=m.getViewport(ke);else{const Fe=h.getViewSubImage(u,ke);We=Fe.viewport,ye===0&&(e.setRenderTargetTextures(T,Fe.colorTexture,u.ignoreDepthValues?void 0:Fe.depthStencilTexture),e.setRenderTarget(T))}let Ue=b[ye];Ue===void 0&&(Ue=new Sn,Ue.layers.enable(ye),Ue.viewport=new Pt,b[ye]=Ue),Ue.matrix.fromArray(ke.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(ke.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(We.x,We.y,We.width,We.height),ye===0&&(M.matrix.copy(Ue.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ee===!0&&M.cameras.push(Ue)}const te=a.enabledFeatures;if(te&&te.includes("depth-sensing")){const ye=h.getDepthInformation(de[0]);ye&&ye.isValid&&ye.texture&&_.init(e,ye,a.renderState)}}for(let de=0;de<g.length;de++){const ee=S[de],te=g[de];ee!==null&&te!==void 0&&te.update(ee,$,c||o)}se&&se(V,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),v=null}const W=new Zc;W.setAnimationLoop(oe),this.setAnimationLoop=function(V){se=V},this.dispose=function(){}}}const xi=new Un,Hg=new Et;function Gg(i,e){function t(d,f){d.matrixAutoUpdate===!0&&d.updateMatrix(),f.value.copy(d.matrix)}function n(d,f){f.color.getRGB(d.fogColor.value,Kc(i)),f.isFog?(d.fogNear.value=f.near,d.fogFar.value=f.far):f.isFogExp2&&(d.fogDensity.value=f.density)}function a(d,f,T,g,S){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(d,f):f.isMeshToonMaterial?(r(d,f),h(d,f)):f.isMeshPhongMaterial?(r(d,f),p(d,f)):f.isMeshStandardMaterial?(r(d,f),u(d,f),f.isMeshPhysicalMaterial&&m(d,f,S)):f.isMeshMatcapMaterial?(r(d,f),v(d,f)):f.isMeshDepthMaterial?r(d,f):f.isMeshDistanceMaterial?(r(d,f),_(d,f)):f.isMeshNormalMaterial?r(d,f):f.isLineBasicMaterial?(o(d,f),f.isLineDashedMaterial&&s(d,f)):f.isPointsMaterial?l(d,f,T,g):f.isSpriteMaterial?c(d,f):f.isShadowMaterial?(d.color.value.copy(f.color),d.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(d,f){d.opacity.value=f.opacity,f.color&&d.diffuse.value.copy(f.color),f.emissive&&d.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.bumpMap&&(d.bumpMap.value=f.bumpMap,t(f.bumpMap,d.bumpMapTransform),d.bumpScale.value=f.bumpScale,f.side===on&&(d.bumpScale.value*=-1)),f.normalMap&&(d.normalMap.value=f.normalMap,t(f.normalMap,d.normalMapTransform),d.normalScale.value.copy(f.normalScale),f.side===on&&d.normalScale.value.negate()),f.displacementMap&&(d.displacementMap.value=f.displacementMap,t(f.displacementMap,d.displacementMapTransform),d.displacementScale.value=f.displacementScale,d.displacementBias.value=f.displacementBias),f.emissiveMap&&(d.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,d.emissiveMapTransform)),f.specularMap&&(d.specularMap.value=f.specularMap,t(f.specularMap,d.specularMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest);const T=e.get(f),g=T.envMap,S=T.envMapRotation;g&&(d.envMap.value=g,xi.copy(S),xi.x*=-1,xi.y*=-1,xi.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),d.envMapRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(xi)),d.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=f.reflectivity,d.ior.value=f.ior,d.refractionRatio.value=f.refractionRatio),f.lightMap&&(d.lightMap.value=f.lightMap,d.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,d.lightMapTransform)),f.aoMap&&(d.aoMap.value=f.aoMap,d.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,d.aoMapTransform))}function o(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform))}function s(d,f){d.dashSize.value=f.dashSize,d.totalSize.value=f.dashSize+f.gapSize,d.scale.value=f.scale}function l(d,f,T,g){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.size.value=f.size*T,d.scale.value=g*.5,f.map&&(d.map.value=f.map,t(f.map,d.uvTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function c(d,f){d.diffuse.value.copy(f.color),d.opacity.value=f.opacity,d.rotation.value=f.rotation,f.map&&(d.map.value=f.map,t(f.map,d.mapTransform)),f.alphaMap&&(d.alphaMap.value=f.alphaMap,t(f.alphaMap,d.alphaMapTransform)),f.alphaTest>0&&(d.alphaTest.value=f.alphaTest)}function p(d,f){d.specular.value.copy(f.specular),d.shininess.value=Math.max(f.shininess,1e-4)}function h(d,f){f.gradientMap&&(d.gradientMap.value=f.gradientMap)}function u(d,f){d.metalness.value=f.metalness,f.metalnessMap&&(d.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,d.metalnessMapTransform)),d.roughness.value=f.roughness,f.roughnessMap&&(d.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,d.roughnessMapTransform)),f.envMap&&(d.envMapIntensity.value=f.envMapIntensity)}function m(d,f,T){d.ior.value=f.ior,f.sheen>0&&(d.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),d.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(d.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,d.sheenColorMapTransform)),f.sheenRoughnessMap&&(d.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,d.sheenRoughnessMapTransform))),f.clearcoat>0&&(d.clearcoat.value=f.clearcoat,d.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(d.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,d.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(d.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===on&&d.clearcoatNormalScale.value.negate())),f.dispersion>0&&(d.dispersion.value=f.dispersion),f.iridescence>0&&(d.iridescence.value=f.iridescence,d.iridescenceIOR.value=f.iridescenceIOR,d.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(d.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,d.iridescenceMapTransform)),f.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),f.transmission>0&&(d.transmission.value=f.transmission,d.transmissionSamplerMap.value=T.texture,d.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(d.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,d.transmissionMapTransform)),d.thickness.value=f.thickness,f.thicknessMap&&(d.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=f.attenuationDistance,d.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(d.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(d.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=f.specularIntensity,d.specularColor.value.copy(f.specularColor),f.specularColorMap&&(d.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,d.specularColorMapTransform)),f.specularIntensityMap&&(d.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,d.specularIntensityMapTransform))}function v(d,f){f.matcap&&(d.matcap.value=f.matcap)}function _(d,f){const T=e.get(f).light;d.referencePosition.value.setFromMatrixPosition(T.matrixWorld),d.nearDistance.value=T.shadow.camera.near,d.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:a}}function Vg(i,e,t,n){let a={},r={},o=[];const s=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,g){const S=g.program;n.uniformBlockBinding(T,S)}function c(T,g){let S=a[T.id];S===void 0&&(v(T),S=p(T),a[T.id]=S,T.addEventListener("dispose",d));const O=g.program;n.updateUBOMapping(T,O);const k=e.render.frame;r[T.id]!==k&&(u(T),r[T.id]=k)}function p(T){const g=h();T.__bindingPointIndex=g;const S=i.createBuffer(),O=T.__size,k=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,O,k),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,S),S}function h(){for(let T=0;T<s;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(T){const g=a[T.id],S=T.uniforms,O=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let k=0,P=S.length;k<P;k++){const L=Array.isArray(S[k])?S[k]:[S[k]];for(let b=0,M=L.length;b<M;b++){const y=L[b];if(m(y,k,b,O)===!0){const U=y.__offset,F=Array.isArray(y.value)?y.value:[y.value];let A=0;for(let K=0;K<F.length;K++){const G=F[K],J=_(G);typeof G=="number"||typeof G=="boolean"?(y.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,U+A,y.__data)):G.isMatrix3?(y.__data[0]=G.elements[0],y.__data[1]=G.elements[1],y.__data[2]=G.elements[2],y.__data[3]=0,y.__data[4]=G.elements[3],y.__data[5]=G.elements[4],y.__data[6]=G.elements[5],y.__data[7]=0,y.__data[8]=G.elements[6],y.__data[9]=G.elements[7],y.__data[10]=G.elements[8],y.__data[11]=0):(G.toArray(y.__data,A),A+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,y.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(T,g,S,O){const k=T.value,P=g+"_"+S;if(O[P]===void 0)return typeof k=="number"||typeof k=="boolean"?O[P]=k:O[P]=k.clone(),!0;{const L=O[P];if(typeof k=="number"||typeof k=="boolean"){if(L!==k)return O[P]=k,!0}else if(L.equals(k)===!1)return L.copy(k),!0}return!1}function v(T){const g=T.uniforms;let S=0;const O=16;for(let P=0,L=g.length;P<L;P++){const b=Array.isArray(g[P])?g[P]:[g[P]];for(let M=0,y=b.length;M<y;M++){const U=b[M],F=Array.isArray(U.value)?U.value:[U.value];for(let A=0,K=F.length;A<K;A++){const G=F[A],J=_(G),q=S%O,pe=q%J.boundary,Q=q+pe;S+=pe,Q!==0&&O-Q<J.storage&&(S+=O-Q),U.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=S,S+=J.storage}}}const k=S%O;return k>0&&(S+=O-k),T.__size=S,T.__cache={},this}function _(T){const g={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(g.boundary=4,g.storage=4):T.isVector2?(g.boundary=8,g.storage=8):T.isVector3||T.isColor?(g.boundary=16,g.storage=12):T.isVector4?(g.boundary=16,g.storage=16):T.isMatrix3?(g.boundary=48,g.storage=48):T.isMatrix4?(g.boundary=64,g.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),g}function d(T){const g=T.target;g.removeEventListener("dispose",d);const S=o.indexOf(g.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(a[g.id]),delete a[g.id],delete r[g.id]}function f(){for(const T in a)i.deleteBuffer(a[T]);o=[],a={},r={}}return{bind:l,update:c,dispose:f}}class Wg{constructor(e={}){const{canvas:t=Lh(),context:n=null,depth:a=!0,stencil:r=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const v=new Uint32Array(4),_=new Int32Array(4);let d=null,f=null;const T=[],g=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xn,this.toneMapping=hi,this.toneMappingExposure=1;const S=this;let O=!1,k=0,P=0,L=null,b=-1,M=null;const y=new Pt,U=new Pt;let F=null;const A=new it(0);let K=0,G=t.width,J=t.height,q=1,pe=null,Q=null;const se=new Pt(0,0,G,J),oe=new Pt(0,0,G,J);let W=!1;const V=new wo;let $=!1,de=!1;const ee=new Et,te=new Et,ye=new D,ke=new Pt,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ue=!1;function Fe(){return L===null?q:1}let C=n;function Te(E,z){return t.getContext(E,z)}try{const E={alpha:!0,depth:a,stencil:r,antialias:s,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:p,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vo}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ve,!1),C===null){const z="webgl2";if(C=Te(z,E),C===null)throw Te(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let me,xe,ue,qe,Se,w,x,N,Y,re,ie,Ie,he,Me,tt,fe,Ce,Be,He,we,ne,H,R,I;function ce(){me=new Yp(C),me.init(),H=new kg(C,me),xe=new Vp(C,me,e,H),ue=new Lg(C,me),xe.reverseDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),qe=new Jp(C),Se=new gg,w=new Ig(C,me,ue,Se,xe,H,qe),x=new qp(S),N=new Kp(S),Y=new au(C),R=new Hp(C,Y),re=new jp(C,Y,qe,R),ie=new em(C,re,Y,qe),He=new Qp(C,xe,w),fe=new Wp(Se),Ie=new mg(S,x,N,me,xe,R,fe),he=new Gg(S,Se),Me=new yg,tt=new Eg(me),Be=new zp(S,x,N,ue,ie,m,l),Ce=new Rg(S,ie,xe),I=new Vg(C,qe,xe,ue),we=new Gp(C,me,qe),ne=new Zp(C,me,qe),qe.programs=Ie.programs,S.capabilities=xe,S.extensions=me,S.properties=Se,S.renderLists=Me,S.shadowMap=Ce,S.state=ue,S.info=qe}ce();const X=new zg(S,C);this.xr=X,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const E=me.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=me.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(E){E!==void 0&&(q=E,this.setSize(G,J,!1))},this.getSize=function(E){return E.set(G,J)},this.setSize=function(E,z,Z=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,J=z,t.width=Math.floor(E*q),t.height=Math.floor(z*q),Z===!0&&(t.style.width=E+"px",t.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(G*q,J*q).floor()},this.setDrawingBufferSize=function(E,z,Z){G=E,J=z,q=Z,t.width=Math.floor(E*Z),t.height=Math.floor(z*Z),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(y)},this.getViewport=function(E){return E.copy(se)},this.setViewport=function(E,z,Z,j){E.isVector4?se.set(E.x,E.y,E.z,E.w):se.set(E,z,Z,j),ue.viewport(y.copy(se).multiplyScalar(q).round())},this.getScissor=function(E){return E.copy(oe)},this.setScissor=function(E,z,Z,j){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,z,Z,j),ue.scissor(U.copy(oe).multiplyScalar(q).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(E){ue.setScissorTest(W=E)},this.setOpaqueSort=function(E){pe=E},this.setTransparentSort=function(E){Q=E},this.getClearColor=function(E){return E.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(E=!0,z=!0,Z=!0){let j=0;if(E){let B=!1;if(L!==null){const ge=L.texture.format;B=ge===bo||ge===Mo||ge===So}if(B){const ge=L.texture.type,be=ge===jn||ge===Ai||ge===Na||ge===la||ge===_o||ge===xo,ze=Be.getClearColor(),Ne=Be.getClearAlpha(),Ke=ze.r,je=ze.g,Oe=ze.b;be?(v[0]=Ke,v[1]=je,v[2]=Oe,v[3]=Ne,C.clearBufferuiv(C.COLOR,0,v)):(_[0]=Ke,_[1]=je,_[2]=Oe,_[3]=Ne,C.clearBufferiv(C.COLOR,0,_))}else j|=C.COLOR_BUFFER_BIT}z&&(j|=C.DEPTH_BUFFER_BIT),Z&&(j|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Me.dispose(),tt.dispose(),Se.dispose(),x.dispose(),N.dispose(),ie.dispose(),R.dispose(),I.dispose(),Ie.dispose(),X.dispose(),X.removeEventListener("sessionstart",Lt),X.removeEventListener("sessionend",wt),Ft.stop()};function ae(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const E=qe.autoReset,z=Ce.enabled,Z=Ce.autoUpdate,j=Ce.needsUpdate,B=Ce.type;ce(),qe.autoReset=E,Ce.enabled=z,Ce.autoUpdate=Z,Ce.needsUpdate=j,Ce.type=B}function ve(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xe(E){const z=E.target;z.removeEventListener("dispose",Xe),ot(z)}function ot(E){ut(E),Se.remove(E)}function ut(E){const z=Se.get(E).programs;z!==void 0&&(z.forEach(function(Z){Ie.releaseProgram(Z)}),E.isShaderMaterial&&Ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,Z,j,B,ge){z===null&&(z=We);const be=B.isMesh&&B.matrixWorld.determinant()<0,ze=Xt(E,z,Z,j,B);ue.setMaterial(j,be);let Ne=Z.index,Ke=1;if(j.wireframe===!0){if(Ne=re.getWireframeAttribute(Z),Ne===void 0)return;Ke=2}const je=Z.drawRange,Oe=Z.attributes.position;let Qe=je.start*Ke,lt=(je.start+je.count)*Ke;ge!==null&&(Qe=Math.max(Qe,ge.start*Ke),lt=Math.min(lt,(ge.start+ge.count)*Ke)),Ne!==null?(Qe=Math.max(Qe,0),lt=Math.min(lt,Ne.count)):Oe!=null&&(Qe=Math.max(Qe,0),lt=Math.min(lt,Oe.count));const mt=lt-Qe;if(mt<0||mt===1/0)return;R.setup(B,j,ze,Z,Ne);let Ct,Ae=we;if(Ne!==null&&(Ct=Y.get(Ne),Ae=ne,Ae.setIndex(Ct)),B.isMesh)j.wireframe===!0?(ue.setLineWidth(j.wireframeLinewidth*Fe()),Ae.setMode(C.LINES)):Ae.setMode(C.TRIANGLES);else if(B.isLine){let Ee=j.linewidth;Ee===void 0&&(Ee=1),ue.setLineWidth(Ee*Fe()),B.isLineSegments?Ae.setMode(C.LINES):B.isLineLoop?Ae.setMode(C.LINE_LOOP):Ae.setMode(C.LINE_STRIP)}else B.isPoints?Ae.setMode(C.POINTS):B.isSprite&&Ae.setMode(C.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Ae.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(me.get("WEBGL_multi_draw"))Ae.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ee=B._multiDrawStarts,xt=B._multiDrawCounts,Ye=B._multiDrawCount,Mt=Ne?Y.get(Ne).bytesPerElement:1,Re=Se.get(j).currentProgram.getUniforms();for(let De=0;De<Ye;De++)Re.setValue(C,"_gl_DrawID",De),Ae.render(Ee[De]/Mt,xt[De])}else if(B.isInstancedMesh)Ae.renderInstances(Qe,mt,B.count);else if(Z.isInstancedBufferGeometry){const Ee=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,xt=Math.min(Z.instanceCount,Ee);Ae.renderInstances(Qe,mt,xt)}else Ae.render(Qe,mt)};function et(E,z,Z){E.transparent===!0&&E.side===An&&E.forceSinglePass===!1?(E.side=on,E.needsUpdate=!0,dn(E,z,Z),E.side=ui,E.needsUpdate=!0,dn(E,z,Z),E.side=An):dn(E,z,Z)}this.compile=function(E,z,Z=null){Z===null&&(Z=E),f=tt.get(Z),f.init(z),g.push(f),Z.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),E!==Z&&E.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();const j=new Set;return E.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ge=B.material;if(ge)if(Array.isArray(ge))for(let be=0;be<ge.length;be++){const ze=ge[be];et(ze,Z,B),j.add(ze)}else et(ge,Z,B),j.add(ge)}),g.pop(),f=null,j},this.compileAsync=function(E,z,Z=null){const j=this.compile(E,z,Z);return new Promise(B=>{function ge(){if(j.forEach(function(be){Se.get(be).currentProgram.isReady()&&j.delete(be)}),j.size===0){B(E);return}setTimeout(ge,10)}me.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Tt=null;function It(E){Tt&&Tt(E)}function Lt(){Ft.stop()}function wt(){Ft.start()}const Ft=new Zc;Ft.setAnimationLoop(It),typeof self<"u"&&Ft.setContext(self),this.setAnimationLoop=function(E){Tt=E,X.setAnimationLoop(E),E===null?Ft.stop():Ft.start()},X.addEventListener("sessionstart",Lt),X.addEventListener("sessionend",wt),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(z),z=X.getCamera()),E.isScene===!0&&E.onBeforeRender(S,E,z,L),f=tt.get(E,g.length),f.init(z),g.push(f),te.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),V.setFromProjectionMatrix(te),de=this.localClippingEnabled,$=fe.init(this.clippingPlanes,de),d=Me.get(E,T.length),d.init(),T.push(d),X.enabled===!0&&X.isPresenting===!0){const ge=S.xr.getDepthSensingMesh();ge!==null&&cn(ge,z,-1/0,S.sortObjects)}cn(E,z,0,S.sortObjects),d.finish(),S.sortObjects===!0&&d.sort(pe,Q),Ue=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Ue&&Be.addToRenderList(d,E),this.info.render.frame++,$===!0&&fe.beginShadows();const Z=f.state.shadowsArray;Ce.render(Z,E,z),$===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=d.opaque,B=d.transmissive;if(f.setupLights(),z.isArrayCamera){const ge=z.cameras;if(B.length>0)for(let be=0,ze=ge.length;be<ze;be++){const Ne=ge[be];Jt(j,B,E,Ne)}Ue&&Be.render(E);for(let be=0,ze=ge.length;be<ze;be++){const Ne=ge[be];kt(d,E,Ne,Ne.viewport)}}else B.length>0&&Jt(j,B,E,z),Ue&&Be.render(E),kt(d,E,z);L!==null&&(w.updateMultisampleRenderTarget(L),w.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(S,E,z),R.resetDefaultState(),b=-1,M=null,g.pop(),g.length>0?(f=g[g.length-1],$===!0&&fe.setGlobalState(S.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?d=T[T.length-1]:d=null};function cn(E,z,Z,j){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||V.intersectsSprite(E)){j&&ke.setFromMatrixPosition(E.matrixWorld).applyMatrix4(te);const be=ie.update(E),ze=E.material;ze.visible&&d.push(E,be,ze,Z,ke.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||V.intersectsObject(E))){const be=ie.update(E),ze=E.material;if(j&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ke.copy(E.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),ke.copy(be.boundingSphere.center)),ke.applyMatrix4(E.matrixWorld).applyMatrix4(te)),Array.isArray(ze)){const Ne=be.groups;for(let Ke=0,je=Ne.length;Ke<je;Ke++){const Oe=Ne[Ke],Qe=ze[Oe.materialIndex];Qe&&Qe.visible&&d.push(E,be,Qe,Z,ke.z,Oe)}}else ze.visible&&d.push(E,be,ze,Z,ke.z,null)}}const ge=E.children;for(let be=0,ze=ge.length;be<ze;be++)cn(ge[be],z,Z,j)}function kt(E,z,Z,j){const B=E.opaque,ge=E.transmissive,be=E.transparent;f.setupLightsView(Z),$===!0&&fe.setGlobalState(S.clippingPlanes,Z),j&&ue.viewport(y.copy(j)),B.length>0&&Qt(B,z,Z),ge.length>0&&Qt(ge,z,Z),be.length>0&&Qt(be,z,Z),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Jt(E,z,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[j.id]===void 0&&(f.state.transmissionRenderTarget[j.id]=new Ci(1,1,{generateMipmaps:!0,type:me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float")?Oa:jn,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));const ge=f.state.transmissionRenderTarget[j.id],be=j.viewport||y;ge.setSize(be.z,be.w);const ze=S.getRenderTarget();S.setRenderTarget(ge),S.getClearColor(A),K=S.getClearAlpha(),K<1&&S.setClearColor(16777215,.5),S.clear(),Ue&&Be.render(Z);const Ne=S.toneMapping;S.toneMapping=hi;const Ke=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),f.setupLightsView(j),$===!0&&fe.setGlobalState(S.clippingPlanes,j),Qt(E,Z,j),w.updateMultisampleRenderTarget(ge),w.updateRenderTargetMipmap(ge),me.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Oe=0,Qe=z.length;Oe<Qe;Oe++){const lt=z[Oe],mt=lt.object,Ct=lt.geometry,Ae=lt.material,Ee=lt.group;if(Ae.side===An&&mt.layers.test(j.layers)){const xt=Ae.side;Ae.side=on,Ae.needsUpdate=!0,en(mt,Z,j,Ct,Ae,Ee),Ae.side=xt,Ae.needsUpdate=!0,je=!0}}je===!0&&(w.updateMultisampleRenderTarget(ge),w.updateRenderTargetMipmap(ge))}S.setRenderTarget(ze),S.setClearColor(A,K),Ke!==void 0&&(j.viewport=Ke),S.toneMapping=Ne}function Qt(E,z,Z){const j=z.isScene===!0?z.overrideMaterial:null;for(let B=0,ge=E.length;B<ge;B++){const be=E[B],ze=be.object,Ne=be.geometry,Ke=j===null?be.material:j,je=be.group;ze.layers.test(Z.layers)&&en(ze,z,Z,Ne,Ke,je)}}function en(E,z,Z,j,B,ge){E.onBeforeRender(S,z,Z,j,B,ge),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),B.onBeforeRender(S,z,Z,j,E,ge),B.transparent===!0&&B.side===An&&B.forceSinglePass===!1?(B.side=on,B.needsUpdate=!0,S.renderBufferDirect(Z,z,j,B,E,ge),B.side=ui,B.needsUpdate=!0,S.renderBufferDirect(Z,z,j,B,E,ge),B.side=An):S.renderBufferDirect(Z,z,j,B,E,ge),E.onAfterRender(S,z,Z,j,B,ge)}function dn(E,z,Z){z.isScene!==!0&&(z=We);const j=Se.get(E),B=f.state.lights,ge=f.state.shadowsArray,be=B.state.version,ze=Ie.getParameters(E,B.state,ge,z,Z),Ne=Ie.getProgramCacheKey(ze);let Ke=j.programs;j.environment=E.isMeshStandardMaterial?z.environment:null,j.fog=z.fog,j.envMap=(E.isMeshStandardMaterial?N:x).get(E.envMap||j.environment),j.envMapRotation=j.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Ke===void 0&&(E.addEventListener("dispose",Xe),Ke=new Map,j.programs=Ke);let je=Ke.get(Ne);if(je!==void 0){if(j.currentProgram===je&&j.lightsStateVersion===be)return tn(E,ze),je}else ze.uniforms=Ie.getUniforms(E),E.onBeforeCompile(ze,S),je=Ie.acquireProgram(ze,Ne),Ke.set(Ne,je),j.uniforms=ze.uniforms;const Oe=j.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Oe.clippingPlanes=fe.uniform),tn(E,ze),j.needsLights=vn(E),j.lightsStateVersion=be,j.needsLights&&(Oe.ambientLightColor.value=B.state.ambient,Oe.lightProbe.value=B.state.probe,Oe.directionalLights.value=B.state.directional,Oe.directionalLightShadows.value=B.state.directionalShadow,Oe.spotLights.value=B.state.spot,Oe.spotLightShadows.value=B.state.spotShadow,Oe.rectAreaLights.value=B.state.rectArea,Oe.ltc_1.value=B.state.rectAreaLTC1,Oe.ltc_2.value=B.state.rectAreaLTC2,Oe.pointLights.value=B.state.point,Oe.pointLightShadows.value=B.state.pointShadow,Oe.hemisphereLights.value=B.state.hemi,Oe.directionalShadowMap.value=B.state.directionalShadowMap,Oe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Oe.spotShadowMap.value=B.state.spotShadowMap,Oe.spotLightMatrix.value=B.state.spotLightMatrix,Oe.spotLightMap.value=B.state.spotLightMap,Oe.pointShadowMap.value=B.state.pointShadowMap,Oe.pointShadowMatrix.value=B.state.pointShadowMatrix),j.currentProgram=je,j.uniformsList=null,je}function gn(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=Sr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function tn(E,z){const Z=Se.get(E);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Xt(E,z,Z,j,B){z.isScene!==!0&&(z=We),w.resetTextureUnits();const ge=z.fog,be=j.isMeshStandardMaterial?z.environment:null,ze=L===null?S.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ha,Ne=(j.isMeshStandardMaterial?N:x).get(j.envMap||be),Ke=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,je=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Oe=!!Z.morphAttributes.position,Qe=!!Z.morphAttributes.normal,lt=!!Z.morphAttributes.color;let mt=hi;j.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(mt=S.toneMapping);const Ct=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ae=Ct!==void 0?Ct.length:0,Ee=Se.get(j),xt=f.state.lights;if($===!0&&(de===!0||E!==M)){const nt=E===M&&j.id===b;fe.setState(j,E,nt)}let Ye=!1;j.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==xt.state.version||Ee.outputColorSpace!==ze||B.isBatchedMesh&&Ee.batching===!1||!B.isBatchedMesh&&Ee.batching===!0||B.isBatchedMesh&&Ee.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ee.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ee.instancing===!1||!B.isInstancedMesh&&Ee.instancing===!0||B.isSkinnedMesh&&Ee.skinning===!1||!B.isSkinnedMesh&&Ee.skinning===!0||B.isInstancedMesh&&Ee.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ee.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ee.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ee.instancingMorph===!1&&B.morphTexture!==null||Ee.envMap!==Ne||j.fog===!0&&Ee.fog!==ge||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==fe.numPlanes||Ee.numIntersection!==fe.numIntersection)||Ee.vertexAlphas!==Ke||Ee.vertexTangents!==je||Ee.morphTargets!==Oe||Ee.morphNormals!==Qe||Ee.morphColors!==lt||Ee.toneMapping!==mt||Ee.morphTargetsCount!==Ae)&&(Ye=!0):(Ye=!0,Ee.__version=j.version);let Mt=Ee.currentProgram;Ye===!0&&(Mt=dn(j,z,B));let Re=!1,De=!1,st=!1;const Ge=Mt.getUniforms(),ct=Ee.uniforms;if(ue.useProgram(Mt.program)&&(Re=!0,De=!0,st=!0),j.id!==b&&(b=j.id,De=!0),Re||M!==E){ue.buffers.depth.getReversed()?(ee.copy(E.projectionMatrix),Ih(ee),kh(ee),Ge.setValue(C,"projectionMatrix",ee)):Ge.setValue(C,"projectionMatrix",E.projectionMatrix),Ge.setValue(C,"viewMatrix",E.matrixWorldInverse);const St=Ge.map.cameraPosition;St!==void 0&&St.setValue(C,ye.setFromMatrixPosition(E.matrixWorld)),xe.logarithmicDepthBuffer&&Ge.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ge.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,De=!0,st=!0)}if(B.isSkinnedMesh){Ge.setOptional(C,B,"bindMatrix"),Ge.setOptional(C,B,"bindMatrixInverse");const nt=B.skeleton;nt&&(nt.boneTexture===null&&nt.computeBoneTexture(),Ge.setValue(C,"boneTexture",nt.boneTexture,w))}B.isBatchedMesh&&(Ge.setOptional(C,B,"batchingTexture"),Ge.setValue(C,"batchingTexture",B._matricesTexture,w),Ge.setOptional(C,B,"batchingIdTexture"),Ge.setValue(C,"batchingIdTexture",B._indirectTexture,w),Ge.setOptional(C,B,"batchingColorTexture"),B._colorsTexture!==null&&Ge.setValue(C,"batchingColorTexture",B._colorsTexture,w));const vt=Z.morphAttributes;if((vt.position!==void 0||vt.normal!==void 0||vt.color!==void 0)&&He.update(B,Z,Mt),(De||Ee.receiveShadow!==B.receiveShadow)&&(Ee.receiveShadow=B.receiveShadow,Ge.setValue(C,"receiveShadow",B.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(ct.envMap.value=Ne,ct.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&z.environment!==null&&(ct.envMapIntensity.value=z.environmentIntensity),De&&(Ge.setValue(C,"toneMappingExposure",S.toneMappingExposure),Ee.needsLights&&Nn(ct,st),ge&&j.fog===!0&&he.refreshFogUniforms(ct,ge),he.refreshMaterialUniforms(ct,j,q,J,f.state.transmissionRenderTarget[E.id]),Sr.upload(C,gn(Ee),ct,w)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Sr.upload(C,gn(Ee),ct,w),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ge.setValue(C,"center",B.center),Ge.setValue(C,"modelViewMatrix",B.modelViewMatrix),Ge.setValue(C,"normalMatrix",B.normalMatrix),Ge.setValue(C,"modelMatrix",B.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const nt=j.uniformsGroups;for(let St=0,ft=nt.length;St<ft;St++){const Vt=nt[St];I.update(Vt,Mt),I.bind(Vt,Mt)}}return Mt}function Nn(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function vn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,z,Z){Se.get(E.texture).__webglTexture=z,Se.get(E.depthTexture).__webglTexture=Z;const j=Se.get(E);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Z===void 0,j.__autoAllocateDepthBuffer||me.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,z){const Z=Se.get(E);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,Z=0){L=E,k=z,P=Z;let j=!0,B=null,ge=!1,be=!1;if(E){const Ne=Se.get(E);if(Ne.__useDefaultFramebuffer!==void 0)ue.bindFramebuffer(C.FRAMEBUFFER,null),j=!1;else if(Ne.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(Ne.__hasExternalTextures)w.rebindTextures(E,Se.get(E.texture).__webglTexture,Se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Oe=E.depthTexture;if(Ne.__boundDepthTexture!==Oe){if(Oe!==null&&Se.has(Oe)&&(E.width!==Oe.image.width||E.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}const Ke=E.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(be=!0);const je=Se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(je[z])?B=je[z][Z]:B=je[z],ge=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?B=Se.get(E).__webglMultisampledFramebuffer:Array.isArray(je)?B=je[Z]:B=je,y.copy(E.viewport),U.copy(E.scissor),F=E.scissorTest}else y.copy(se).multiplyScalar(q).floor(),U.copy(oe).multiplyScalar(q).floor(),F=W;if(ue.bindFramebuffer(C.FRAMEBUFFER,B)&&j&&ue.drawBuffers(E,B),ue.viewport(y),ue.scissor(U),ue.setScissorTest(F),ge){const Ne=Se.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ne.__webglTexture,Z)}else if(be){const Ne=Se.get(E.texture),Ke=z||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ne.__webglTexture,Z||0,Ke)}b=-1},this.readRenderTargetPixels=function(E,z,Z,j,B,ge,be){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(ze=ze[be]),ze){ue.bindFramebuffer(C.FRAMEBUFFER,ze);try{const Ne=E.texture,Ke=Ne.format,je=Ne.type;if(!xe.textureFormatReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-j&&Z>=0&&Z<=E.height-B&&C.readPixels(z,Z,j,B,H.convert(Ke),H.convert(je),ge)}finally{const Ne=L!==null?Se.get(L).__webglFramebuffer:null;ue.bindFramebuffer(C.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(E,z,Z,j,B,ge,be){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(ze=ze[be]),ze){const Ne=E.texture,Ke=Ne.format,je=Ne.type;if(!xe.textureFormatReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=E.width-j&&Z>=0&&Z<=E.height-B){ue.bindFramebuffer(C.FRAMEBUFFER,ze);const Oe=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Oe),C.bufferData(C.PIXEL_PACK_BUFFER,ge.byteLength,C.STREAM_READ),C.readPixels(z,Z,j,B,H.convert(Ke),H.convert(je),0);const Qe=L!==null?Se.get(L).__webglFramebuffer:null;ue.bindFramebuffer(C.FRAMEBUFFER,Qe);const lt=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Dh(C,lt,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Oe),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ge),C.deleteBuffer(Oe),C.deleteSync(lt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,z=null,Z=0){E.isTexture!==!0&&(Ta("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1]);const j=Math.pow(2,-Z),B=Math.floor(E.image.width*j),ge=Math.floor(E.image.height*j),be=z!==null?z.x:0,ze=z!==null?z.y:0;w.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,Z,0,0,be,ze,B,ge),ue.unbindTexture()},this.copyTextureToTexture=function(E,z,Z=null,j=null,B=0){E.isTexture!==!0&&(Ta("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,E=arguments[1],z=arguments[2],B=arguments[3]||0,Z=null);let ge,be,ze,Ne,Ke,je,Oe,Qe,lt;const mt=E.isCompressedTexture?E.mipmaps[B]:E.image;Z!==null?(ge=Z.max.x-Z.min.x,be=Z.max.y-Z.min.y,ze=Z.isBox3?Z.max.z-Z.min.z:1,Ne=Z.min.x,Ke=Z.min.y,je=Z.isBox3?Z.min.z:0):(ge=mt.width,be=mt.height,ze=mt.depth||1,Ne=0,Ke=0,je=0),j!==null?(Oe=j.x,Qe=j.y,lt=j.z):(Oe=0,Qe=0,lt=0);const Ct=H.convert(z.format),Ae=H.convert(z.type);let Ee;z.isData3DTexture?(w.setTexture3D(z,0),Ee=C.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(w.setTexture2DArray(z,0),Ee=C.TEXTURE_2D_ARRAY):(w.setTexture2D(z,0),Ee=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,z.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,z.unpackAlignment);const xt=C.getParameter(C.UNPACK_ROW_LENGTH),Ye=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Mt=C.getParameter(C.UNPACK_SKIP_PIXELS),Re=C.getParameter(C.UNPACK_SKIP_ROWS),De=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,mt.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,mt.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ne),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ke),C.pixelStorei(C.UNPACK_SKIP_IMAGES,je);const st=E.isDataArrayTexture||E.isData3DTexture,Ge=z.isDataArrayTexture||z.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const ct=Se.get(E),vt=Se.get(z),nt=Se.get(ct.__renderTarget),St=Se.get(vt.__renderTarget);ue.bindFramebuffer(C.READ_FRAMEBUFFER,nt.__webglFramebuffer),ue.bindFramebuffer(C.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let ft=0;ft<ze;ft++)st&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Se.get(E).__webglTexture,B,je+ft),E.isDepthTexture?(Ge&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Se.get(z).__webglTexture,B,lt+ft),C.blitFramebuffer(Ne,Ke,ge,be,Oe,Qe,ge,be,C.DEPTH_BUFFER_BIT,C.NEAREST)):Ge?C.copyTexSubImage3D(Ee,B,Oe,Qe,lt+ft,Ne,Ke,ge,be):C.copyTexSubImage2D(Ee,B,Oe,Qe,lt+ft,Ne,Ke,ge,be);ue.bindFramebuffer(C.READ_FRAMEBUFFER,null),ue.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Ge?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(Ee,B,Oe,Qe,lt,ge,be,ze,Ct,Ae,mt.data):z.isCompressedArrayTexture?C.compressedTexSubImage3D(Ee,B,Oe,Qe,lt,ge,be,ze,Ct,mt.data):C.texSubImage3D(Ee,B,Oe,Qe,lt,ge,be,ze,Ct,Ae,mt):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,B,Oe,Qe,ge,be,Ct,Ae,mt.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,B,Oe,Qe,mt.width,mt.height,Ct,mt.data):C.texSubImage2D(C.TEXTURE_2D,B,Oe,Qe,ge,be,Ct,Ae,mt);C.pixelStorei(C.UNPACK_ROW_LENGTH,xt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ye),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Mt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Re),C.pixelStorei(C.UNPACK_SKIP_IMAGES,De),B===0&&z.generateMipmaps&&C.generateMipmap(Ee),ue.unbindTexture()},this.copyTextureToTexture3D=function(E,z,Z=null,j=null,B=0){return E.isTexture!==!0&&(Ta("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,j=arguments[1]||null,E=arguments[2],z=arguments[3],B=arguments[4]||0),Ta('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,Z,j,B)},this.initRenderTarget=function(E){Se.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),ue.unbindTexture()},this.resetState=function(){k=0,P=0,L=null,ue.reset(),R.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}class Co{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(e),this.density=t}clone(){return new Co(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class qg extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ad extends Li{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new it(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const wr=new D,Ar=new D,Ol=new Et,Ma=new Ir,hr=new Dr,us=new D,Bl=new D;class Xg extends qt{constructor(e=new mn,t=new ad){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let a=1,r=t.count;a<r;a++)wr.fromBufferAttribute(t,a-1),Ar.fromBufferAttribute(t,a),n[a]=n[a-1],n[a]+=wr.distanceTo(Ar);e.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,a=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(a),hr.radius+=r,e.ray.intersectsSphere(hr)===!1)return;Ol.copy(a).invert(),Ma.copy(e.ray).applyMatrix4(Ol);const s=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=s*s,c=this.isLineSegments?2:1,p=n.index,u=n.attributes.position;if(p!==null){const m=Math.max(0,o.start),v=Math.min(p.count,o.start+o.count);for(let _=m,d=v-1;_<d;_+=c){const f=p.getX(_),T=p.getX(_+1),g=ur(this,e,Ma,l,f,T);g&&t.push(g)}if(this.isLineLoop){const _=p.getX(v-1),d=p.getX(m),f=ur(this,e,Ma,l,_,d);f&&t.push(f)}}else{const m=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let _=m,d=v-1;_<d;_+=c){const f=ur(this,e,Ma,l,_,_+1);f&&t.push(f)}if(this.isLineLoop){const _=ur(this,e,Ma,l,v-1,m);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const a=t[n[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=a.length;r<o;r++){const s=a[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=r}}}}}function ur(i,e,t,n,a,r){const o=i.geometry.attributes.position;if(wr.fromBufferAttribute(o,a),Ar.fromBufferAttribute(o,r),t.distanceSqToSegment(wr,Ar,us,Bl)>n)return;us.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(us);if(!(l<e.near||l>e.far))return{distance:l,point:Bl.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const zl=new D,Hl=new D;class $g extends Xg{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let a=0,r=t.count;a<r;a+=2)zl.fromBufferAttribute(t,a),Hl.fromBufferAttribute(t,a+1),n[a]=a===0?0:n[a-1],n[a+1]=n[a]+zl.distanceTo(Hl);e.setAttribute("lineDistance",new Rt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Zn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,a=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(a),t.push(r),a=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const n=this.getLengths();let a=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let s=0,l=r-1,c;for(;s<=l;)if(a=Math.floor(s+(l-s)/2),c=n[a]-o,c<0)s=a+1;else if(c>0)l=a-1;else{l=a;break}if(a=l,n[a]===o)return a/(r-1);const p=n[a],u=n[a+1]-p,m=(o-p)/u;return(a+m)/(r-1)}getTangent(e,t){let a=e-1e-4,r=e+1e-4;a<0&&(a=0),r>1&&(r=1);const o=this.getPoint(a),s=this.getPoint(r),l=t||(o.isVector2?new Ve:new D);return l.copy(s).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){const n=new D,a=[],r=[],o=[],s=new D,l=new Et;for(let m=0;m<=e;m++){const v=m/e;a[m]=this.getTangentAt(v,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const p=Math.abs(a[0].x),h=Math.abs(a[0].y),u=Math.abs(a[0].z);p<=c&&(c=p,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),u<=c&&n.set(0,0,1),s.crossVectors(a[0],n).normalize(),r[0].crossVectors(a[0],s),o[0].crossVectors(a[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),s.crossVectors(a[m-1],a[m]),s.length()>Number.EPSILON){s.normalize();const v=Math.acos(zt(a[m-1].dot(a[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(s,v))}o[m].crossVectors(a[m],r[m])}if(t===!0){let m=Math.acos(zt(r[0].dot(r[e]),-1,1));m/=e,a[0].dot(s.crossVectors(r[0],r[e]))>0&&(m=-m);for(let v=1;v<=e;v++)r[v].applyMatrix4(l.makeRotationAxis(a[v],m*v)),o[v].crossVectors(a[v],r[v])}return{tangents:a,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class rd extends Zn{constructor(e=0,t=0,n=1,a=1,r=0,o=Math.PI*2,s=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=a,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=s,this.aRotation=l}getPoint(e,t=new Ve){const n=t,a=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=a;for(;r>a;)r-=a;r<Number.EPSILON&&(o?r=0:r=a),this.aClockwise===!0&&!o&&(r===a?r=-a:r=r-a);const s=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(s),c=this.aY+this.yRadius*Math.sin(s);if(this.aRotation!==0){const p=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*p-m*h+this.aX,c=u*h+m*p+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Kg extends rd{constructor(e,t,n,a,r,o){super(e,t,n,n,a,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Ro(){let i=0,e=0,t=0,n=0;function a(r,o,s,l){i=r,e=s,t=-3*r+3*o-2*s-l,n=2*r-2*o+s+l}return{initCatmullRom:function(r,o,s,l,c){a(o,s,c*(s-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,s,l,c,p,h){let u=(o-r)/c-(s-r)/(c+p)+(s-o)/p,m=(s-o)/p-(l-o)/(p+h)+(l-s)/h;u*=p,m*=p,a(o,s,u,m)},calc:function(r){const o=r*r,s=o*r;return i+e*r+t*o+n*s}}}const fr=new D,fs=new Ro,ps=new Ro,ms=new Ro;class sd extends Zn{constructor(e=[],t=!1,n="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=a}getPoint(e,t=new D){const n=t,a=this.points,r=a.length,o=(r-(this.closed?0:1))*e;let s=Math.floor(o),l=o-s;this.closed?s+=s>0?0:(Math.floor(Math.abs(s)/r)+1)*r:l===0&&s===r-1&&(s=r-2,l=1);let c,p;this.closed||s>0?c=a[(s-1)%r]:(fr.subVectors(a[0],a[1]).add(a[0]),c=fr);const h=a[s%r],u=a[(s+1)%r];if(this.closed||s+2<r?p=a[(s+2)%r]:(fr.subVectors(a[r-1],a[r-2]).add(a[r-1]),p=fr),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(h),m),_=Math.pow(h.distanceToSquared(u),m),d=Math.pow(u.distanceToSquared(p),m);_<1e-4&&(_=1),v<1e-4&&(v=_),d<1e-4&&(d=_),fs.initNonuniformCatmullRom(c.x,h.x,u.x,p.x,v,_,d),ps.initNonuniformCatmullRom(c.y,h.y,u.y,p.y,v,_,d),ms.initNonuniformCatmullRom(c.z,h.z,u.z,p.z,v,_,d)}else this.curveType==="catmullrom"&&(fs.initCatmullRom(c.x,h.x,u.x,p.x,this.tension),ps.initCatmullRom(c.y,h.y,u.y,p.y,this.tension),ms.initCatmullRom(c.z,h.z,u.z,p.z,this.tension));return n.set(fs.calc(l),ps.calc(l),ms.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const a=e.points[t];this.points.push(a.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const a=this.points[t];e.points.push(a.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const a=e.points[t];this.points.push(new D().fromArray(a))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Gl(i,e,t,n,a){const r=(n-e)*.5,o=(a-t)*.5,s=i*i,l=i*s;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*s+r*i+t}function Yg(i,e){const t=1-i;return t*t*e}function jg(i,e){return 2*(1-i)*i*e}function Zg(i,e){return i*i*e}function Da(i,e,t,n){return Yg(i,e)+jg(i,t)+Zg(i,n)}function Jg(i,e){const t=1-i;return t*t*t*e}function Qg(i,e){const t=1-i;return 3*t*t*i*e}function e0(i,e){return 3*(1-i)*i*i*e}function t0(i,e){return i*i*i*e}function Ia(i,e,t,n,a){return Jg(i,e)+Qg(i,t)+e0(i,n)+t0(i,a)}class n0 extends Zn{constructor(e=new Ve,t=new Ve,n=new Ve,a=new Ve){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=a}getPoint(e,t=new Ve){const n=t,a=this.v0,r=this.v1,o=this.v2,s=this.v3;return n.set(Ia(e,a.x,r.x,o.x,s.x),Ia(e,a.y,r.y,o.y,s.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class i0 extends Zn{constructor(e=new D,t=new D,n=new D,a=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=a}getPoint(e,t=new D){const n=t,a=this.v0,r=this.v1,o=this.v2,s=this.v3;return n.set(Ia(e,a.x,r.x,o.x,s.x),Ia(e,a.y,r.y,o.y,s.y),Ia(e,a.z,r.z,o.z,s.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class a0 extends Zn{constructor(e=new Ve,t=new Ve){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ve){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ve){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class r0 extends Zn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class s0 extends Zn{constructor(e=new Ve,t=new Ve,n=new Ve){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ve){const n=t,a=this.v0,r=this.v1,o=this.v2;return n.set(Da(e,a.x,r.x,o.x),Da(e,a.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class od extends Zn{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,a=this.v0,r=this.v1,o=this.v2;return n.set(Da(e,a.x,r.x,o.x),Da(e,a.y,r.y,o.y),Da(e,a.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class o0 extends Zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ve){const n=t,a=this.points,r=(a.length-1)*e,o=Math.floor(r),s=r-o,l=a[o===0?o:o-1],c=a[o],p=a[o>a.length-2?a.length-1:o+1],h=a[o>a.length-3?a.length-1:o+2];return n.set(Gl(s,l.x,c.x,p.x,h.x),Gl(s,l.y,c.y,p.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const a=e.points[t];this.points.push(a.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const a=this.points[t];e.points.push(a.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const a=e.points[t];this.points.push(new Ve().fromArray(a))}return this}}var l0=Object.freeze({__proto__:null,ArcCurve:Kg,CatmullRomCurve3:sd,CubicBezierCurve:n0,CubicBezierCurve3:i0,EllipseCurve:rd,LineCurve:a0,LineCurve3:r0,QuadraticBezierCurve:s0,QuadraticBezierCurve3:od,SplineCurve:o0});class _n extends mn{constructor(e=1,t=1,n=1,a=32,r=1,o=!1,s=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:a,heightSegments:r,openEnded:o,thetaStart:s,thetaLength:l};const c=this;a=Math.floor(a),r=Math.floor(r);const p=[],h=[],u=[],m=[];let v=0;const _=[],d=n/2;let f=0;T(),o===!1&&(e>0&&g(!0),t>0&&g(!1)),this.setIndex(p),this.setAttribute("position",new Rt(h,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(m,2));function T(){const S=new D,O=new D;let k=0;const P=(t-e)/n;for(let L=0;L<=r;L++){const b=[],M=L/r,y=M*(t-e)+e;for(let U=0;U<=a;U++){const F=U/a,A=F*l+s,K=Math.sin(A),G=Math.cos(A);O.x=y*K,O.y=-M*n+d,O.z=y*G,h.push(O.x,O.y,O.z),S.set(K,P,G).normalize(),u.push(S.x,S.y,S.z),m.push(F,1-M),b.push(v++)}_.push(b)}for(let L=0;L<a;L++)for(let b=0;b<r;b++){const M=_[b][L],y=_[b+1][L],U=_[b+1][L+1],F=_[b][L+1];(e>0||b!==0)&&(p.push(M,y,F),k+=3),(t>0||b!==r-1)&&(p.push(y,U,F),k+=3)}c.addGroup(f,k,0),f+=k}function g(S){const O=v,k=new Ve,P=new D;let L=0;const b=S===!0?e:t,M=S===!0?1:-1;for(let U=1;U<=a;U++)h.push(0,d*M,0),u.push(0,M,0),m.push(.5,.5),v++;const y=v;for(let U=0;U<=a;U++){const A=U/a*l+s,K=Math.cos(A),G=Math.sin(A);P.x=b*G,P.y=d*M,P.z=b*K,h.push(P.x,P.y,P.z),u.push(0,M,0),k.x=K*.5+.5,k.y=G*.5*M+.5,m.push(k.x,k.y),v++}for(let U=0;U<a;U++){const F=O+U,A=y+U;S===!0?p.push(A,A+1,F):p.push(A+1,A,F),L+=3}c.addGroup(f,L,S===!0?1:2),f+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ka extends mn{constructor(e=1,t=32,n=16,a=0,r=Math.PI*2,o=0,s=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:a,phiLength:r,thetaStart:o,thetaLength:s},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+s,Math.PI);let c=0;const p=[],h=new D,u=new D,m=[],v=[],_=[],d=[];for(let f=0;f<=n;f++){const T=[],g=f/n;let S=0;f===0&&o===0?S=.5/t:f===n&&l===Math.PI&&(S=-.5/t);for(let O=0;O<=t;O++){const k=O/t;h.x=-e*Math.cos(a+k*r)*Math.sin(o+g*s),h.y=e*Math.cos(o+g*s),h.z=e*Math.sin(a+k*r)*Math.sin(o+g*s),v.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),d.push(k+S,1-g),T.push(c++)}p.push(T)}for(let f=0;f<n;f++)for(let T=0;T<t;T++){const g=p[f][T+1],S=p[f][T],O=p[f+1][T],k=p[f+1][T+1];(f!==0||o>0)&&m.push(g,S,k),(f!==n-1||l<Math.PI)&&m.push(S,O,k)}this.setIndex(m),this.setAttribute("position",new Rt(v,3)),this.setAttribute("normal",new Rt(_,3)),this.setAttribute("uv",new Rt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ka(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ei extends mn{constructor(e=1,t=.4,n=12,a=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:a,arc:r},n=Math.floor(n),a=Math.floor(a);const o=[],s=[],l=[],c=[],p=new D,h=new D,u=new D;for(let m=0;m<=n;m++)for(let v=0;v<=a;v++){const _=v/a*r,d=m/n*Math.PI*2;h.x=(e+t*Math.cos(d))*Math.cos(_),h.y=(e+t*Math.cos(d))*Math.sin(_),h.z=t*Math.sin(d),s.push(h.x,h.y,h.z),p.x=e*Math.cos(_),p.y=e*Math.sin(_),u.subVectors(h,p).normalize(),l.push(u.x,u.y,u.z),c.push(v/a),c.push(m/n)}for(let m=1;m<=n;m++)for(let v=1;v<=a;v++){const _=(a+1)*m+v-1,d=(a+1)*(m-1)+v-1,f=(a+1)*(m-1)+v,T=(a+1)*m+v;o.push(_,d,T),o.push(d,f,T)}this.setIndex(o),this.setAttribute("position",new Rt(s,3)),this.setAttribute("normal",new Rt(l,3)),this.setAttribute("uv",new Rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Po extends mn{constructor(e=new od(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,a=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:a,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const s=new D,l=new D,c=new Ve;let p=new D;const h=[],u=[],m=[],v=[];_(),this.setIndex(v),this.setAttribute("position",new Rt(h,3)),this.setAttribute("normal",new Rt(u,3)),this.setAttribute("uv",new Rt(m,2));function _(){for(let g=0;g<t;g++)d(g);d(r===!1?t:0),T(),f()}function d(g){p=e.getPointAt(g/t,p);const S=o.normals[g],O=o.binormals[g];for(let k=0;k<=a;k++){const P=k/a*Math.PI*2,L=Math.sin(P),b=-Math.cos(P);l.x=b*S.x+L*O.x,l.y=b*S.y+L*O.y,l.z=b*S.z+L*O.z,l.normalize(),u.push(l.x,l.y,l.z),s.x=p.x+n*l.x,s.y=p.y+n*l.y,s.z=p.z+n*l.z,h.push(s.x,s.y,s.z)}}function f(){for(let g=1;g<=t;g++)for(let S=1;S<=a;S++){const O=(a+1)*(g-1)+(S-1),k=(a+1)*g+(S-1),P=(a+1)*g+S,L=(a+1)*(g-1)+S;v.push(O,k,L),v.push(k,P,L)}}function T(){for(let g=0;g<=t;g++)for(let S=0;S<=a;S++)c.x=g/t,c.y=S/a,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Po(new l0[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class c0 extends Li{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new it(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}}class gt extends Li{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oc,this.normalScale=new Ve(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gs extends gt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ve(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new it(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new it(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new it(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ld extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class d0 extends ld{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const vs=new Et,Vl=new D,Wl=new D;class h0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ve(512,512),this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wo,this._frameExtents=new Ve(1,1),this._viewportCount=1,this._viewports=[new Pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Vl.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vl),Wl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wl),t.updateMatrixWorld(),vs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vs),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class u0 extends h0{constructor(){super(new Jc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ys extends ld{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new u0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const ql=new Et;class f0{constructor(e,t,n=0,a=1/0){this.ray=new Ir(e,t),this.near=n,this.far=a,this.camera=null,this.layers=new To,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ql.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ql),this}intersectObject(e,t=!0,n=[]){return fo(e,this,n,t),n.sort(Xl),n}intersectObjects(e,t=!0,n=[]){for(let a=0,r=e.length;a<r;a++)fo(e[a],this,n,t);return n.sort(Xl),n}}function Xl(i,e){return i.distance-e.distance}function fo(i,e,t,n){let a=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(a=!1),a===!0&&n===!0){const r=i.children;for(let o=0,s=r.length;o<s;o++)fo(r[o],e,t,!0)}}class $l{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(zt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class p0 extends $g{constructor(e=10,t=10,n=4473924,a=8947848){n=new it(n),a=new it(a);const r=t/2,o=e/t,s=e/2,l=[],c=[];for(let u=0,m=0,v=-s;u<=t;u++,v+=o){l.push(-s,0,v,s,0,v),l.push(v,0,-s,v,0,s);const _=u===r?n:a;_.toArray(c,m),m+=3,_.toArray(c,m),m+=3,_.toArray(c,m),m+=3,_.toArray(c,m),m+=3}const p=new mn;p.setAttribute("position",new Rt(l,3)),p.setAttribute("color",new Rt(c,3));const h=new ad({vertexColors:!0,toneMapped:!1});super(p,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class m0 extends Pi{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vo);const Kl={type:"change"},Lo={type:"start"},cd={type:"end"},pr=new Ir,Yl=new si,g0=Math.cos(70*zc.DEG2RAD),Bt=new D,sn=2*Math.PI,_t={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},_s=1e-6;class v0 extends m0{constructor(e,t=null){super(e,t),this.state=_t.NONE,this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ta.ROTATE,MIDDLE:ta.DOLLY,RIGHT:ta.PAN},this.touches={ONE:Ji.ROTATE,TWO:Ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new D,this._lastQuaternion=new Ri,this._lastTargetPosition=new D,this._quat=new Ri().setFromUnitVectors(e.up,new D(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $l,this._sphericalDelta=new $l,this._scale=1,this._panOffset=new D,this._rotateStart=new Ve,this._rotateEnd=new Ve,this._rotateDelta=new Ve,this._panStart=new Ve,this._panEnd=new Ve,this._panDelta=new Ve,this._dollyStart=new Ve,this._dollyEnd=new Ve,this._dollyDelta=new Ve,this._dollyDirection=new D,this._mouse=new Ve,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=_0.bind(this),this._onPointerDown=y0.bind(this),this._onPointerUp=x0.bind(this),this._onContextMenu=A0.bind(this),this._onMouseWheel=b0.bind(this),this._onKeyDown=E0.bind(this),this._onTouchStart=T0.bind(this),this._onTouchMove=w0.bind(this),this._onMouseDown=S0.bind(this),this._onMouseMove=M0.bind(this),this._interceptControlDown=C0.bind(this),this._interceptControlUp=R0.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Kl),this.update(),this.state=_t.NONE}update(e=null){const t=this.object.position;Bt.copy(t).sub(this.target),Bt.applyQuaternion(this._quat),this._spherical.setFromVector3(Bt),this.autoRotate&&this.state===_t.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(n)&&isFinite(a)&&(n<-Math.PI?n+=sn:n>Math.PI&&(n-=sn),a<-Math.PI?a+=sn:a>Math.PI&&(a-=sn),n<=a?this._spherical.theta=Math.max(n,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+a)/2?Math.max(n,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Bt.setFromSpherical(this._spherical),Bt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Bt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const s=Bt.length();o=this._clampDistance(s*this._scale);const l=s-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const s=new D(this._mouse.x,this._mouse.y,0);s.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new D(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(s),this.object.updateMatrixWorld(),o=Bt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(pr.origin.copy(this.object.position),pr.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(pr.direction))<g0?this.object.lookAt(this.target):(Yl.setFromNormalAndCoplanarPoint(this.object.up,this.target),pr.intersectPlane(Yl,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>_s||8*(1-this._lastQuaternion.dot(this.object.quaternion))>_s||this._lastTargetPosition.distanceToSquared(this.target)>_s?(this.dispatchEvent(Kl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?sn/60*this.autoRotateSpeed*e:sn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Bt.setFromMatrixColumn(t,0),Bt.multiplyScalar(-e),this._panOffset.add(Bt)}_panUp(e,t){this.screenSpacePanning===!0?Bt.setFromMatrixColumn(t,1):(Bt.setFromMatrixColumn(t,0),Bt.crossVectors(this.object.up,Bt)),Bt.multiplyScalar(e),this._panOffset.add(Bt)}_pan(e,t){const n=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;Bt.copy(a).sub(this.target);let r=Bt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/n.clientHeight,this.object.matrix),this._panUp(2*t*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),a=e-n.left,r=t-n.top,o=n.width,s=n.height;this._mouse.x=a/o*2-1,this._mouse.y=-(r/s)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-sn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(n,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(n,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,a=e.pageY-t.y,r=Math.sqrt(n*n+a*a);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),a=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateEnd.set(a,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(sn*this._rotateDelta.x/t.clientHeight),this._rotateUp(sn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(n,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),n=e.pageX-t.x,a=e.pageY-t.y,r=Math.sqrt(n*n+a*a);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(e.pageX+t.x)*.5,s=(e.pageY+t.y)*.5;this._updateZoomParameters(o,s)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ve,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function y0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function _0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function x0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(cd),this.state=_t.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function S0(i){let e;switch(i.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ta.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=_t.DOLLY;break;case ta.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_t.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_t.ROTATE}break;case ta.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=_t.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=_t.PAN}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(Lo)}function M0(i){switch(this.state){case _t.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case _t.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case _t.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function b0(i){this.enabled===!1||this.enableZoom===!1||this.state!==_t.NONE||(i.preventDefault(),this.dispatchEvent(Lo),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(cd))}function E0(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function T0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ji.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=_t.TOUCH_ROTATE;break;case Ji.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=_t.TOUCH_PAN;break;default:this.state=_t.NONE}break;case 2:switch(this.touches.TWO){case Ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=_t.TOUCH_DOLLY_PAN;break;case Ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=_t.TOUCH_DOLLY_ROTATE;break;default:this.state=_t.NONE}break;default:this.state=_t.NONE}this.state!==_t.NONE&&this.dispatchEvent(Lo)}function w0(i){switch(this._trackPointer(i),this.state){case _t.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case _t.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case _t.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case _t.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=_t.NONE}}function A0(i){this.enabled!==!1&&i.preventDefault()}function C0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function R0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const jl=["ladder-frame","steering-4ws","front-axle","leaf-suspension","tow-coupler","battery-bay","traction-motor","brake-system","solar-canopy"],P0={trackWidth:1.85,overallWidth:2.05,frameWidth:.92,railHeight:.16,railWidth:.08,frameBottomY:.48,tireRadius:.36,tireWidth:.21,couplerY:.48,tractorFrontAxleX:4.7,tractorRearAxleX:1.7,tractorFrontEdgeX:5.45,tractorRearEdgeX:.95,hitchX:.72,coachFrontEdgeX:-.6,coachFrontAxleX:-1.6,coachRearAxleX:-4.8,coachRearEdgeX:-5.8},L0={trackWidth:.86,overallWidth:.98,frameWidth:.48,railSize:.0508,frameBottomY:.28,tireRadius:.203,tireWidth:.165,couplerY:.28,tractorFrontAxleX:1.985,tractorRearAxleX:.735,tractorFrontEdgeX:2.285,tractorRearEdgeX:.435,hitchX:.3,coachFrontEdgeX:-.18,coachFrontAxleX:-.58,coachRearAxleX:-1.83,coachRearEdgeX:-2.23},Aa=new D(0,1,0);function Zl(i,e,t){return Math.max(e,Math.min(t,i))}function xs(i,e,t){return i+(e-i)*t}function jt(i,e,t,n=.016){const a=new D().subVectors(t,e),r=a.length();r<1e-5||(i.position.copy(e).addScaledVector(a,.5),i.quaternion.setFromUnitVectors(Aa,a.normalize()),i.scale.set(n/.016,r,n/.016))}function Jl(i,e,t){if(Math.abs(i)<1e-4)return{left:0,right:0};const n=Math.sign(i),a=Math.abs(i),r=e/Math.tan(a),o=n*Math.atan(e/Math.max(.25,r-t*.5)),s=n*Math.atan(e/(r+t*.5));return n>0?{left:o,right:s}:{left:s,right:o}}function D0(i,e){if(!i)throw new Error("createChassis3DView requires a valid container element.");const t=new qg;t.background=new it(725536),t.fog=new Co(725536,.022);const n=Math.max(1,i.clientWidth||800),a=Math.max(1,i.clientHeight||520),r={"mali-full":{pos:new D(7.4,4.4,8.6),target:new D(-.2,.95,0),minDist:2.6,maxDist:24},"us-mini":{pos:new D(3.3,2.05,3.8),target:new D(-.05,.55,0),minDist:1.2,maxDist:14}};let o="mali-full";const s=new Sn(42,n/a,.08,120);s.position.copy(r["mali-full"].pos);const l=new Wg({antialias:!0,powerPreference:"high-performance"});l.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),l.setSize(n,a),l.shadowMap.enabled=!0,l.shadowMap.type=Ec,l.toneMapping=wc,l.toneMappingExposure=1.12,l.domElement.style.display="block",l.domElement.style.width="100%",l.domElement.style.height="100%",l.domElement.style.outline="none",i.appendChild(l.domElement);const c=new v0(s,l.domElement);c.enableDamping=!0,c.dampingFactor=.07,c.minDistance=r["mali-full"].minDist,c.maxDistance=r["mali-full"].maxDist,c.maxPolarAngle=Math.PI*.495,c.target.copy(r["mali-full"].target),c.update();const p=new d0(14412542,1976635,.85);t.add(p);const h=new ys(16775149,1.9);h.position.set(10,14,9),h.castShadow=!0,h.shadow.mapSize.set(2048,2048),h.shadow.camera.near=1,h.shadow.camera.far=40,h.shadow.camera.left=-9,h.shadow.camera.right=9,h.shadow.camera.top=7,h.shadow.camera.bottom=-7,h.shadow.bias=-5e-4,t.add(h);const u=new ys(3718648,.75);u.position.set(-10,6,-8),t.add(u);const m=new ys(9741240,.35);m.position.set(0,-4,4),t.add(m);const v=new p0(24,48,3359061,1976635);v.position.y=.001,t.add(v);const _=new Je(new za(36,36),new c0({opacity:.34}));_.rotation.x=-Math.PI/2,_.receiveShadow=!0,t.add(_);const d={geometries:new Set,materials:new Set};function f(ne){return d.geometries.add(ne),ne}function T(ne){return d.materials.add(ne),ne}const g={s355Steel:T(new gt({color:3359061,metalness:.72,roughness:.38})),galvanizedA36:T(new gt({color:9741240,metalness:.78,roughness:.28})),gussetSteel:T(new gt({color:4674921,metalness:.65,roughness:.42})),axleBeam:T(new gt({color:1976635,metalness:.65,roughness:.45})),machinedSteel:T(new gt({color:13358561,metalness:.88,roughness:.22})),chrome:T(new gt({color:15857145,metalness:.96,roughness:.12})),steeringRod:T(new gt({color:16096779,metalness:.55,roughness:.32})),steeringKnuckle:T(new gt({color:14251782,metalness:.6,roughness:.35})),tireRubber:T(new gt({color:1513757,metalness:.06,roughness:.88})),wheelRim:T(new gt({color:9741240,metalness:.78,roughness:.3})),turfRimWhite:T(new gt({color:14870768,metalness:.35,roughness:.35})),leafSpring:T(new gt({color:1981023,metalness:.6,roughness:.4})),damperBlue:T(new gt({color:165063,metalness:.5,roughness:.35})),couplerOrange:T(new gt({color:15357964,metalness:.55,roughness:.35})),batteryHousing:T(new gt({color:1013358,metalness:.45,roughness:.42})),golfBatteryBlue:T(new gt({color:1920728,metalness:.3,roughness:.42})),batteryLid:T(new gt({color:1976635,metalness:.55,roughness:.35})),hvCable:T(new gt({color:16347926,metalness:.2,roughness:.5})),pmsmBody:T(new gt({color:959977,metalness:.6,roughness:.3})),dieselBlock:T(new gt({color:6583435,metalness:.72,roughness:.42})),dieselValve:T(new gt({color:12131356,metalness:.45,roughness:.4})),predatorRed:T(new gt({color:14427686,metalness:.35,roughness:.36})),dieselTank:T(new gt({color:4144966,metalness:.65,roughness:.38})),brakeTankBlue:T(new gt({color:2450411,metalness:.45,roughness:.38})),brakeCaliper:T(new gt({color:14427686,metalness:.5,roughness:.35})),brakeDisc:T(new gt({color:10265519,metalness:.85,roughness:.25})),bodyShell:T(new gs({color:16096779,metalness:.15,roughness:.25,transparent:!0,opacity:.26,depthWrite:!1,side:An})),miniBodyShell:T(new gs({color:3718648,metalness:.2,roughness:.25,transparent:!0,opacity:.24,depthWrite:!1,side:An})),bodyGlass:T(new gs({color:12248829,metalness:.1,roughness:.1,transparent:!0,opacity:.34,depthWrite:!1})),seatFabric:T(new gt({color:1982639,metalness:.1,roughness:.75})),solarFrame:T(new gt({color:14870768,metalness:.8,roughness:.25})),solarCell:T(new gt({color:988970,metalness:.55,roughness:.18})),solarGrid:T(new gt({color:3718648,metalness:.8,roughness:.2})),headlight:T(new gt({color:16707722,emissive:16707722,emissiveIntensity:.6,roughness:.2}))},S=new Ze;t.add(S);const O={frame:new Ze,axles4ws:new Ze,suspension:new Ze,powertrain:new Ze,bodyShell:new Ze,solarRoof:new Ze};Object.values(O).forEach(ne=>S.add(ne));const k={"mali-full":[],"us-mini":[]};function P(ne,H){const R=new Ze;return R.visible=H===o,O[ne].add(R),k[H].push(R),R}const L={"mali-full":[],"us-mini":[]};function b(ne,H,R){L[ne].push({group:H,basePos:H.position.clone(),offset:R.clone()})}const M={"mali-full":new Map(jl.map(ne=>[ne,[]])),"us-mini":new Map(jl.map(ne=>[ne,[]]))};function y(ne,H,R){const I=M[ne];return H.traverse(ce=>{ce.isMesh&&(ce.userData.calloutId=R,ce.castShadow=!0,ce.receiveShadow=!0,I.has(R)&&I.get(R).push(ce))}),H}const U=f(new _n(.016,.016,1,12)),F=f(new fa(1,1,1));function A(ne,H,R,I,ce=0,X=0,ae=0){const _e=new Je(F,I);return _e.scale.set(ne,H,R),_e.position.set(ce,X,ae),_e}function K(ne,H,R,I,ce=18){const X=f(new _n(ne,H,R,ce));return new Je(X,I)}const G={"mali-full":[],"us-mini":[]};let J=null,q=null,pe=null,Q=null,se=null,oe=null;(function(){const H="mali-full",R=P0,I=P("frame",H);b(H,I,new D(0,0,0));function ce(Re,De,st){const Ge=new Ze,ct=Re-De,vt=(Re+De)*.5,nt=R.frameBottomY+R.railHeight*.5,St=R.frameWidth*.5;return[-St,St].forEach(ft=>{const Vt=Math.sign(ft);Ge.add(A(ct,R.railHeight,.012,g.s355Steel,vt,nt,ft)),Ge.add(A(ct,.012,R.railWidth,g.s355Steel,vt,R.frameBottomY+R.railHeight-.006,ft-Vt*(R.railWidth*.5-.006))),Ge.add(A(ct,.012,R.railWidth,g.s355Steel,vt,R.frameBottomY+.006,ft-Vt*(R.railWidth*.5-.006)))}),Ge.add(A(.08,R.railHeight,R.frameWidth+.14,g.s355Steel,Re-.04,nt,0)),Ge.add(A(.08,R.railHeight,R.frameWidth+.14,g.s355Steel,De+.04,nt,0)),st.forEach((ft,Vt)=>{if(Vt%2===0){const Dt=K(.036,.036,R.frameWidth-.02,g.gussetSteel,16);Dt.rotation.x=Math.PI/2,Dt.position.set(ft,nt,0),Ge.add(Dt)}else Ge.add(A(.09,.11,R.frameWidth-.02,g.gussetSteel,ft,nt,0));[-1,1].forEach(Dt=>{const Fn=A(.16,.012,.16,g.gussetSteel,ft,nt+.05,Dt*(St-.08));Fn.rotation.y=Math.PI/4,Ge.add(Fn)})}),y(H,Ge,"ladder-frame"),Ge}I.add(ce(R.tractorFrontEdgeX,R.tractorRearEdgeX,[5.15,4.3,3.3,2.4,1.35])),I.add(ce(R.coachFrontEdgeX,R.coachRearEdgeX,[-.95,-2.1,-3.2,-4.3,-5.45]));const X=new Ze;I.add(X),X.add(A(.24,.14,.24,g.s355Steel,R.tractorRearEdgeX-.08,R.couplerY+.06,0));const ae=K(.055,.065,.12,g.couplerOrange,16);ae.position.set(R.hitchX+.06,R.couplerY,0),ae.rotation.z=Math.PI/2,X.add(ae);const _e=K(.022,.022,.22,g.chrome,14);_e.position.set(R.hitchX,R.couplerY+.02,0),X.add(_e),J=new Ze,J.position.set(R.hitchX,R.couplerY,0),X.add(J);const ve=new Je(f(new Ei(.055,.02,12,24)),g.couplerOrange);ve.rotation.x=Math.PI/2,J.add(ve);const Xe=R.coachFrontEdgeX-R.hitchX,ot=new Je(U,g.couplerOrange),ut=new Je(U,g.couplerOrange);jt(ot,new D(-.08,0,0),new D(Xe,.04,-.38),.032),jt(ut,new D(-.08,0,0),new D(Xe,.04,.38),.032),J.add(ot,ut),J.add(A(.06,.05,.56,g.s355Steel,Xe*.55,.02,0));const et=K(.04,.04,.42,g.damperBlue,16);et.rotation.z=Math.PI/2,et.position.set(-.34,.03,0),J.add(et);const Tt=[];for(let Re=0;Re<=32;Re++){const De=Re/32;Tt.push(new D(xs(.18,Xe+.05,De),.14+Math.sin(De*Math.PI*10)*.035,.14+Math.cos(De*Math.PI*10)*.035))}const It=f(new Po(new sd(Tt),40,.011,8,!1));J.add(new Je(It,g.hvCable)),y(H,X,"tow-coupler");const Lt=P("axles4ws",H);b(H,Lt,new D(0,-.45,0));const wt=f(new _n(R.tireRadius,R.tireRadius,R.tireWidth,28)),Ft=f(new Ei(R.tireRadius*.72,.055,12,28)),cn=f(new _n(R.tireRadius*.54,R.tireRadius*.54,R.tireWidth*.86,20)),kt=f(new _n(.085,.095,.12,16)),Jt=f(new _n(.175,.175,.026,24));function Qt({isDual:Re=!1}){const De=new Ze,st=nt=>{const St=new Je(wt,g.tireRubber);St.rotation.x=Math.PI/2,St.position.z=nt,De.add(St);const ft=new Je(cn,g.wheelRim);ft.rotation.x=Math.PI/2,ft.position.z=nt,De.add(ft);const Vt=new Je(Ft,g.tireRubber);Vt.position.z=nt,De.add(Vt)};Re?(st(-.115),st(.115)):st(0);const Ge=new Je(kt,g.axleBeam);Ge.rotation.x=Math.PI/2,De.add(Ge),y(H,De,"front-axle");const ct=new Ze,vt=new Je(Jt,g.brakeDisc);return vt.rotation.x=Math.PI/2,vt.position.z=Re?-.18:0,ct.add(vt),ct.add(A(.11,.14,.08,g.brakeCaliper,.12,.09,Re?-.18:0)),y(H,ct,"brake-system"),De.add(ct),De}function en({frontX:Re,rearX:De,isTractor:st,steerScale:Ge}){const ct=new Ze;Lt.add(ct);const vt=R.trackWidth*.5,nt=vt-.13,St=(Jn,Qn)=>{const Ot=new Ze;Ot.position.set(Jn,R.tireRadius,0),ct.add(Ot),Ot.add(A(.09,.085,nt*2+.04,g.axleBeam,0,-.02,0)),[-nt,nt].forEach(ki=>{const On=K(.026,.026,.16,g.machinedSteel,12);On.position.set(0,0,ki),Ot.add(On)}),y(H,Ot,"front-axle");const ga=ki=>{const On=new Ze;On.position.set(0,0,ki*nt),Ot.add(On);const Do=A(.11,.11,.08,g.steeringKnuckle,0,0,ki*.03);y(H,Do,"steering-4ws"),On.add(Do);const Io=new D(-.2,-.03,-ki*.05),Fr=new Je(U,g.steeringKnuckle);jt(Fr,new D(0,-.02,0),Io,.015),y(H,Fr,"steering-4ws"),On.add(Fr);const ko=Qt({isDual:st&&Qn});return ko.position.set(0,0,ki*(vt-nt)),On.add(ko),{pivot:On,armEndLocal:Io}},Ga=ga(-1),va=ga(1),Di=new Je(U,g.steeringRod);y(H,Di,"steering-4ws"),Ot.add(Di);const Ii=new Ze;return Ii.position.set(-.2,-.03,0),Ii.add(A(.05,.028,.34,g.steeringKnuckle,0,0,0)),Ii.add(K(.022,.022,.08,g.machinedSteel,12)),y(H,Ii,"steering-4ws"),Ot.add(Ii),{axGrp:Ot,leftCorner:Ga,rightCorner:va,tieRod:Di,bellcrank:Ii}},ft=St(Re,!1),Vt=St(De,st),Dt=new Je(U,g.steeringRod),Fn=new Je(U,g.steeringRod),ma=new Je(U,g.steeringRod);y(H,Dt,"steering-4ws"),y(H,Fn,"steering-4ws"),y(H,ma,"steering-4ws"),ct.add(Dt,Fn,ma);const Nr=(Re+De)*.5,pi=K(.03,.035,.14,g.gussetSteel,12);pi.position.set(Nr,R.tireRadius+.05,0),y(H,pi,"steering-4ws"),ct.add(pi),G[H].push({frontX:Re,rearX:De,wheelbase:Re-De,kingpinZ:nt,steerScale:Ge,rodRadius:.014,pinOffsetZ:.15,frontAxle:ft,rearAxle:Vt,crossRodA:Dt,crossRodB:Fn,dragLink:ma})}en({frontX:R.tractorFrontAxleX,rearX:R.tractorRearAxleX,isTractor:!0,steerScale:1}),en({frontX:R.coachFrontAxleX,rearX:R.coachRearAxleX,isTractor:!1,steerScale:.9});const dn=P("suspension",H);b(H,dn,new D(0,-.22,0)),[R.tractorFrontAxleX,R.tractorRearAxleX,R.coachFrontAxleX,R.coachRearAxleX].forEach(Re=>{[-1,1].forEach(De=>{const st=new Ze,Ge=De*(R.frameWidth*.5);[.88,.74,.6,.46,.32].forEach((nt,St)=>{st.add(A(nt,.013,.065,g.leafSpring,Re,R.tireRadius+.04+St*.015,Ge))}),[-.045,.045].forEach(nt=>st.add(A(.016,.13,.085,g.chrome,Re+nt,R.tireRadius+.06,Ge))),[-.43,.43].forEach(nt=>st.add(A(.04,.11,.08,g.gussetSteel,Re+nt,R.frameBottomY-.03,Ge)));const ct=new Je(U,g.damperBlue);jt(ct,new D(Re+.09,R.tireRadius+.02,Ge-De*.08),new D(Re+.23,R.frameBottomY+.09,Ge-De*.05),.024),st.add(ct);const vt=new Je(U,g.chrome);jt(vt,new D(Re+.16,R.tireRadius+.11,Ge-De*.065),new D(Re+.25,R.frameBottomY+.11,Ge-De*.045),.012),st.add(vt),y(H,st,"leaf-suspension"),dn.add(st)})});const gn=P("powertrain",H);b(H,gn,new D(0,-.34,0)),pe=new Ze,gn.add(pe);const tn=new Ze;tn.add(A(2.25,.2,.78,g.batteryHousing,-3.2,.37,0)),tn.add(A(2.34,.018,.84,g.s355Steel,-3.2,.265,0));for(let Re=-3;Re<=3;Re++)tn.add(A(.22,.03,.72,g.batteryLid,-3.2+Re*.3,.485,0));tn.add(A(1.05,.22,.74,g.batteryHousing,3.85,.46,0)),tn.add(A(1.1,.018,.78,g.s355Steel,3.85,.34,0)),tn.add(A(1.2,.025,.025,g.hvCable,3.15,.56,.25)),tn.add(A(1.2,.025,.025,g.hvCable,3.15,.56,-.25)),y(H,tn,"battery-bay"),pe.add(tn);const Xt=new Ze,Nn=K(.16,.16,.46,g.pmsmBody,24);Nn.rotation.z=Math.PI/2,Nn.position.set(2.65,.44,0),Xt.add(Nn);for(let Re=-3;Re<=3;Re++){const De=K(.175,.175,.016,g.machinedSteel,24);De.rotation.z=Math.PI/2,De.position.set(2.65+Re*.06,.44,0),Xt.add(De)}Xt.add(A(.42,.12,.38,g.machinedSteel,2.8,.68,0)),Xt.add(A(.32,.04,.3,g.hvCable,2.8,.75,0)),y(H,Xt,"traction-motor"),pe.add(Xt),Q=new Ze,Q.visible=!1,gn.add(Q);const vn=new Ze;vn.add(A(.82,.44,.46,g.dieselBlock,4.15,.66,0)),vn.add(A(.76,.08,.3,g.dieselValve,4.15,.91,0)),vn.add(A(.1,.52,.76,g.axleBeam,4.95,.72,0));const E=K(.042,.042,.85,g.axleBeam,14);E.position.set(4.52,1.18,-.44),vn.add(E);const z=K(.085,.065,.12,g.dieselValve,16);z.position.set(4.52,1.64,-.44),vn.add(z);const Z=K(.14,.11,.52,g.machinedSteel,16);Z.rotation.z=Math.PI/2,Z.position.set(3.25,.48,0),vn.add(Z),y(H,vn,"traction-motor"),Q.add(vn);const j=new Ze;j.add(A(.95,.28,.32,g.dieselTank,2.9,.46,.62)),j.add(A(.03,.3,.34,g.machinedSteel,2.65,.46,.62)),j.add(A(.03,.3,.34,g.machinedSteel,3.15,.46,.62));const B=K(.09,.09,.64,g.gussetSteel,16);B.rotation.z=Math.PI/2,B.position.set(2.4,.4,-.58),j.add(B),y(H,j,"battery-bay"),Q.add(j);const ge=new Ze,be=new Je(U,g.machinedSteel);jt(be,new D(2.42,.44,0),new D(R.tractorRearAxleX+.14,R.tireRadius,0),.032),ge.add(be);const ze=new Je(f(new ka(.155,20,16)),g.axleBeam);ze.position.set(R.tractorRearAxleX,R.tireRadius,0),ge.add(ze),y(H,ge,"traction-motor"),gn.add(ge);const Ne=new Ze;[-.58,-.74].forEach((Re,De)=>{const st=K(.095,.095,.56,g.brakeTankBlue,18);st.rotation.z=Math.PI/2,st.position.set(3.25-De*.06,.48,Re),Ne.add(st)});const Ke=K(.09,.09,.52,g.brakeTankBlue,18);Ke.rotation.z=Math.PI/2,Ke.position.set(-1.3,.46,.58),Ne.add(Ke);const je=K(.11,.11,.14,g.axleBeam,18);je.rotation.z=Math.PI/2,je.position.set(4.95,.88,-.32),Ne.add(je),y(H,Ne,"brake-system"),gn.add(Ne);const Oe=P("bodyShell",H);b(H,Oe,new D(0,.65,0));const Qe=new Ze;Qe.add(A(1.15,.72,1.92,g.bodyShell,4.92,1.02,0));const lt=A(.05,.76,1.76,g.bodyGlass,4.46,1.66,0);lt.rotation.z=.24,Qe.add(lt),[-.88,.88].forEach(Re=>{Qe.add(A(.07,1.28,.07,g.s355Steel,4.35,1.72,Re)),Qe.add(A(.07,1.28,.07,g.s355Steel,2.95,1.72,Re))}),Qe.add(A(1.9,.06,1.94,g.bodyShell,3.65,2.38,0)),[-.72,.72].forEach(Re=>Qe.add(A(.06,.14,.24,g.headlight,5.49,.84,Re))),Qe.add(A(.45,.55,.45,g.seatFabric,3.85,1.04,-.38));const mt=K(.025,.025,.58,g.axleBeam,12);mt.position.set(4.32,1.12,-.38),mt.rotation.z=.45,Qe.add(mt);const Ct=new Je(f(new Ei(.18,.022,10,24)),g.axleBeam);Ct.position.set(4.18,1.38,-.38),Ct.rotation.y=Math.PI/2,Ct.rotation.x=.45,Qe.add(Ct),Oe.add(Qe);const Ae=new Ze,Ee=(R.coachFrontEdgeX+R.coachRearEdgeX)*.5,xt=R.coachFrontEdgeX-R.coachRearEdgeX;Ae.add(A(xt,.04,R.overallWidth,g.s355Steel,Ee,.66,0)),[-2.05*.5+.03,R.overallWidth*.5-.03].forEach(Re=>{Ae.add(A(xt,.54,.04,g.bodyShell,Ee,.95,Re))}),Ae.add(A(.05,1.7,R.overallWidth-.08,g.bodyShell,R.coachFrontEdgeX-.03,1.52,0)),Ae.add(A(.05,1.7,R.overallWidth-.08,g.bodyShell,R.coachRearEdgeX+.03,1.52,0)),[-.7,-2.35,-4.05,-5.7].forEach(Re=>{[-.98,.98].forEach(De=>Ae.add(A(.06,1.72,.06,g.s355Steel,Re,1.54,De)))}),Ae.add(A(xt+.08,.06,R.overallWidth+.04,g.bodyShell,Ee,2.42,0)),[-1.25,-2.45,-3.65,-4.85].forEach(Re=>{[-.56,.56].forEach(De=>{Ae.add(A(.42,.08,.72,g.seatFabric,Re,.96,De)),Ae.add(A(.08,.48,.72,g.seatFabric,Re-.18,1.22,De))})}),y(H,Ae,"solar-canopy"),y(H,Qe,"solar-canopy"),Oe.add(Ae);const Ye=P("solarRoof",H);b(H,Ye,new D(0,1.15,0));function Mt(Re,De,st){const Ge=new Ze,ct=2.51,vt=2.59;[-st*.42,st*.42].forEach(ft=>Ge.add(A(De,.045,.05,g.solarFrame,Re,ct,ft)));const nt=Math.max(1,Math.floor(De/1.05)),St=(De-.15)/nt-.05;for(let ft=0;ft<nt;ft++){const Vt=Re-De*.5+.08+(ft+.5)*((De-.16)/nt);Ge.add(A(St,.04,st,g.solarFrame,Vt,vt,0)),Ge.add(A(St-.06,.046,st-.06,g.solarCell,Vt,vt+.004,0)),[-st*.22,0,st*.22].forEach(Dt=>Ge.add(A(St-.08,.05,.012,g.solarGrid,Vt,vt+.006,Dt)))}return Ge.add(A(.24,.08,.22,g.batteryHousing,Re+De*.38,ct-.02,0)),y(H,Ge,"solar-canopy"),Ge}Ye.add(Mt(3.65,1.75,1.82)),Ye.add(Mt(Ee,4.9,1.92))})(),(function(){const H="us-mini",R=L0,I=P("frame",H);b(H,I,new D(0,0,0));function ce(Ae,Ee,xt){const Ye=new Ze,Mt=Ae-Ee,Re=(Ae+Ee)*.5,De=R.frameBottomY+R.railSize*.5,st=R.frameWidth*.5;return[-st,st].forEach(Ge=>{Ye.add(A(Mt,R.railSize,R.railSize,g.galvanizedA36,Re,De,Ge))}),Ye.add(A(R.railSize,R.railSize,R.frameWidth+.12,g.galvanizedA36,Ae-.025,De,0)),Ye.add(A(R.railSize,R.railSize,R.frameWidth+.12,g.galvanizedA36,Ee+.025,De,0)),xt.forEach(Ge=>{Ye.add(A(.038,.038,R.frameWidth-.02,g.gussetSteel,Ge,De,0)),[-1,1].forEach(ct=>{const vt=A(.08,.008,.08,g.galvanizedA36,Ge,De+.024,ct*(st-.045));vt.rotation.y=Math.PI/4,Ye.add(vt)})}),y(H,Ye,"ladder-frame"),Ye}I.add(ce(R.tractorFrontEdgeX,R.tractorRearEdgeX,[2.05,1.55,1.15,.68])),I.add(ce(R.coachFrontEdgeX,R.coachRearEdgeX,[-.4,-.92,-1.45,-1.98]));const X=new Ze;I.add(X),X.add(A(.18,.045,.055,g.axleBeam,R.tractorRearEdgeX-.06,R.couplerY,0));const ae=K(.015,.018,.045,g.chrome,14);ae.position.set(R.hitchX,R.couplerY+.02,0),X.add(ae);const _e=new Je(f(new ka(.024,16,12)),g.chrome);_e.position.set(R.hitchX,R.couplerY+.045,0),X.add(_e),q=new Ze,q.position.set(R.hitchX,R.couplerY+.03,0),X.add(q),q.add(A(.11,.055,.06,g.couplerOrange,-.02,.015,0));const ve=R.coachFrontEdgeX-R.hitchX,Xe=new Je(U,g.couplerOrange),ot=new Je(U,g.couplerOrange);jt(Xe,new D(-.06,0,0),new D(ve,.01,-.2),.016),jt(ot,new D(-.06,0,0),new D(ve,.01,.2),.016),q.add(Xe,ot),q.add(A(.032,.032,.3,g.galvanizedA36,ve*.55,.005,0));const ut=new Je(U,g.machinedSteel);jt(ut,new D(.08,-.03,.05),new D(ve*.6,-.04,.08),.006),q.add(ut),y(H,X,"tow-coupler");const et=P("axles4ws",H);b(H,et,new D(0,-.24,0));const Tt=f(new _n(R.tireRadius,R.tireRadius,R.tireWidth,24)),It=f(new Ei(R.tireRadius*.68,.045,10,24)),Lt=f(new _n(R.tireRadius*.5,R.tireRadius*.5,R.tireWidth*.88,18)),wt=f(new _n(.052,.052,.08,12)),Ft=f(new _n(.092,.092,.014,18));function cn(){const Ae=new Ze,Ee=new Je(Tt,g.tireRubber);Ee.rotation.x=Math.PI/2,Ae.add(Ee);const xt=new Je(Lt,g.turfRimWhite);xt.rotation.x=Math.PI/2,Ae.add(xt);const Ye=new Je(It,g.tireRubber);Ae.add(Ye);const Mt=new Je(wt,g.axleBeam);Mt.rotation.x=Math.PI/2,Ae.add(Mt),y(H,Ae,"front-axle");const Re=new Ze,De=new Je(Ft,g.brakeDisc);return De.rotation.x=Math.PI/2,De.position.z=0,Re.add(De),Re.add(A(.055,.068,.042,g.brakeCaliper,.065,.05,0)),y(H,Re,"brake-system"),Ae.add(Re),Ae}function kt({frontX:Ae,rearX:Ee,steerScale:xt}){const Ye=new Ze;et.add(Ye);const Mt=R.trackWidth*.5,Re=Mt-.095,De=Vt=>{const Dt=new Ze;Dt.position.set(Vt,R.tireRadius,0),Ye.add(Dt),Dt.add(A(.042,.042,Re*2+.03,g.axleBeam,0,-.01,0)),[-Re,Re].forEach(Qn=>{const Ot=K(.015,.015,.095,g.machinedSteel,10);Ot.position.set(0,0,Qn),Dt.add(Ot)}),y(H,Dt,"front-axle");const Fn=Qn=>{const Ot=new Ze;Ot.position.set(0,0,Qn*Re),Dt.add(Ot);const ga=A(.06,.065,.045,g.steeringKnuckle,0,0,Qn*.02);y(H,ga,"steering-4ws"),Ot.add(ga);const Ga=new D(-.11,-.015,-Qn*.03),va=new Je(U,g.steeringKnuckle);jt(va,new D(0,-.01,0),Ga,.009),y(H,va,"steering-4ws"),Ot.add(va);const Di=cn();return Di.position.set(0,0,Qn*(Mt-Re)),Ot.add(Di),{pivot:Ot,armEndLocal:Ga}},ma=Fn(-1),Nr=Fn(1),pi=new Je(U,g.steeringRod);y(H,pi,"steering-4ws"),Dt.add(pi);const Jn=new Ze;return Jn.position.set(-.11,-.015,0),Jn.add(A(.028,.016,.19,g.steeringKnuckle,0,0,0)),Jn.add(K(.012,.012,.048,g.machinedSteel,10)),y(H,Jn,"steering-4ws"),Dt.add(Jn),{axGrp:Dt,leftCorner:ma,rightCorner:Nr,tieRod:pi,bellcrank:Jn}},st=De(Ae),Ge=De(Ee),ct=new Je(U,g.steeringRod),vt=new Je(U,g.steeringRod),nt=new Je(U,g.steeringRod);y(H,ct,"steering-4ws"),y(H,vt,"steering-4ws"),y(H,nt,"steering-4ws"),Ye.add(ct,vt,nt);const St=(Ae+Ee)*.5,ft=K(.016,.02,.08,g.gussetSteel,10);ft.position.set(St,R.tireRadius+.03,0),y(H,ft,"steering-4ws"),Ye.add(ft),G[H].push({frontX:Ae,rearX:Ee,wheelbase:Ae-Ee,kingpinZ:Re,steerScale:xt,rodRadius:.0085,pinOffsetZ:.085,frontAxle:st,rearAxle:Ge,crossRodA:ct,crossRodB:vt,dragLink:nt})}kt({frontX:R.tractorFrontAxleX,rearX:R.tractorRearAxleX,steerScale:1}),kt({frontX:R.coachFrontAxleX,rearX:R.coachRearAxleX,steerScale:.92});const Jt=P("suspension",H);b(H,Jt,new D(0,-.12,0)),[R.tractorFrontAxleX,R.tractorRearAxleX,R.coachFrontAxleX,R.coachRearAxleX].forEach(Ae=>{[-1,1].forEach(Ee=>{const xt=new Ze,Ye=Ee*(R.frameWidth*.5);[.46,.36,.26].forEach((Re,De)=>{xt.add(A(Re,.008,.038,g.leafSpring,Ae,R.tireRadius+.02+De*.009,Ye))}),[-.025,.025].forEach(Re=>xt.add(A(.01,.075,.048,g.chrome,Ae+Re,R.tireRadius+.032,Ye))),[-.23,.23].forEach(Re=>xt.add(A(.024,.065,.048,g.gussetSteel,Ae+Re,R.frameBottomY-.018,Ye)));const Mt=new Je(U,g.damperBlue);jt(Mt,new D(Ae+.05,R.tireRadius+.015,Ye-Ee*.045),new D(Ae+.13,R.frameBottomY+.04,Ye-Ee*.03),.013),xt.add(Mt),y(H,xt,"leaf-suspension"),Jt.add(xt)})});const Qt=P("powertrain",H);b(H,Qt,new D(0,-.18,0)),se=new Ze,Qt.add(se);const en=new Ze;en.add(A(.52,.22,.34,g.golfBatteryBlue,1.32,.39,0)),en.add(A(.54,.03,.36,g.batteryLid,1.32,.51,0)),en.add(A(.58,.014,.4,g.galvanizedA36,1.32,.275,0)),en.add(A(.35,.015,.015,g.hvCable,1.05,.34,.12)),y(H,en,"battery-bay"),se.add(en);const dn=new Ze,gn=K(.088,.088,.26,g.pmsmBody,20);gn.rotation.z=Math.PI/2,gn.position.set(.96,.22,0),dn.add(gn);const tn=new Je(f(new ka(.095,16,12)),g.axleBeam);tn.position.set(R.tractorRearAxleX,R.tireRadius,0),dn.add(tn),dn.add(A(.24,.075,.2,g.machinedSteel,1.05,.38,-.14)),y(H,dn,"traction-motor"),se.add(dn),oe=new Ze,oe.visible=!1,Qt.add(oe);const Xt=new Ze;Xt.add(A(.42,.34,.36,g.predatorRed,1.48,.52,0)),Xt.add(A(.22,.1,.22,g.axleBeam,1.52,.72,.06));const Nn=K(.11,.11,.06,g.axleBeam,16);Nn.rotation.x=Math.PI/2,Nn.position.set(1.48,.52,-.2),Xt.add(Nn);const vn=A(.26,.16,.1,g.machinedSteel,1.18,.44,.21);Xt.add(vn);const E=A(.22,.18,.2,g.gussetSteel,1.02,.36,0);Xt.add(E);const z=new Je(U,g.machinedSteel);jt(z,new D(.95,.32,0),new D(R.tractorRearAxleX,R.tireRadius,0),.014),Xt.add(z),y(H,Xt,"traction-motor"),oe.add(Xt);const Z=new Ze;Z.add(A(.26,.12,.2,g.dieselTank,1.45,.74,-.08));const j=K(.045,.045,.22,g.gussetSteel,12);j.rotation.z=Math.PI/2,j.position.set(1.22,.62,.2),Z.add(j),y(H,Z,"battery-bay"),oe.add(Z);const B=new Ze;B.add(A(.14,.08,.1,g.brakeTankBlue,1.92,.4,-.18)),B.add(A(.12,.07,.09,g.brakeTankBlue,-.45,.34,.18)),y(H,B,"brake-system"),Qt.add(B);const ge=P("bodyShell",H);b(H,ge,new D(0,.38,0));const be=new Ze;be.add(A(.56,.38,.9,g.miniBodyShell,2,.54,0)),[-.36,.36].forEach(Ae=>be.add(A(.03,.08,.14,g.headlight,2.29,.48,Ae))),[2.1,.85].forEach(Ae=>{[-.44,.44].forEach(Ee=>be.add(A(.032,1.18,.032,g.galvanizedA36,Ae,.94,Ee)))}),be.add(A(1.3,.03,.94,g.miniBodyShell,1.48,1.54,0)),be.add(A(.32,.3,.36,g.seatFabric,1.25,.66,0));const ze=K(.015,.015,.42,g.axleBeam,10);ze.position.set(1.72,.72,0),ze.rotation.z=.52,be.add(ze);const Ne=new Je(f(new Ei(.12,.015,8,20)),g.axleBeam);Ne.position.set(1.58,.91,0),Ne.rotation.y=Math.PI/2,Ne.rotation.x=.52,be.add(Ne),ge.add(be);const Ke=new Ze,je=(R.coachFrontEdgeX+R.coachRearEdgeX)*.5,Oe=R.coachFrontEdgeX-R.coachRearEdgeX;Ke.add(A(Oe,.025,R.overallWidth,g.galvanizedA36,je,.34,0)),[-.98*.5+.02,R.overallWidth*.5-.02].forEach(Ae=>{Ke.add(A(Oe,.28,.025,g.miniBodyShell,je,.49,Ae))}),[-.25,-1.2,-2.15].forEach(Ae=>{[-.45,.45].forEach(Ee=>Ke.add(A(.032,1.18,.032,g.galvanizedA36,Ae,.94,Ee)))}),Ke.add(A(Oe+.04,.03,R.overallWidth+.02,g.miniBodyShell,je,1.54,0)),[-.65,-1.65].forEach(Ae=>{Ke.add(A(.32,.06,.78,g.seatFabric,Ae,.52,0)),Ke.add(A(.06,.32,.78,g.seatFabric,Ae-.14,.68,0))}),y(H,Ke,"solar-canopy"),y(H,be,"solar-canopy"),ge.add(Ke);const Qe=P("solarRoof",H);b(H,Qe,new D(0,.62,0));const lt=new Ze,mt=1.58,Ct=1.63;[-.38,.38].forEach(Ae=>lt.add(A(1.85,.026,.028,g.solarFrame,je,mt,Ae))),lt.add(A(1.48,.028,.76,g.solarFrame,je,Ct,0)),lt.add(A(1.42,.032,.7,g.solarCell,je,Ct+.003,0)),[-.16,0,.16].forEach(Ae=>lt.add(A(1.38,.035,.008,g.solarGrid,je,Ct+.005,Ae))),lt.add(A(1.1,.026,.84,g.solarFrame,1.48,mt,0)),y(H,lt,"solar-canopy"),Qe.add(lt)})();let W=0,V=0,$=0,de=0,ee=null,te="electric",ye=!1;const ke=new D,We=new D;let Ue=r["mali-full"].pos.clone(),Fe=r["mali-full"].target.clone(),C=0;const Te=new Map,me=new Map;function xe(ne){if(!me.has(ne)){const H=ne.clone();"emissive"in H&&(H.emissive=new it(3718648),H.emissiveIntensity=.62),H.transparent&&(H.opacity=Math.min(.65,H.opacity+.22)),d.materials.add(H),me.set(ne,H)}return me.get(ne)}function ue(ne){Te.forEach((R,I)=>{I.material=R}),Te.clear(),ee=ne||null;const H=M[o];!ne||!H||!H.has(ne)||H.get(ne).forEach(R=>{Te.set(R,R.material),R.material=xe(R.material)})}function qe(ne){const H=zc.degToRad(Zl(ne,-38,38));G[o].forEach(R=>{const I=H*R.steerScale,ce=-I,X=R.wheelbase*.5,ae=R.kingpinZ*2,_e=Jl(I,X,ae),ve=Jl(ce,X,ae);R.frontAxle.leftCorner.pivot.rotation.y=_e.left,R.frontAxle.rightCorner.pivot.rotation.y=_e.right,R.rearAxle.leftCorner.pivot.rotation.y=ve.left,R.rearAxle.rightCorner.pivot.rotation.y=ve.right,R.frontAxle.bellcrank.rotation.y=I,R.rearAxle.bellcrank.rotation.y=ce;const Xe=(kt,Jt)=>{const Qt=kt.leftCorner.armEndLocal.clone().applyAxisAngle(Aa,kt.leftCorner.pivot.rotation.y).add(kt.leftCorner.pivot.position),en=kt.rightCorner.armEndLocal.clone().applyAxisAngle(Aa,kt.rightCorner.pivot.rotation.y).add(kt.rightCorner.pivot.position);jt(Jt,Qt,en,R.rodRadius)};Xe(R.frontAxle,R.frontAxle.tieRod),Xe(R.rearAxle,R.rearAxle.tieRod);const ot=new D(0,0,-R.pinOffsetZ),ut=new D(0,0,R.pinOffsetZ),et=(kt,Jt)=>Jt.clone().applyAxisAngle(Aa,kt.bellcrank.rotation.y).add(kt.bellcrank.position).add(kt.axGrp.position),Tt=et(R.frontAxle,ot),It=et(R.frontAxle,ut),Lt=et(R.rearAxle,ot),wt=et(R.rearAxle,ut),Ft=R.rodRadius*.85;Tt.y+=Ft,wt.y+=Ft,It.y-=Ft,Lt.y-=Ft,jt(R.crossRodA,Tt,wt,R.rodRadius),jt(R.crossRodB,It,Lt,R.rodRadius);const cn=R.frontAxle.leftCorner.armEndLocal.clone().applyAxisAngle(Aa,R.frontAxle.leftCorner.pivot.rotation.y).add(R.frontAxle.leftCorner.pivot.position).add(R.frontAxle.axGrp.position);jt(R.dragLink,cn,Tt,R.rodRadius)}),J&&(J.rotation.y=-H*.28),q&&(q.rotation.y=-H*.28)}function Se(){const ne=te==="diesel"||te==="gas";pe&&(pe.visible=!ne),Q&&(Q.visible=ne),se&&(se.visible=!ne),oe&&(oe.visible=ne)}function w(ne){L[o].forEach(H=>{H.group.position.copy(H.basePos).addScaledVector(H.offset,ne)})}qe(0),Se();const x=new f0,N=new Ve;let Y=null;function re(ne,H){const R=l.domElement.getBoundingClientRect();if(R.width<=0||R.height<=0)return null;N.x=(ne-R.left)/R.width*2-1,N.y=-((H-R.top)/R.height)*2+1,x.setFromCamera(N,s);const I=x.intersectObjects(S.children,!0);for(const ce of I){let X=ce.object,ae=!0;for(;X;){if(!X.visible){ae=!1;break}X=X.parent}if(ae&&ce.object.userData&&ce.object.userData.calloutId)return ce.object.userData.calloutId}return null}function ie(ne){Y={x:ne.clientX,y:ne.clientY}}function Ie(ne){const H=re(ne.clientX,ne.clientY);l.domElement.style.cursor=H?"pointer":"grab"}function he(ne){if(!Y)return;const H=ne.clientX-Y.x,R=ne.clientY-Y.y;if(Y=null,Math.hypot(H,R)>5)return;const I=re(ne.clientX,ne.clientY);I&&(ue(I),typeof e=="function"&&e(I))}l.domElement.addEventListener("pointerdown",ie),l.domElement.addEventListener("pointermove",Ie),l.domElement.addEventListener("pointerup",he);function Me(){const ne=i.clientWidth,H=i.clientHeight;!ne||!H||ne<2||H<2||(s.aspect=ne/H,s.updateProjectionMatrix(),l.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),l.setSize(ne,H,!1))}const tt=new ResizeObserver(()=>Me());tt.observe(i),window.addEventListener("resize",Me);let fe=null,Ce=performance.now(),Be=!1;function He(ne){if(Be)return;fe=requestAnimationFrame(He);const H=Math.min(.05,(ne-Ce)*.001);if(Ce=ne,Math.abs(W-V)>.02?(V=xs(V,W,Math.min(1,H*12)),qe(V)):V!==W&&(V=W,qe(V)),Math.abs($-de)>.001&&(de=xs(de,$,Math.min(1,H*8)),w(de)),ye){C=Math.min(1,C+H*3.2);const R=1-Math.pow(1-C,3);s.position.lerpVectors(ke,Ue,R),c.target.lerpVectors(We,Fe,R),C>=1&&(ye=!1)}c.update(),l.render(t,s)}fe=requestAnimationFrame(He);function we(ne=!1){const H=r[o]||r["mali-full"];if(c.minDistance=H.minDist,c.maxDistance=H.maxDist,Ue=H.pos.clone(),Fe=H.target.clone(),ne){ye=!1,s.position.copy(Ue),c.target.copy(Fe),c.update();return}ke.copy(s.position),We.copy(c.target),C=0,ye=!0}return{setScaleProfile(ne){const H=ne==="us-mini"?"us-mini":"mali-full";if(H===o)return;const R=ee;ue(null),o=H,k["mali-full"].forEach(I=>{I.visible=o==="mali-full"}),k["us-mini"].forEach(I=>{I.visible=o==="us-mini"}),Se(),qe(V),w(de),we(!0),R&&ue(R)},setExploded(ne){$=ne?1:0},setLayerVisibility(ne={}){"frame"in ne&&(O.frame.visible=!!ne.frame),"axles4ws"in ne&&(O.axles4ws.visible=!!ne.axles4ws),"suspension"in ne&&(O.suspension.visible=!!ne.suspension),"powertrain"in ne&&(O.powertrain.visible=!!ne.powertrain),"bodyShell"in ne&&(O.bodyShell.visible=!!ne.bodyShell),"solarRoof"in ne&&(O.solarRoof.visible=!!ne.solarRoof)},setSteeringAngle(ne){W=Zl(Number(ne)||0,-35,35)},setPowertrain(ne){te=ne==="diesel"||ne==="gas"?ne:"electric",Se(),ee&&ue(ee)},selectCallout(ne){ue(ne)},resetCamera(){we(!1)},resize:Me,destroy(){Be=!0,fe!==null&&cancelAnimationFrame(fe),tt.disconnect(),window.removeEventListener("resize",Me),l.domElement.removeEventListener("pointerdown",ie),l.domElement.removeEventListener("pointermove",Ie),l.domElement.removeEventListener("pointerup",he),c.dispose(),d.geometries.forEach(ne=>ne.dispose()),d.materials.forEach(ne=>ne.dispose()),l.dispose(),l.domElement.parentNode===i&&i.removeChild(l.domElement)}}}const I0="http://www.w3.org/2000/svg",Ss={all:"0 0 1400 940",top:"18 14 1364 416",side:"18 424 824 468",steering:"846 424 536 468"},Ql={"mali-full":{topScale:92,sideScale:60,tractorFrontM:5.45,tractorRearM:.95,tractorFrontAxM:4.7,tractorRearAxM:1.7,hitchM:.72,coachFrontM:-.6,coachRearM:-5.8,coachFrontAxM:-1.6,coachRearAxM:-4.8,overallWidthM:2.05,trackWidthM:1.85,frameWidthM:.92,railThickM:.08,tireRadiusM:.36,groundClearanceM:.26,couplerHeightM:.48,bodyTopM:2.44,overallHeightM:2.65,halfWheelbaseForTurnM:1.6,topTitle:"1. TOP PLAN VIEW — TRACTOR + COACH #1 CHASSIS & 4WS KINEMATICS (SCALE 1:11)",sideTitle:"2. SIDE ELEVATION — CLEARANCE (260 mm), BREAKOVER & SOLAR CANOPY",steerTitle:"3. 4WS CROSSED-ROD STEERING SCHEMATIC (S355 + 42CrMo4)",titleBlock:"DWG NO: MTT-CH-001  |  PROJECT: MALI TRACKLESS TRAIN (BAMAKO CORRIDOR)  |  CHASSIS: S355 160x80x6 LADDER + 4WS SYNC  |  ALL DIMENSIONS IN MM",dimCoachWB:"WHEELBASE 3200 mm",dimCoachLen:"COACH LENGTH 5200 mm",dimTractorWB:"TRACTOR WB 3000 mm",dimTractorLen:"TRACTOR 4500 mm",dimWidth:"WIDTH 2050 mm",dimTrack:"TRACK 1850 mm",dimHeight:"HEIGHT 2650 mm",dimClearance:"260 mm CLR",dimCoupler:"COUPLER 480 mm",bumpLabel:"BAMAKO DOS D'ÂNE (120 mm) — CLEAR",steerNote1:"Crossed X-rods invert front bellcrank motion: +α front steer pulls",steerNote2:"rear axle into -α counter-steer so rear wheels track the front path.",pins:[{id:"ladder-frame",num:"1",label:"S355 Ladder Frame",x:560,y:170},{id:"steering-4ws",num:"2",label:"4WS Crossed Linkage",x:1110,y:612},{id:"front-axle",num:"3",label:"Front Steering Axle",x:1142,y:120},{id:"leaf-suspension",num:"4",label:"Leaf Springs + Dampers",x:174,y:744},{id:"tow-coupler",num:"5",label:"A-Frame Tow Coupler",x:785,y:215},{id:"battery-bay",num:"6",label:"IP65 LFP Battery Bay",x:266,y:760},{id:"traction-motor",num:"7",label:"PMSM Motor + Diff",x:938,y:215},{id:"brake-system",num:"8",label:"Dual Brake Reservoirs",x:1002,y:158},{id:"solar-canopy",num:"9",label:"Solar PV Canopy",x:266,y:616}]},"us-mini":{topScale:215,sideScale:138,tractorFrontM:2.285,tractorRearM:.435,tractorFrontAxM:1.985,tractorRearAxM:.735,hitchM:.3,coachFrontM:-.18,coachRearM:-2.23,coachFrontAxM:-.58,coachRearAxM:-1.83,overallWidthM:.98,trackWidthM:.86,frameWidthM:.48,railThickM:.0508,tireRadiusM:.203,groundClearanceM:.145,couplerHeightM:.28,bodyTopM:1.54,overallHeightM:1.65,halfWheelbaseForTurnM:.625,topTitle:'1. TOP PLAN VIEW — KALA-TRAIN MINI-US (1:2.5 GARAGE BUILD, 2x2" 11ga A36 + 5/8" DOM 4WS)',sideTitle:'2. SIDE ELEVATION — CLEARANCE 5.7" (145 mm), 1-7/8" BALL HITCH 11.0" (280 mm) & 200W SOLAR',steerTitle:'3. 4WS CROSSED-ROD SCHEMATIC (5/8" DOM + 1/2"-20 HEIM)',titleBlock:'DWG NO: KALA-MINI-US-001  |  KALA-TRAIN MINI-US (1:2.5 GARAGE)  |  RAILS: 2x2" 11ga A36  |  RODS: 5/8" DOM + 1/2"-20 HEIM  |  IN / MM',dimCoachWB:'COACH WB 49.2" / 1250 mm',dimCoachLen:'COACH 80.7" / 2050 mm',dimTractorWB:'TRACTOR WB 49.2" / 1250 mm',dimTractorLen:'TRACTOR 72.8" / 1850 mm',dimWidth:'WIDTH 38.6" / 980 mm',dimTrack:'TRACK 33.9" / 860 mm',dimHeight:'CANOPY 65.0" / 1650 mm',dimClearance:'5.7" / 145 mm CLR',dimCoupler:'11.0" / 280 mm BALL',bumpLabel:'DRIVEWAY APRON / 2" BUMP — CLEAR',steerNote1:'5/8" DOM crossed rods + 1/2"-20 Heim joints invert front bellcrank (+α)',steerNote2:"into -α rear counter-steer for tight 2.4 m (7.9 ft) cul-de-sac turns.",pins:[{id:"ladder-frame",num:"1",label:'2x2" 11ga A36 Frame',x:560,y:170},{id:"steering-4ws",num:"2",label:'5/8" DOM + Heim 4WS',x:1110,y:612},{id:"front-axle",num:"3",label:"16x6.50-8 Turf Axles",x:1126,y:116},{id:"leaf-suspension",num:"4",label:"Trailer Leaf + Damper",x:192,y:744},{id:"tow-coupler",num:"5",label:'1-7/8" Ball + 19" A-Frame',x:760,y:215},{id:"battery-bay",num:"6",label:"48V 100Ah LFP Pack",x:965,y:215},{id:"traction-motor",num:"7",label:"5 kW BLDC / 420cc Gas",x:878,y:215},{id:"brake-system",num:"8",label:"Hyd. Disc Brakes",x:1002,y:158},{id:"solar-canopy",num:"9",label:"200W Renogy Canopy",x:280,y:566}]}};function le(i,e={},t=null){const n=document.createElementNS(I0,i);for(const[a,r]of Object.entries(e))r!=null&&n.setAttribute(a,String(r));return t&&t.appendChild(n),n}function ec(i,e,t){return Math.max(e,Math.min(t,i))}function Wn(i,e,t,n,a,r,{extOffset:o=0,textOffset:s=-8,vertical:l=!1,color:c="#38bdf8",fontSize:p=11}={}){const h=le("g",{class:"bp-dim"},i);if(l){const u=e+o;le("line",{x1:e,y1:t,x2:u+(o>=0?6:-6),y2:t,stroke:c,"stroke-width":.75,"stroke-opacity":.55},h),le("line",{x1:n,y1:a,x2:u+(o>=0?6:-6),y2:a,stroke:c,"stroke-width":.75,"stroke-opacity":.55},h),le("line",{x1:u,y1:t,x2:u,y2:a,stroke:c,"stroke-width":1.1,"marker-start":"url(#bp-arrow-start)","marker-end":"url(#bp-arrow-end)"},h);const m=u+s,v=(t+a)*.5,_=le("text",{x:m,y:v,fill:c,"font-size":p,"font-family":"ui-monospace, SFMono-Regular, Menlo, monospace","font-weight":"600","text-anchor":"middle",transform:`rotate(-90 ${m} ${v})`},h);_.textContent=r}else{const u=t+o;le("line",{x1:e,y1:t,x2:e,y2:u+(o>=0?6:-6),stroke:c,"stroke-width":.75,"stroke-opacity":.55},h),le("line",{x1:n,y1:a,x2:n,y2:u+(o>=0?6:-6),stroke:c,"stroke-width":.75,"stroke-opacity":.55},h),le("line",{x1:e,y1:u,x2:n,y2:u,stroke:c,"stroke-width":1.1,"marker-start":"url(#bp-arrow-start)","marker-end":"url(#bp-arrow-end)"},h);const m=le("text",{x:(e+n)*.5,y:u+s,fill:c,"font-size":p,"font-family":"ui-monospace, SFMono-Regular, Menlo, monospace","font-weight":"600","text-anchor":"middle"},h);m.textContent=r}return h}function k0(i,e){if(!i)throw new Error("createChassisBlueprintView requires a valid container element.");let t=0,n="all",a=null,r="mali-full";const o=document.createElement("div");o.style.width="100%",o.style.height="100%",o.style.minHeight="460px",o.style.background="#07111f",o.style.borderRadius="8px",o.style.overflow="hidden",o.style.position="relative",i.appendChild(o);const s=le("svg",{viewBox:Ss.all,width:"100%",height:"100%",preserveAspectRatio:"xMidYMid meet",style:"display:block; user-select:none;"},o),l=le("defs",{},s),c=le("pattern",{id:"bp-grid-minor",width:20,height:20,patternUnits:"userSpaceOnUse"},l);le("path",{d:"M 20 0 L 0 0 0 20",fill:"none",stroke:"#10243e","stroke-width":.6},c);const p=le("pattern",{id:"bp-grid-major",width:100,height:100,patternUnits:"userSpaceOnUse"},l);le("rect",{width:100,height:100,fill:"url(#bp-grid-minor)"},p),le("path",{d:"M 100 0 L 0 0 0 100",fill:"none",stroke:"#1a385c","stroke-width":1.1},p);const h=(y,U,F)=>{const A=le("marker",{id:y,viewBox:"0 0 10 10",refX:U,refY:5,markerWidth:6,markerHeight:6,orient:"auto"},l);le("path",{d:F,fill:"#38bdf8"},A)};h("bp-arrow-start",1,"M 9 2 L 1 5 L 9 8 z"),h("bp-arrow-end",9,"M 1 2 L 9 5 L 1 8 z"),le("rect",{x:0,y:0,width:1400,height:940,fill:"#071426"},s),le("rect",{x:0,y:0,width:1400,height:940,fill:"url(#bp-grid-major)"},s),le("rect",{x:14,y:12,width:1372,height:916,fill:"none",stroke:"#2563eb","stroke-opacity":.55,"stroke-width":1.5},s);const u=le("g",{id:"bp-view-top"},s),m=le("g",{id:"bp-view-side"},s),v=le("g",{id:"bp-view-steering"},s),_=le("g",{id:"bp-title-block"},s),d=le("g",{id:"bp-callout-pins"},s);let f=null,T=null,g=null,S=null,O=null,k=null;const P=new Map;function L(y){a=y||null,P.forEach((U,F)=>{const A=F===a;U.circle.setAttribute("stroke",A?"#38bdf8":"#f59e0b"),U.circle.setAttribute("fill",A?"#0284c7":"#0f172a"),U.ring.setAttribute("stroke-opacity",A?"1":"0"),U.tagBg.setAttribute("stroke",A?"#38bdf8":"#334155")})}function b(){const y=Ql[r];u.innerHTML="",m.innerHTML="",v.innerHTML="",_.innerHTML="",d.innerHTML="",P.clear(),le("rect",{x:24,y:20,width:1352,height:398,fill:"#071426","fill-opacity":.35,stroke:"#1e3a5f","stroke-width":1.1},u);const U=le("text",{x:38,y:42,fill:"#7dd3fc","font-family":"ui-monospace, SFMono-Regular, Menlo, monospace","font-size":13,"font-weight":"700","letter-spacing":"0.07em"},u);U.textContent=y.topTitle;const F=y.topScale,A=x=>720+x*F;le("line",{x1:120,y1:215,x2:1300,y2:215,stroke:"#38bdf8","stroke-opacity":.38,"stroke-width":1,"stroke-dasharray":"14 4 3 4"},u),f=le("g",{id:"bp-turning-circles"},u);const K=A(y.coachRearM),G=(y.coachFrontM-y.coachRearM)*F,J=y.overallWidthM*.5*F;le("rect",{x:K,y:215-J,width:G,height:J*2,fill:"#0c213d","fill-opacity":.45,stroke:"#60a5fa","stroke-width":1.2,"stroke-dasharray":"6 3"},u);const q=y.frameWidthM*.5*F,pe=y.railThickM*F;[-q,q-pe].forEach(x=>{le("rect",{x:K+8,y:215+x,width:G-16,height:pe,fill:"#1e3a5f",stroke:"#93c5fd","stroke-width":1.1},u)});const Q=(y.coachFrontM+y.coachRearM)*.5;for(let x=0;x<5;x++){const N=y.coachRearM+.16*(y.coachFrontM-y.coachRearM)+x/4*.68*(y.coachFrontM-y.coachRearM);le("rect",{x:A(N)-4,y:215-q,width:8,height:q*2,fill:"#1e3a5f",stroke:"#93c5fd","stroke-width":.9},u)}r==="mali-full"&&le("rect",{x:A(-4.32),y:215-.39*F,width:2.25*F,height:.78*F,fill:"#0f766e","fill-opacity":.28,stroke:"#2dd4bf","stroke-width":1.1,"stroke-dasharray":"4 2"},u);const se=A(y.tractorRearM),oe=(y.tractorFrontM-y.tractorRearM)*F;le("rect",{x:se,y:215-J*.94,width:oe,height:J*1.88,rx:12,fill:"#0c213d","fill-opacity":.45,stroke:"#60a5fa","stroke-width":1.2,"stroke-dasharray":"6 3"},u),[-q,q-pe].forEach(x=>{le("rect",{x:se+6,y:215+x,width:oe-12,height:pe,fill:"#1e3a5f",stroke:"#93c5fd","stroke-width":1.1},u)});for(let x=0;x<5;x++){const N=y.tractorRearM+.14*(y.tractorFrontM-y.tractorRearM)+x/4*.72*(y.tractorFrontM-y.tractorRearM);le("rect",{x:A(N)-4,y:215-q,width:8,height:q*2,fill:"#1e3a5f",stroke:"#93c5fd","stroke-width":.9},u)}const W=A(r==="mali-full"?2.42:1.02);le("rect",{x:W,y:200,width:42,height:30,rx:4,fill:"#0284c7","fill-opacity":.35,stroke:"#38bdf8","stroke-width":1.1},u),le("line",{x1:W,y1:215,x2:A(y.tractorRearAxM),y2:215,stroke:"#bae6fd","stroke-width":3},u),le("circle",{cx:A(y.tractorRearAxM),cy:215,r:12,fill:"#1e293b",stroke:"#38bdf8","stroke-width":1.2},u),r==="us-mini"?le("rect",{x:A(1.18),y:191,width:64,height:48,rx:4,fill:"#1d4ed8","fill-opacity":.32,stroke:"#60a5fa","stroke-width":1.1,"stroke-dasharray":"4 2"},u):le("rect",{x:A(2.96),y:151,width:52,height:14,rx:6,fill:"#1d4ed8","fill-opacity":.4,stroke:"#60a5fa","stroke-width":1},u),T=le("g",{id:"bp-top-towbar"},u);const V=y.trackWidthM*.5*F;[y.tractorFrontAxM,y.tractorRearAxM,y.coachFrontAxM,y.coachRearAxM].forEach(x=>{le("line",{x1:A(x),y1:215-V+10,x2:A(x),y2:215+V-10,stroke:"#94a3b8","stroke-width":5},u)}),g=le("g",{id:"bp-top-steering"},u),Wn(u,A(y.coachRearAxM),215+J+10,A(y.coachFrontAxM),215+J+10,y.dimCoachWB,{extOffset:24,textOffset:14}),Wn(u,A(y.coachRearM),215+J+10,A(y.coachFrontM),215+J+10,y.dimCoachLen,{extOffset:54,textOffset:14}),Wn(u,A(y.tractorRearAxM),215+J+10,A(y.tractorFrontAxM),215+J+10,y.dimTractorWB,{extOffset:24,textOffset:14}),Wn(u,A(y.tractorRearM),215+J+10,A(y.tractorFrontM),215+J+10,y.dimTractorLen,{extOffset:54,textOffset:14}),Wn(u,A(y.coachRearM)-10,215-J,A(y.coachRearM)-10,215+J,y.dimWidth,{vertical:!0,extOffset:-42,textOffset:-8}),Wn(u,A(y.tractorFrontAxM)+28,215-V,A(y.tractorFrontAxM)+28,215+V,y.dimTrack,{vertical:!0,extOffset:38,textOffset:14}),le("rect",{x:24,y:430,width:812,height:456,fill:"#071426","fill-opacity":.35,stroke:"#1e3a5f","stroke-width":1.1},m);const $=le("text",{x:38,y:452,fill:"#7dd3fc","font-family":"ui-monospace, SFMono-Regular, Menlo, monospace","font-size":12.5,"font-weight":"700","letter-spacing":"0.06em"},m);$.textContent=y.sideTitle;const de=y.sideScale,ee=x=>445+x*de,te=x=>795-x*de;le("line",{x1:48,y1:te(0),x2:810,y2:te(0),stroke:"#94a3b8","stroke-width":1.6},m);const ye=ee(Q),ke=r==="mali-full"?.2:.08;le("path",{d:`M ${ye-36} ${te(0)} Q ${ye} ${te(ke)} ${ye+36} ${te(0)} Z`,fill:"#f59e0b","fill-opacity":.25,stroke:"#fbbf24","stroke-width":1.3},m);const We=le("text",{x:ye,y:te(0)+16,fill:"#fbbf24","font-family":"ui-monospace, SFMono-Regular, Menlo, monospace","font-size":9.5,"text-anchor":"middle"},m);We.textContent=y.bumpLabel,le("line",{x1:ee(y.coachRearAxM),y1:te(0),x2:ee(Q),y2:te(y.groundClearanceM),stroke:"#2dd4bf","stroke-width":1,"stroke-dasharray":"4 3"},m),le("line",{x1:ee(y.coachFrontAxM),y1:te(0),x2:ee(Q),y2:te(y.groundClearanceM),stroke:"#2dd4bf","stroke-width":1,"stroke-dasharray":"4 3"},m),le("line",{x1:ee(y.coachRearM+.15),y1:te(y.groundClearanceM),x2:ee(y.tractorFrontM-.15),y2:te(y.groundClearanceM),stroke:"#2dd4bf","stroke-opacity":.45,"stroke-width":.9,"stroke-dasharray":"8 4"},m);const Ue=r==="mali-full"?.48:.28,Fe=r==="mali-full"?.64:.33;le("rect",{x:ee(y.coachRearM),y:te(y.bodyTopM),width:(y.coachFrontM-y.coachRearM)*de,height:(y.bodyTopM-Fe)*de,fill:"#0c213d","fill-opacity":.35,stroke:"#60a5fa","stroke-width":1.2},m),le("rect",{x:ee(y.coachRearM),y:te(Fe),width:(y.coachFrontM-y.coachRearM)*de,height:(Fe-Ue)*de,fill:"#1e3a5f",stroke:"#93c5fd","stroke-width":1.1},m),r==="mali-full"?le("rect",{x:ee(-4.32),y:te(.48),width:2.25*de,height:.22*de,fill:"#0f766e","fill-opacity":.45,stroke:"#2dd4bf","stroke-width":1.3},m):le("rect",{x:ee(1.06),y:te(.5),width:.52*de,height:.22*de,fill:"#1d4ed8","fill-opacity":.55,stroke:"#60a5fa","stroke-width":1.3},m),le("rect",{x:ee(y.coachRearM+.15),y:te(y.overallHeightM),width:(y.coachFrontM-y.coachRearM-.3)*de,height:(y.overallHeightM-y.bodyTopM)*de,fill:"#0f172a",stroke:"#38bdf8","stroke-width":1.2},m),le("rect",{x:ee(y.tractorRearM),y:te(Fe),width:(y.tractorFrontM-y.tractorRearM)*de,height:(Fe-Ue)*de,fill:"#1e3a5f",stroke:"#93c5fd","stroke-width":1.1},m);const C=r==="mali-full"?2.7:.85,Te=r==="mali-full"?4.3:1.85,me=r==="mali-full"?4.6:2.02,xe=r==="mali-full"?1.42:.72;le("path",{d:`M ${ee(C)} ${te(Fe)} L ${ee(y.tractorFrontM)} ${te(Fe)} L ${ee(y.tractorFrontM)} ${te(xe-.05)} L ${ee(me)} ${te(xe)} L ${ee(Te)} ${te(y.bodyTopM)} L ${ee(C)} ${te(y.bodyTopM)} Z`,fill:"#0c213d","fill-opacity":.4,stroke:"#60a5fa","stroke-width":1.2},m),le("line",{x1:ee(y.coachFrontM),y1:te(Ue+.02),x2:ee(y.hitchM),y2:te(y.couplerHeightM),stroke:"#f97316","stroke-width":4},m),le("circle",{cx:ee(y.hitchM),cy:te(y.couplerHeightM),r:5,fill:"#f97316",stroke:"#fff7ed","stroke-width":1},m),le("line",{x1:ee(y.hitchM),y1:te(y.couplerHeightM),x2:ee(y.tractorRearM),y2:te(Ue+.04),stroke:"#f97316","stroke-width":3.5},m),[y.coachRearAxM,y.coachFrontAxM,y.tractorRearAxM,y.tractorFrontAxM].forEach(x=>{const N=ee(x),Y=te(y.tireRadiusM),re=y.tireRadiusM*de;le("path",{d:`M ${N-22} ${te(Ue)} Q ${N} ${te(y.tireRadiusM+.02)} ${N+22} ${te(Ue)}`,fill:"none",stroke:"#60a5fa","stroke-width":3},m),le("line",{x1:N+4,y1:te(y.tireRadiusM+.02),x2:N+14,y2:te(Fe+.05),stroke:"#38bdf8","stroke-width":2.5},m),le("circle",{cx:N,cy:Y,r:re,fill:"#0b1526",stroke:"#cbd5e1","stroke-width":2},m),le("circle",{cx:N,cy:Y,r:re*.52,fill:"#1e293b",stroke:"#94a3b8","stroke-width":1.4},m),le("circle",{cx:N,cy:Y,r:3.5,fill:"#38bdf8"},m)}),Wn(m,ee(y.coachRearM)-6,te(y.overallHeightM),ee(y.coachRearM)-6,te(0),y.dimHeight,{vertical:!0,extOffset:-36,textOffset:-8}),Wn(m,ee(Q+.35),te(y.groundClearanceM),ee(Q+.35),te(0),y.dimClearance,{vertical:!0,extOffset:16,textOffset:14,fontSize:10,color:"#2dd4bf"}),Wn(m,ee(y.hitchM),te(y.couplerHeightM),ee(y.hitchM),te(0),y.dimCoupler,{vertical:!0,extOffset:18,textOffset:14,fontSize:10,color:"#fb923c"}),le("rect",{x:852,y:430,width:524,height:456,fill:"#071426","fill-opacity":.35,stroke:"#1e3a5f","stroke-width":1.1},v);const ue=le("text",{x:866,y:452,fill:"#7dd3fc","font-family":"ui-monospace, SFMono-Regular, Menlo, monospace","font-size":12.5,"font-weight":"700","letter-spacing":"0.06em"},v);ue.textContent=y.steerTitle,S=le("g",{id:"bp-steer-detail-dynamic"},v),le("rect",{x:868,y:766,width:492,height:106,rx:4,fill:"#0a1c34",stroke:"#1e3a5f","stroke-width":1},v),O=le("text",{x:882,y:790,fill:"#fbbf24","font-family":"ui-monospace, SFMono-Regular, Menlo, monospace","font-size":12,"font-weight":"700"},v),k=le("text",{x:882,y:811,fill:"#38bdf8","font-family":"ui-monospace, SFMono-Regular, Menlo, monospace","font-size":11},v);const qe=le("text",{x:882,y:834,fill:"#cbd5e1","font-family":"ui-sans-serif, system-ui, sans-serif","font-size":11},v);qe.textContent=y.steerNote1;const Se=le("text",{x:882,y:852,fill:"#cbd5e1","font-family":"ui-sans-serif, system-ui, sans-serif","font-size":11},v);Se.textContent=y.steerNote2,le("rect",{x:24,y:894,width:1352,height:28,fill:"#0a192f",stroke:"#1e3a5f","stroke-width":1},_);const w=le("text",{x:38,y:912,fill:"#94a3b8","font-family":"ui-monospace, SFMono-Regular, Menlo, monospace","font-size":10.5},_);w.textContent=y.titleBlock,y.pins.forEach(x=>{const N=le("g",{style:"cursor: pointer;","data-callout-id":x.id},d),Y=le("circle",{cx:x.x,cy:x.y,r:15,fill:"none",stroke:"#38bdf8","stroke-width":1.5,"stroke-opacity":0},N),re=le("circle",{cx:x.x,cy:x.y,r:11,fill:"#0f172a",stroke:"#f59e0b","stroke-width":1.8},N),ie=le("text",{x:x.x,y:x.y+4,fill:"#fef3c7","font-family":"ui-monospace, SFMono-Regular, Menlo, monospace","font-size":11,"font-weight":"700","text-anchor":"middle"},N);ie.textContent=x.num;const Ie=le("rect",{x:x.x+14,y:x.y-10,width:x.label.length*6.4+12,height:19,rx:3,fill:"#091526","fill-opacity":.88,stroke:"#334155","stroke-width":.9},N),he=le("text",{x:x.x+20,y:x.y+3,fill:"#e2e8f0","font-family":"ui-sans-serif, system-ui, sans-serif","font-size":10,"font-weight":"600"},N);he.textContent=x.label,N.addEventListener("mouseenter",()=>{re.setAttribute("stroke","#38bdf8"),Y.setAttribute("stroke-opacity","0.7")}),N.addEventListener("mouseleave",()=>{a!==x.id&&(re.setAttribute("stroke","#f59e0b"),Y.setAttribute("stroke-opacity","0"))}),N.addEventListener("click",()=>{L(x.id),typeof e=="function"&&e(x.id)}),P.set(x.id,{g:N,ring:Y,circle:re,tagBg:Ie})}),a&&L(a)}function M(y){const U=Ql[r],F=U.topScale,A=he=>720+he*F,K=U.trackWidthM*.5*F,G=ec(Number(y)||0,-35,35),J=G*Math.PI/180;g.innerHTML="",T.innerHTML="",f.innerHTML="";const q=A(U.hitchM),pe=215,Q=A(U.coachFrontM),se=-J*.25,oe=Q-q,W=(he,Me)=>({x:q+he*Math.cos(se)-Me*Math.sin(se),y:pe+he*Math.sin(se)+Me*Math.cos(se)}),V=r==="mali-full"?.38:.2,$=W(oe,-V*F),de=W(oe,V*F);le("line",{x1:q,y1:pe,x2:$.x,y2:$.y,stroke:"#f97316","stroke-width":3.5},T),le("line",{x1:q,y1:pe,x2:de.x,y2:de.y,stroke:"#f97316","stroke-width":3.5},T),le("circle",{cx:q,cy:pe,r:6,fill:"#f97316",stroke:"#fff7ed","stroke-width":1.2},T);const ee=(he,Me,tt)=>{const fe=G*tt,Ce=-fe,Be=A(he),He=A(Me),we=-fe,ne=-Ce,H=r==="mali-full"?48:54,R=r==="mali-full"?18:24,I=(ut,et,Tt)=>{[-K,K].forEach(It=>{const Lt=215+It,wt=le("g",{transform:`rotate(${et.toFixed(2)} ${ut} ${Lt})`},g);Tt?(le("rect",{x:ut-24,y:Lt-14,width:48,height:12,rx:3,fill:"#0f172a",stroke:"#e2e8f0","stroke-width":1.5},wt),le("rect",{x:ut-24,y:Lt+2,width:48,height:12,rx:3,fill:"#0f172a",stroke:"#e2e8f0","stroke-width":1.5},wt)):le("rect",{x:ut-H*.5,y:Lt-R*.5,width:H,height:R,rx:4,fill:"#0f172a",stroke:"#e2e8f0","stroke-width":1.6},wt),le("circle",{cx:ut,cy:Lt,r:3,fill:"#f59e0b"},wt)})};I(Be,we,!1),I(He,ne,r==="mali-full"&&he>0);const ce=18,X=we*Math.PI/180,ae=ne*Math.PI/180,_e={x:Be-16-Math.sin(X)*-ce,y:215+Math.cos(X)*-ce},ve={x:Be-16-Math.sin(X)*ce,y:215+Math.cos(X)*ce},Xe={x:He+16-Math.sin(ae)*-ce,y:215+Math.cos(ae)*-ce},ot={x:He+16-Math.sin(ae)*ce,y:215+Math.cos(ae)*ce};le("line",{x1:_e.x,y1:_e.y,x2:ve.x,y2:ve.y,stroke:"#fbbf24","stroke-width":2.6},g),le("line",{x1:Xe.x,y1:Xe.y,x2:ot.x,y2:ot.y,stroke:"#fbbf24","stroke-width":2.6},g),le("line",{x1:_e.x,y1:_e.y,x2:ot.x,y2:ot.y,stroke:"#f59e0b","stroke-width":2,"stroke-opacity":.9},g),le("line",{x1:ve.x,y1:ve.y,x2:Xe.x,y2:Xe.y,stroke:"#f59e0b","stroke-width":2,"stroke-opacity":.9},g)};if(ee(U.tractorFrontAxM,U.tractorRearAxM,1),ee(U.coachFrontAxM,U.coachRearAxM,.9),Math.abs(G)>=2){const Me=(U.tractorFrontAxM-U.tractorRearAxM)*.5/Math.tan(Math.abs(J)),tt=G>0?-1:1,fe=A((U.tractorFrontAxM+U.tractorRearAxM)*.5),Ce=215+tt*Me*F,Be=(Me+U.overallWidthM*.5)*F,He=Math.max(20,(Me-U.overallWidthM*.5)*F);le("circle",{cx:fe,cy:Ce,r:Be,fill:"none",stroke:"#2dd4bf","stroke-width":1,"stroke-dasharray":"5 4","stroke-opacity":.5},f),le("circle",{cx:fe,cy:Ce,r:He,fill:"none",stroke:"#2dd4bf","stroke-width":1,"stroke-dasharray":"5 4","stroke-opacity":.4},f)}S.innerHTML="";const te=610,ye=1235,ke=995,We=92;le("line",{x1:ye,y1:te-We,x2:ye,y2:te+We,stroke:"#64748b","stroke-width":7},S),le("line",{x1:ke,y1:te-We,x2:ke,y2:te+We,stroke:"#64748b","stroke-width":7},S),le("line",{x1:895,y1:te,x2:1335,y2:te,stroke:"#38bdf8","stroke-opacity":.35,"stroke-width":1,"stroke-dasharray":"10 4 3 4"},S);const Ue=(he,Me,tt,fe)=>{const Ce=-Me,Be=Ce*Math.PI/180,He=30,we=[];[-We,We].forEach(H=>{const R=te+H,I=le("g",{transform:`rotate(${Ce.toFixed(2)} ${he} ${R})`},S);le("rect",{x:he-28,y:R-11,width:56,height:22,rx:4,fill:"#0f172a",stroke:fe,"stroke-width":2},I);const ce=he>1115?-1:1;le("line",{x1:he,y1:R,x2:he+ce*He,y2:R,stroke:"#fbbf24","stroke-width":3},I),le("circle",{cx:he,cy:R,r:4,fill:"#fbbf24"},I),we.push({x:he+ce*He*Math.cos(Be),y:R+ce*He*Math.sin(Be)})}),le("line",{x1:we[0].x,y1:we[0].y,x2:we[1].x,y2:we[1].y,stroke:"#f59e0b","stroke-width":2.8},S);const ne=le("text",{x:he,y:te-We-22,fill:fe,"font-family":"ui-monospace, SFMono-Regular, Menlo, monospace","font-size":11,"font-weight":"700","text-anchor":"middle"},S);return ne.textContent=tt,{steerRad:Be}},Fe=G>=0?"+":"",C=-G,Te=C>=0?"+":"",me=Ue(ye,G,`FRONT (${Fe}${G.toFixed(1)}°)`,"#38bdf8"),xe=Ue(ke,C,`REAR (${Te}${C.toFixed(1)}°)`,"#2dd4bf"),ue=32,qe=ye-42,Se=ke+42,w={x:qe+Math.sin(me.steerRad)*ue,y:te-Math.cos(me.steerRad)*ue},x={x:qe-Math.sin(me.steerRad)*ue,y:te+Math.cos(me.steerRad)*ue},N={x:Se+Math.sin(xe.steerRad)*ue,y:te-Math.cos(xe.steerRad)*ue},Y={x:Se-Math.sin(xe.steerRad)*ue,y:te+Math.cos(xe.steerRad)*ue};le("line",{x1:w.x,y1:w.y,x2:Y.x,y2:Y.y,stroke:"#f97316","stroke-width":3.2},S),le("line",{x1:x.x,y1:x.y,x2:N.x,y2:N.y,stroke:"#fbbf24","stroke-width":3.2},S),le("line",{x1:w.x,y1:w.y,x2:x.x,y2:x.y,stroke:"#e2e8f0","stroke-width":4},S),le("line",{x1:N.x,y1:N.y,x2:Y.x,y2:Y.y,stroke:"#e2e8f0","stroke-width":4},S),[w,x,N,Y].forEach(he=>{le("circle",{cx:he.x,cy:he.y,r:4.5,fill:"#f59e0b",stroke:"#0f172a","stroke-width":1.2},S)}),le("circle",{cx:qe,cy:te,r:5,fill:"#38bdf8"},S),le("circle",{cx:Se,cy:te,r:5,fill:"#2dd4bf"},S);const re=Math.abs(J),ie=U.halfWheelbaseForTurnM;let Ie;if(re<.015)Ie="∞ (STRAIGHT TRACKING)";else if(r==="us-mini"){const he=ie/Math.tan(re),Me=ie*2/Math.tan(re);Ie=`R = ${he.toFixed(1)} m / ${(he*3.28084).toFixed(1)} ft (vs ${Me.toFixed(1)} m 2WS)`}else Ie=`R = ${(ie/Math.tan(re)).toFixed(1)} m (vs ${(ie*2/Math.tan(re)).toFixed(1)} m 2WS)`;O.textContent=`FRONT: ${Fe}${G.toFixed(1)}°  |  REAR: ${Te}${C.toFixed(1)}° (SYNCHRONIZED 4WS)`,k.textContent=r==="us-mini"?`MINI-US 49.2" WB TURN RADIUS: ${Ie}`:`COACH 3.2m WB TURN RADIUS: ${Ie}`}return b(),M(0),{setScaleProfile(y){const U=y==="us-mini"?"us-mini":"mali-full";U!==r&&(r=U,b(),M(t))},setSteeringAngle(y){t=ec(Number(y)||0,-35,35),M(t)},setView(y){n=Ss[y]?y:"all",s.setAttribute("viewBox",Ss[n])},selectCallout(y){L(y)},destroy(){o.parentNode===i&&i.removeChild(o)}}}const Ua=610,tc={coach:{seatsPerCoach:18},powertrainOptions:{electric:{label:"50 kW PMSM + 96 kWh IP65 LFP + 3.2 kWp Solar Canopy",motorKw:50,peakTorqueNm:380,batteryKwh:96,chemistry:"LiFePO4 (LFP) 144V, IP65 dust/monsoon sealed",rangeKm:135,chargeHours:5.5,solarAssistKw:3.2,opexPerKmUsd:.14},diesel:{label:"3.8L Tier-3 Tropicalized Turbo Diesel",engineKw:65,peakTorqueNm:290,tankLiters:110,rangeKm:420,fuelLPer100Km:24,opexPerKmUsd:.38}}},Cr=[{id:"ch-steel-stock",subsystem:"Chassis & Frame",partName:"S355J2H Structural RHS & Plate Steel",spec:"160x80x6 mm main rails, 100x50x4 mm cross-members, 8 mm gusset plates",qtyTractor:1,qtyPerCoach:1,unitCostUsd:1180,originTier:"west-africa-regional",sourceLocation:"Dakar Port / Abidjan Vridi",supplierExample:"Sénégal Acier / SOTACI Abidjan",leadTimeWeeks:3,notes:"UEMOA regional steel stock; transported via Dakar-Bamako or Abidjan-Bamako road corridor.",powertrainFilter:"all"},{id:"ch-fab-welding",subsystem:"Chassis & Frame",partName:"Ladder Frame Jig Welding & Zinc-Epoxy Priming",spec:"MIG/MAG structural welding, stress relief, 2-coat zinc-rich primer for rainy season",qtyTractor:1,qtyPerCoach:1,unitCostUsd:1350,originTier:"mali-local",sourceLocation:"Bamako — ZI Sotuba",supplierExample:"Ateliers Chaudronnerie Sotuba / Métal Soudan",leadTimeWeeks:3,notes:"Fabricated in Sotuba heavy industrial zone on modular master welding jigs.",powertrainFilter:"all"},{id:"ch-coupler",subsystem:"Chassis & Frame",partName:"A-Frame Drawbar, Pintle Hitch & Safety Chains",spec:"480 mm hitch height, 8,000 kg tow rating, forged eye + dual breakaway chains",qtyTractor:0,qtyPerCoach:1,unitCostUsd:540,originTier:"mali-local",sourceLocation:"Bamako — ZI Sotuba",supplierExample:"Atelier Mécanique Dialakorobougou",leadTimeWeeks:2,notes:"Connects 1,100 mm rear hitch overhang to 1,200 mm coach drawbar; zero-play spherical bushing.",powertrainFilter:"all"},{id:"ax-steer-axle",subsystem:"Steering & Axles",partName:"3.5t Steerable Axle Beam & Kingpin Assembly",spec:"1,850 mm track width, heavy-duty forged I-beam, sealed tapered roller bearings",qtyTractor:2,qtyPerCoach:2,unitCostUsd:1150,originTier:"global-import",sourceLocation:"China / Turkey (via Dakar Port)",supplierExample:"Shandong Fangsheng / Konya Commercial Axle",leadTimeWeeks:7,notes:"Two identical steerable axles per coach enable symmetric 4WS follow-the-leader geometry.",powertrainFilter:"all"},{id:"ax-cnc-knuckles",subsystem:"Steering & Axles",partName:"CNC Steering Knuckles, Bellcranks & Brackets",spec:"42CrMo4 machined steering arms, hardened kingpin sleeves, dust-booted joints",qtyTractor:4,qtyPerCoach:4,unitCostUsd:185,originTier:"west-africa-regional",sourceLocation:"Kumasi — Suame Magazine (Ghana)",supplierExample:"Suame Precision CNC Cluster / GRATIS Foundation",leadTimeWeeks:4,notes:"Precision CNC machining leveraged from Kumasi automotive fabrication cluster.",powertrainFilter:"all"},{id:"ax-4ws-linkage",subsystem:"Steering & Axles",partName:"Crossed-Pantograph 4WS Tie-Rod Linkage",spec:"Diagonal push-pull steel rods with M20 sealed rod ends (+alpha front -> -alpha rear)",qtyTractor:1,qtyPerCoach:1,unitCostUsd:680,originTier:"mali-local",sourceLocation:"Bamako — ZI Sotuba & ENI-ABT",supplierExample:"Ateliers Sotuba + ENI-ABT Mechanical Lab",leadTimeWeeks:2,notes:"Purely mechanical crossed linkage keeps rear wheels tracking tractor arc with <0.30 m off-tracking.",powertrainFilter:"all"},{id:"ax-power-steer",subsystem:"Steering & Axles",partName:"Electro-Hydraulic Power Steering & Orbitrol Valve",spec:"24V/144V EHPS pump + 125 cc/rev closed-center steering orbital unit",qtyTractor:1,qtyPerCoach:0,unitCostUsd:820,originTier:"global-import",sourceLocation:"EU / China (via Abidjan Port)",supplierExample:"Danfoss Steering / XCMG Hydraulic",leadTimeWeeks:6,notes:"Reduces driver steering effort on tight Bamako roundabouts and ACI 2000 U-turns.",powertrainFilter:"all"},{id:"su-leaf-springs",subsystem:"Suspension & Brakes",partName:"Multi-Leaf Parabolic Spring Packs & Bushings",spec:"5-leaf heavy-duty parabolic pack, polyurethane Harmattan-resistant eye bushings",qtyTractor:4,qtyPerCoach:4,unitCostUsd:210,originTier:"west-africa-regional",sourceLocation:"Abidjan — Yopougon (Côte d'Ivoire)",supplierExample:"Ivoire Ressorts / CICA Auto Vridi",leadTimeWeeks:3,notes:"Tuned for 260 mm static ground clearance and Bamako dos d'âne (speed bump) impact loads.",powertrainFilter:"all"},{id:"su-dampers",subsystem:"Suspension & Brakes",partName:"Tropicalized Twin-Tube Shock Absorbers",spec:"High-temp synthetic oil, dust-shielded piston rod rated to 50°C ambient",qtyTractor:4,qtyPerCoach:4,unitCostUsd:95,originTier:"west-africa-regional",sourceLocation:"Abidjan / Dakar Hub",supplierExample:"CFAO Mobility Parts West Africa",leadTimeWeeks:3,notes:"Prevents pitch oscillation when crossing consecutive speed bumps on Route de Koulikoro.",powertrainFilter:"all"},{id:"su-wheels-tires",subsystem:"Suspension & Brakes",partName:"Commercial Radial Tires 215/75R17.5 & Steel Rims",spec:"16-ply all-position regional tire, 6-stud commercial steel wheel",qtyTractor:4,qtyPerCoach:4,unitCostUsd:245,originTier:"west-africa-regional",sourceLocation:"Dakar / Abidjan Depot",supplierExample:"Michelin / Triangle West Africa Distribution",leadTimeWeeks:2,notes:"Standard West African light-truck tire size; spare replacements stocked locally in Bamako.",powertrainFilter:"all"},{id:"br-tractor-kit",subsystem:"Suspension & Brakes",partName:"Dual-Circuit Hydraulic Disc/Drum Tractor Brake Kit",spec:"Split front/rear master cylinder, vacuum/electric booster, parking brake",qtyTractor:1,qtyPerCoach:0,unitCostUsd:1250,originTier:"global-import",sourceLocation:"Turkey / India (via Dakar Port)",supplierExample:"Knorr-Bremse / Bosch Commercial",leadTimeWeeks:6,notes:"Meets Mali DNT / ANASER dual-circuit braking redundancy mandate.",powertrainFilter:"all"},{id:"br-coach-electric",subsystem:"Suspension & Brakes",partName:"Proportional Electric & Overrun Trailer Brake Actuators",spec:"4-wheel electric-hydraulic drum actuators + breakaway battery & cable",qtyTractor:0,qtyPerCoach:1,unitCostUsd:790,originTier:"global-import",sourceLocation:"EU / China (via Dakar Port)",supplierExample:"AL-KO / Dexter Commercial Brake Systems",leadTimeWeeks:6,notes:"Synchronizes coach deceleration with tractor braking on 6% bridge grades; auto-locks on decouple.",powertrainFilter:"all"},{id:"pw-lfp-pack",subsystem:"Powertrain & Energy",partName:"IP65 LFP Battery Pack (144V, 96 kWh) with Smart BMS",spec:"Prismatic LiFePO4 cells, 3,500+ cycles at 45°C, active fan-baffle cooling",qtyTractor:1,qtyPerCoach:0,unitCostUsd:16800,originTier:"global-import",sourceLocation:"China (via Dakar Port)",supplierExample:"CATL / EVE Energy Commercial Pack",leadTimeWeeks:9,notes:"LFP chemistry selected for thermal stability in 45°C Sahel climate; delivers ~135 km range.",powertrainFilter:"electric"},{id:"pw-pmsm-motor",subsystem:"Powertrain & Energy",partName:"50 kW PMSM Traction Motor, Inverter & 5.4:1 Reducer",spec:"144V nominal, 380 Nm peak torque, IP65 sealed housing, regenerative braking",qtyTractor:1,qtyPerCoach:0,unitCostUsd:5400,originTier:"global-import",sourceLocation:"China / EU (via Dakar Port)",supplierExample:"Broad-Ocean / Curtis Instruments",leadTimeWeeks:8,notes:"High low-end torque pulls 11.25 t gross train up 6% Bamako bridge approaches effortlessly.",powertrainFilter:"electric"},{id:"pw-battery-enclosure",subsystem:"Powertrain & Energy",partName:"IP65 Dust-Tight Underfloor Battery Cradle & Air Ducting",spec:"3 mm folded steel tray, EPDM Harmattan seals, replaceable cyclonic air filter",qtyTractor:1,qtyPerCoach:0,unitCostUsd:950,originTier:"mali-local",sourceLocation:"Bamako — ZI Sotuba",supplierExample:"Chaudronnerie Sotuba",leadTimeWeeks:2,notes:"Protects cells from Harmattan silica dust and 260 mm rainy-season road splash.",powertrainFilter:"electric"},{id:"pw-solar-canopy",subsystem:"Powertrain & Energy",partName:"Solar Canopy PV Array (800 W/unit) & MPPT Boost Chargers",spec:"Monocrystalline half-cut panels + 144V step-up MPPT (3.2 kWp across 1+3 train)",qtyTractor:1,qtyPerCoach:1,unitCostUsd:780,originTier:"global-import",sourceLocation:"China (via Dakar / Lomé)",supplierExample:"JinkoSolar / Victron Energy",leadTimeWeeks:6,notes:"Generates ~14-16 kWh/day in Bamako insolation (6.1 kWh/m2/day), offsetting EDM grid outages.",powertrainFilter:"electric"},{id:"pw-obc-charger",subsystem:"Powertrain & Energy",partName:"15 kW Depot Charger & EDM Surge-Protected Wallbox",spec:"380V 3-phase input with wide voltage tolerance (300-440V) for EDM grid",qtyTractor:1,qtyPerCoach:0,unitCostUsd:1850,originTier:"global-import",sourceLocation:"China / EU (via Dakar)",supplierExample:"Dilong / Shinry Power",leadTimeWeeks:6,notes:"Full overnight recharge in 5.5 hours; compatible with depot solar-hybrid inverter.",powertrainFilter:"electric"},{id:"pw-diesel-engine",subsystem:"Powertrain & Energy",partName:"3.8L Tier-3 Turbo Diesel Engine & Heavy Gearbox",spec:"65 kW, 290 Nm mechanical/common-rail tolerant of local Mali ULSD/500 ppm diesel",qtyTractor:1,qtyPerCoach:0,unitCostUsd:7800,originTier:"global-import",sourceLocation:"India / China (via Abidjan Port)",supplierExample:"Cummins ISF3.8 / Ashok Leyland",leadTimeWeeks:7,notes:"Proven regional serviceability across Bamako heavy-truck workshops.",powertrainFilter:"diesel"},{id:"pw-diesel-cooling",subsystem:"Powertrain & Energy",partName:"Tropicalized Radiator, Intercooler & 110 L Fuel Tank",spec:"5-row aluminum core rated for 45°C idle operation, baffled steel diesel tank",qtyTractor:1,qtyPerCoach:0,unitCostUsd:1450,originTier:"mali-local",sourceLocation:"Bamako — ZI Sotuba",supplierExample:"Radiateurs du Mali / Sotuba",leadTimeWeeks:2,notes:"Prevents overheating during slow 20 km/h urban parade operation.",powertrainFilter:"diesel"},{id:"pw-diesel-aux",subsystem:"Powertrain & Energy",partName:"Cyclonic Harmattan Pre-Cleaner & Exhaust Muffler",spec:"2-stage centrifugal dust pre-filter + baffled spark-arresting exhaust",qtyTractor:1,qtyPerCoach:0,unitCostUsd:520,originTier:"west-africa-regional",sourceLocation:"Abidjan / Bobo-Dioulasso",supplierExample:"Donaldson West Africa / Burkina Métal",leadTimeWeeks:3,notes:"Essential for Harmattan season dust protection on laterite shoulders.",powertrainFilter:"diesel"},{id:"bd-tractor-cab",subsystem:"Bodywork & Interior",partName:"Locomotive-Style Tractor Cab, Glazing & Driver Console",spec:"Tubular steel frame, laminated windshield, tropical roof insulation, ergonomic seat",qtyTractor:1,qtyPerCoach:0,unitCostUsd:3600,originTier:"mali-local",sourceLocation:"Bamako — ZI Dialakorobougou",supplierExample:"Carrosserie Industrielle Bamako",leadTimeWeeks:4,notes:"Open-side ventilated heritage locomotive styling with lockable weather curtains.",powertrainFilter:"all"},{id:"bd-coach-super",subsystem:"Bodywork & Interior",partName:"Coach Steel Roll-Cage, Side Skirts & Canopy Structure",spec:"40x40x3 mm RHS pillars, safety grab rails, fold-down step & side chain gates",qtyTractor:0,qtyPerCoach:1,unitCostUsd:2400,originTier:"mali-local",sourceLocation:"Bamako — ZI Sotuba / Ségou",supplierExample:"Ateliers Sotuba / Ségou Construction Métallique",leadTimeWeeks:3,notes:"High-airflow open-sided coach with roll-down transparent PVC monsoon screens.",powertrainFilter:"all"},{id:"bd-fiberglass-seats",subsystem:"Bodywork & Interior",partName:"Molded FRP Bench Seats (18 seats/coach) & Fairings",spec:"UV-stabilized fiberglass benches, easy-wash drainage channels, roof nose cowls",qtyTractor:0,qtyPerCoach:1,unitCostUsd:1650,originTier:"west-africa-regional",sourceLocation:"Thiès (Senegal)",supplierExample:"Senbus Industrie Ecosystem Thiès",leadTimeWeeks:4,notes:"Leverages Senegal established bus-body FRP molding & seating supply chain.",powertrainFilter:"all"},{id:"bd-flooring-paint",subsystem:"Bodywork & Interior",partName:"Anti-Slip Checker Floor & Polyurethane Automotive Paint",spec:"3 mm aluminum treadplate deck, Mali green/gold/red UV-resistant 2K topcoat",qtyTractor:1,qtyPerCoach:1,unitCostUsd:690,originTier:"west-africa-regional",sourceLocation:"Abidjan Vridi / Bamako",supplierExample:"La Seigneurie / AkzoNobel Côte d'Ivoire",leadTimeWeeks:2,notes:"Washable deck withstands heavy rainy-season foot traffic.",powertrainFilter:"all"},{id:"el-harness-lights",subsystem:"Electrical & Safety",partName:"IP67 Wiring Harnesses, LED Lighting & 24V Aux System",spec:"Loomed waterproof connectors, LED headlights, amber beacons, coach bell signal",qtyTractor:1,qtyPerCoach:1,unitCostUsd:480,originTier:"west-africa-regional",sourceLocation:"Abidjan Yopougon / Ouagadougou",supplierExample:"Faisceaux Auto CI / Burkina Élec",leadTimeWeeks:3,notes:"Inter-coach 7-pin waterproof umbilical carries brake, turn, marker, and bell signals.",powertrainFilter:"all"},{id:"el-telemetry-gov",subsystem:"Electrical & Safety",partName:"ANASER Speed Limiter (25-30 km/h), GPS & Rear Camera",spec:"Tamper-evident electronic speed governor, rear-coach wide-angle camera, PA mic",qtyTractor:1,qtyPerCoach:0,unitCostUsd:920,originTier:"global-import",sourceLocation:"EU / China (via Dakar)",supplierExample:"Teltonika / Veeder-Root Limiter",leadTimeWeeks:5,notes:"Mandatory for DNT/ANASER urban slow-shuttle homologation.",powertrainFilter:"all"},{id:"el-assembly-qa",subsystem:"Electrical & Safety",partName:"Final Assembly Labor, 4WS Alignment & ENI-ABT Testing",spec:"Mechanical integration, brake dyno, 4WS laser tracking check, 100 km track trial",qtyTractor:1,qtyPerCoach:1,unitCostUsd:1150,originTier:"mali-local",sourceLocation:"Bamako — Dialakorobougou & ENI-ABT",supplierExample:"Bamako Assembly Crew + ENI-ABT Engineering Lab",leadTimeWeeks:2,notes:"Builds skilled Malian EV/chassis technician capacity with ENI-ABT students.",powertrainFilter:"all"}],U0=[{id:"bamako-sotuba",name:"Zone Industrielle de Sotuba",city:"Bamako",country:"Mali",role:"Primary Steel Fabrication, Chassis Welding & Paint",tier:"mali-local",lat:12.666,lon:-7.915,partsSupplied:["Ladder Frame Welding & Zinc Priming","4WS Crossed-Pantograph Linkage","A-Frame Tow Couplers","IP65 Battery Steel Cradle","Coach Roll-Cage Superstructure"],corridorToBamakoKm:0,transitDays:1,tariffNote:"Domestic Malian fabrication (0% customs, 18% local TVA recoverable).",description:"Heart of Bamako heavy chaudronnerie and steel workshops; performs jig cutting, MIG welding, anti-corrosion priming, and final paint."},{id:"bamako-dialakorobougou",name:"ZI Dialakorobougou / Senou & ENI-ABT",city:"Bamako",country:"Mali",role:"Final Assembly, 4WS Alignment & Homologation Testing",tier:"mali-local",lat:12.535,lon:-7.935,partsSupplied:["Tractor Locomotive Cab Integration","Final Mechanical & EV Assembly","ENI-ABT Brake & Off-Tracking Validation","ANASER / DNT Track Trials"],corridorToBamakoKm:18,transitDays:1,tariffNote:"Domestic industrial zone near Modibo Keïta Airport with space for closed-circuit S-curve testing.",description:"Final train integration yard paired with ENI-ABT (École Nationale d'Ingénieurs) for structural, thermal, and 4WS kinematic testing."},{id:"segou-sikasso",name:"Ségou & Sikasso Metalworks",city:"Ségou / Sikasso",country:"Mali",role:"Secondary Steel Sub-Assemblies & Canopy Frames",tier:"mali-local",lat:13.431,lon:-6.215,partsSupplied:["Coach Roof Canopy Frames","Passenger Handrails & Boarding Steps","Secondary Sheet-Metal Brackets"],corridorToBamakoKm:240,transitDays:1,tariffNote:"Domestic RN6 / RN7 paved highway corridor to Bamako.",description:"Established agricultural-machinery metalworking cooperatives providing batch-produced tubular roof frames and railings."},{id:"dakar-thies",name:"Dakar Port & Thiès (Senbus Ecosystem)",city:"Dakar / Thiès",country:"Senegal",role:"UEMOA Maritime Gateway, FRP Seats & Steel Stock",tier:"west-africa-regional",lat:14.764,lon:-17.366,partsSupplied:["Molded FRP Seats & Roof Fairings (Thiès)","S355 Structural RHS Steel Profiles","Commercial Tires & Rims","Sea-Freight Gateway for LFP & Axles"],corridorToBamakoKm:1380,transitDays:5,tariffNote:"UEMOA member: 0% customs duty on Senegalese-origin FRP/steel under TEC; bonded transit for sea imports.",description:"Primary Atlantic entry port for Mali and home to Senbus Industrie bus-building ecosystem in Thiès (70 km east of Dakar)."},{id:"abidjan-vridi",name:"Abidjan Port, Yopougon & Vridi",city:"Abidjan",country:"Côte d'Ivoire",role:"Suspension Springs, Paints, Harnesses & Port Gateway",tier:"west-africa-regional",lat:5.316,lon:-4.016,partsSupplied:["Multi-Leaf Parabolic Springs & Bushings","Tropicalized Shock Absorbers","2K Automotive Polyurethane Paints","IP67 Wiring Harnesses"],corridorToBamakoKm:1150,transitDays:4,tariffNote:"UEMOA member: 0% CET customs duty on regional industrial goods; dual-corridor resilience with Dakar.",description:"West Africa's largest industrial consumables hub; supplies leaf springs, rubber bushings, coatings, and custom wiring looms."},{id:"kumasi-tema",name:"Kumasi Suame Magazine & Tema Port",city:"Kumasi / Tema",country:"Ghana",role:"Precision CNC Machining & Forged Steering Parts",tier:"west-africa-regional",lat:6.712,lon:-1.622,partsSupplied:["CNC Steering Knuckles & Bellcranks","Hardened Kingpin Sleeves","Custom Coupler & Axle Brackets"],corridorToBamakoKm:1340,transitDays:5,tariffNote:"ECOWAS ETLS: 0% duty with Certificate of Origin; transits via Ouagadougou/Bobo-Dioulasso.",description:"Renowned West African automotive engineering and machining cluster capable of rapid small-batch CNC knuckle production."},{id:"ouaga-bobo",name:"Bobo-Dioulasso & Ouagadougou",city:"Bobo-Dioulasso",country:"Burkina Faso",role:"Transit Logistics, Aux Looms & Cyclonic Filters",tier:"west-africa-regional",lat:11.177,lon:-4.297,partsSupplied:["Harmattan Air Pre-Cleaners","Auxiliary 24V Lighting Looms","Ghana-to-Mali Transit Consolidation"],corridorToBamakoKm:540,transitDays:2,tariffNote:"UEMOA & AES corridor; direct RN7/RN11 link into Sikasso and Bamako.",description:"Key intermediate overland hub linking Tema/Kumasi and Lomé corridors to southern Mali."},{id:"lome-port",name:"Port Autonome de Lomé",city:"Lomé",country:"Togo",role:"Backup Deep-Water Container Gateway",tier:"west-africa-regional",lat:6.137,lon:1.283,partsSupplied:["Backup Sea-Freight Entry for Solar PV","Container Consolidation for Landlocked Mali"],corridorToBamakoKm:1920,transitDays:6,tariffNote:"UEMOA member; deep-water port providing strategic redundancy if Dakar or Abidjan face congestion.",description:"Resilient third maritime corridor serving Mali via Burkina Faso paved highway."},{id:"global-ev-import",name:"Shenzhen / Ningbo / Konya / EU Suppliers",city:"Shenzhen & Konya",country:"China / Turkey / EU",role:"Specialized EV Drivetrain, LFP Cells & Steering Axles",tier:"global-import",lat:22.543,lon:114.058,partsSupplied:["144V 96 kWh IP65 LFP Battery Packs","50 kW PMSM Motor & Inverter","3.5t Steerable Axle Beams","Electric Trailer Brake Actuators & Solar PV"],corridorToBamakoKm:13800,transitDays:45,tariffNote:"UEMOA TEC Category 2 (10% DD + 2.5% community levies + 18% TVA; ~25% landed CIF-to-Bamako).",description:"High-tech EV and commercial axle components consolidated in 40ft containers to Dakar or Abidjan, then bonded truck to Bamako."}],N0=[{id:"technical-4ws",title:"4WS Kinematics & Urban Geometry",score:92,status:"Feasible — High Confidence",summary:"Crossed-pantograph 4-wheel synchronized steering keeps a 1+3 train (23.8 m total length) tracking within 0.28 m of the tractor path through 8.5 m S-curves and Bamako roundabouts.",keyRisks:["Standard 2WS trailers exhibit >1.3 m inward cut-in, striking curbs in ACI 2000 and Badalabougou.","Rod-end wear from fine Harmattan grit could introduce steering backlash over time."],mitigations:["Mechanical crossed tie-rod pantograph linkage requires zero electronics/hydraulics on coaches.","Use sealed PTFE-lined M20 rod ends with rubber gaiters inspected every 2,500 km."]},{id:"climate-road",title:"Sahel Climate, Dust & Road Clearance",score:86,status:"Feasible — Tropicalization Required",summary:"260 mm ground clearance, 19.2° ramp breakover angle, IP65 sealed LFP/PMSM enclosures, and shaded canopy roofs address 45°C heat, Harmattan dust, Bamako speed bumps (dos d'âne), and monsoon puddles.",keyRisks:["Ambient 42-45°C degrades NMC batteries rapidly and causes driver/passenger heat fatigue.","Steep non-standard dos d'âne (12-15 cm high) can scrape low-slung battery boxes."],mitigations:["Specify LFP chemistry (safe up to 55°C cell temp) with shaded underfloor airflow baffle.","Maintain 260 mm clearance across 3,200 mm wheelbase and add sacrificial 6 mm skid plate."]},{id:"energy-solar",title:"Electric LFP + Solar vs. EDM Grid",score:84,status:"Feasible — Hybrid Solar Mitigates Outages",summary:"The 3.2 kWp rooftop solar canopy yields ~14-16 kWh/day directly in Bamako sun, extending daily range by ~22-25 km and reducing reliance on EDM-SA grid availability.",keyRisks:["Frequent EDM-SA load-shedding (délestage) can interrupt overnight depot charging.","Higher initial CapEx (+$23.1k vs Diesel) for 96 kWh LFP pack and PMSM drivetrain."],mitigations:["Pair depot wallbox with a 15 kWp solar-hybrid inverter + backup buffer or LFP battery swap.","Lower OpEx ($0.14/km vs $0.38/km diesel at 940 XOF/L) repays CapEx premium in ~3.5 years."]},{id:"regulatory-anaser",title:"Mali DNT / ANASER Homologation & Safety",score:80,status:"Conditional — Prototype Inspection",summary:"Articulated slow-speed passenger shuttles require Direction Nationale des Transports (DNT) technical reception, ANASER safety audit, 25-30 km/h speed governor, and dual-circuit + breakaway trailer brakes.",keyRisks:["No dedicated Mali trackless-train standard exists; treated under special articulated passenger trailer rules.","Maximum train length (>18 m) needs route-specific municipal permit from District de Bamako."],mitigations:["Engage ENI-ABT Bamako for formal FEA/braking test dossier submitted to DNT & ANASER.","Limit train to 1+3 coaches (54 seats) with amber roof beacons, PA, and rear-coach camera."]},{id:"financial-roi",title:"Unit Economics & Regional Localization",score:88,status:"Strong ROI — 19-24 Month Payback",summary:"Landed cost of $106,974 (65.25M XOF) for Electric 1+3 achieves 27.8% pure Malian fabrication value and 55.6% combined UEMOA/ECOWAS content, generating strong commuter/park shuttle cash flow.",keyRisks:["Prototype tooling & one-off container shipping raise unit #1 cost by ~12-15%.","Seasonal occupancy dip during peak August rains or Ramadan afternoons."],mitigations:["Standardize 5-unit pilot batch (40ft container consolidation lowers freight by ~18%).","Combine commuter loops (ACI 2000 <-> Badalabougou) with weekend Parc National family charters."]}],F0=[{id:"ladder-frame",name:"S355 Welded Ladder Frame",category:"Chassis Structure",material:"S355J2H Structural RHS Steel (160x80x6 mm)",dimensions:"Tractor: 4,600 x 2,050 mm | Coach: 5,200 x 2,050 mm",massKg:640,originTier:"mali-local",fabLocation:"Bamako — Zone Industrielle de Sotuba",description:"Heavy-duty twin-rail ladder chassis with tubular cross-members and 8 mm gussets. Raw RHS profiles come via Dakar/Abidjan; cutting, jig welding, and zinc-epoxy priming are done in Sotuba."},{id:"steering-4ws",name:"4WS Crossed-Pantograph Linkage",category:"Steering Kinematics",material:"42CrMo4 Tie-Rods + Sealed M20 Rod Ends",dimensions:"3,200 mm wheelbase diagonal span, ±32° wheel lock",massKg:58,originTier:"mali-local",fabLocation:"Bamako — ZI Sotuba & ENI-ABT",description:"Mechanical crossed push-pull rods linking front and rear steering bellcranks. When the drawbar steers the front wheels +alpha, the rear wheels counter-steer -alpha so coaches follow the tractor arc with <0.30 m off-tracking."},{id:"front-axle",name:"3.5t Steerable Commercial Axles",category:"Running Gear",material:"Forged Alloy I-Beam + CNC 42CrMo4 Knuckles",dimensions:"Track width: 1,850 mm | 6-stud hub | 215/75R17.5 tires",massKg:215,originTier:"west-africa-regional",fabLocation:"Beams Imported (China/Turkey) + Knuckles CNC in Kumasi Suame",description:"Identical steerable axle assemblies used on both front and rear positions of each coach for spare-parts commonality and symmetric 4WS counter-steering."},{id:"leaf-suspension",name:"Parabolic Leaf Springs & Tropical Dampers",category:"Suspension",material:"55Si7 Spring Steel (5-leaf) + PU Bushings",dimensions:"1,100 mm eye-to-eye | 260 mm static ground clearance",massKg:120,originTier:"west-africa-regional",fabLocation:"Abidjan — Yopougon / Vridi (Côte d'Ivoire)",description:"High-clearance parabolic springs paired with tropicalized twin-tube dampers absorb Bamako dos d'âne (speed bumps) and laterite road shocks without bottoming out."},{id:"tow-coupler",name:"A-Frame Drawbar & Pintle Tow Coupler",category:"Articulation",material:"Forged S355 Steel + Spherical Articulation Eye",dimensions:"Drawbar: 1,200 mm | Hitch overhang: 1,100 mm | Height: 480 mm",massKg:74,originTier:"mali-local",fabLocation:"Bamako — ZI Sotuba / Dialakorobougou",description:"Articulates ±55° horizontally and ±15° vertically for steep bridge approaches and speed bumps. Connects directly to the coach front steering yoke to drive 4WS tracking automatically."},{id:"battery-bay",name:"IP65 Underfloor LFP Battery Bay",category:"Energy Storage",material:"LiFePO4 Prismatic Cells in 3 mm Folded Steel Cradle",dimensions:"1,650 x 1,100 x 320 mm | 144V 96 kWh",massKg:720,originTier:"global-import",fabLocation:"Cells Imported (China via Dakar) + IP65 Cradle in Bamako Sotuba",description:"Dust-tight IP65 battery enclosure mounted between the tractor frame rails with 260 mm ground clearance, sacrificial skid shield, and filtered Harmattan cooling ducts."},{id:"traction-motor",name:"50 kW PMSM Traction Motor & Reducer",category:"Propulsion",material:"IP65 Aluminum Finned Housing + Helical Gearbox",dimensions:"50 kW continuous / 380 Nm peak | 5.4:1 final drive",massKg:145,originTier:"global-import",fabLocation:"Imported (China / EU via Dakar Port)",description:"High-torque permanent-magnet synchronous motor driving the tractor rear axle, delivering strong hill-start pull on 6% grades plus regenerative braking."},{id:"brake-system",name:"Dual-Circuit & Proportional Coach Brakes",category:"Safety & Braking",material:"Hydraulic Disc/Drum (Tractor) + Electric Actuators (Coaches)",dimensions:"4-wheel braking on all coaches + breakaway battery pack",massKg:95,originTier:"global-import",fabLocation:"Turkey / EU Imports + Integration in Bamako Dialakorobougou",description:"Complies with Mali DNT/ANASER safety requirements: dual-circuit tractor hydraulics synchronized with proportional electric trailer brakes and automatic breakaway lock."},{id:"solar-canopy",name:"3.2 kWp Rooftop Solar PV Canopy",category:"Solar & Bodywork",material:"Monocrystalline PV Panels on Ségou/Sotuba Steel Canopy",dimensions:"2,650 mm overall vehicle height | 800 Wp per unit",massKg:110,originTier:"global-import",fabLocation:"PV Panels Imported + Canopy Frame in Ségou / Sotuba",description:"Shades passengers from intense Bamako sun while feeding 14-16 kWh/day via step-up MPPT chargers directly into the 144V LFP pack, mitigating EDM grid outages."}],Ln={ticketPriceXof:400,avgOccupancyPct:65,tripsPerDay:12,operatingDaysPerYear:300,driverStaffMonthlyXof:38e4,maintenanceAnnualPct:5,shippingCustomsPctImport:25,shippingRegionalPct:10,localAssemblyOverheadPct:8},ba={tractor:{curbMassLb:365},coach:{curbMassLb:255,seatsPerCoach:4,kidSeatsPerCoach:6},powertrainOptions:{electric:{label:"48V 5 kW BLDC Transaxle + 48V 100Ah LiFePO4 + 200W Solar",motorKw:5,peakTorqueNm:52,batteryKwh:5.12,chemistry:"48V 100Ah LiFePO4 (Vatrer Golf Cart Pack)",rangeKm:38,rangeMi:24,chargeHours:6.5,solarAssistKw:.2,opexPerKmUsd:.03},gas:{label:"Predator 420cc (13 HP) + 40-Series CVT + F-N-R Gearbox",engineKw:9.7,engineHp:13,peakTorqueNm:26,tankLiters:6.5,tankGal:1.72,rangeKm:95,rangeMi:59,fuelLPer100Km:6.8,opexPerKmUsd:.11}}},O0=[{member:"Tractor Main Frame Rails",profile:'2"x2"x11ga (0.120") A36 Sq Tube',lengthIn:70,lengthMm:1778,qtyTractor:2,qtyPerCoach:0,weightLbEach:17.8,notes:'Mitered ends with 3/16" end-caps; total tractor length 72.8" with bumper plates.'},{member:"Coach Main Frame Rails",profile:'2"x2"x11ga (0.120") A36 Sq Tube',lengthIn:78,lengthMm:1981,qtyTractor:0,qtyPerCoach:2,weightLbEach:19.8,notes:'Drilled for leaf-spring hanger tabs; total coach length 80.7" with rear hitch plate.'},{member:"Frame Cross-Members",profile:'1.5"x1.5"x11ga (0.120") A36 Sq Tube',lengthIn:22,lengthMm:559,qtyTractor:5,qtyPerCoach:6,weightLbEach:4,notes:'Welded flush between 2"x2" rails for 26.0" frame width; supports floor deck & seat rails.'},{member:"Steerable Axle Beam Tubes",profile:'2"x2"x3/16" (0.188") A36 Sq Tube',lengthIn:28,lengthMm:711,qtyTractor:2,qtyPerCoach:2,weightLbEach:10.1,notes:'Heavier 3/16" wall resists kingpin bending loads; yields 33.9" (860 mm) wheel track.'},{member:"A-Frame Drawbar Legs",profile:'2"x2"x11ga (0.120") A36 Sq Tube',lengthIn:21,lengthMm:533,qtyTractor:0,qtyPerCoach:2,weightLbEach:5.3,notes:'Angled 26 deg to meet 1-7/8" ball coupler (19.0" effective drawbar reach at 11" height).'},{member:"4WS Crossed Diagonal Tie-Rods",profile:'5/8" OD x 0.120" Wall DOM Tubing',lengthIn:52,lengthMm:1321,qtyTractor:2,qtyPerCoach:2,weightLbEach:2.8,notes:'Threaded with 1/2"-20 LH/RH weld bungs for crossed +alpha front -> -alpha rear counter-steer.'},{member:"Axle Steering Cross-Links",profile:'5/8" OD x 0.120" Wall DOM Tubing',lengthIn:22,lengthMm:559,qtyTractor:2,qtyPerCoach:2,weightLbEach:1.2,notes:"Connects left and right spindle Ackermann arms on each steerable axle."},{member:"Canopy & Roll-Frame Uprights",profile:'1"x1"x14ga (0.083") A36 Sq Tube',lengthIn:50,lengthMm:1270,qtyTractor:4,qtyPerCoach:6,weightLbEach:4.3,notes:'Removable socketed canopy posts give 65.0" overall height; unbolts to fit inside pickup bed.'},{member:"Canopy Roof Side Rails",profile:'1"x1"x14ga (0.083") A36 Sq Tube',lengthIn:74,lengthMm:1880,qtyTractor:1,qtyPerCoach:2,weightLbEach:6.4,notes:'Tractor uses 52" cab roof; coaches use 74" full-length shade frame.'},{member:"Canopy Cross Bows",profile:'1"x1"x14ga (0.083") A36 Sq Tube',lengthIn:36,lengthMm:914,qtyTractor:3,qtyPerCoach:4,weightLbEach:3.1,notes:"Supports Renogy 200W solar panel on tractor or Sunbrella canopy on coaches."},{member:"Battery / Engine Cradle Subframe",profile:'1.5"x1.5"x11ga (0.120") A36 Sq Tube',lengthIn:22,lengthMm:559,qtyTractor:4,qtyPerCoach:0,weightLbEach:4,notes:"Bolted drop-cradle inside tractor bay for 48V 100Ah LFP pack or Predator 420cc isolation plate."},{member:"Gussets, Bellcranks & Spring Hangers",profile:'1/4" (0.250") A36 Hot-Rolled Plate',lengthIn:6,lengthMm:152,qtyTractor:12,qtyPerCoach:12,weightLbEach:1.7,notes:'4"x6" blanks plasma/bandsaw cut into corner gussets, hitch tabs, and 4WS pivot bellcranks.'}],Rr=[{id:"us-steel-rails",subsystem:"Chassis & Frame",partName:'A36 Structural Steel Tube Kit (2"x2" 11ga, 1.5"x1.5" 11ga, 3/16" Axle Tube)',spec:'20 ft 2x2"x11ga + 12 ft 1.5x1.5"x11ga + 5 ft 2x2"x3/16" per vehicle',qtyTractor:1,qtyPerCoach:1,unitCostUsd:195,vendorCategory:"online-metal",vendor:"Metals Depot",skuOrSearchTerm:"TSQ2211 / TSQ151511 / TSQ22188",leadTimeDays:5,notes:"Pre-cut to 8 ft UPS/LTL lengths or order full 20 ft sticks from local steel supply to cut shipping.",powertrainFilter:"all"},{id:"us-steel-canopy",subsystem:"Chassis & Frame",partName:'Canopy Frame Tubing (1"x1" 14ga) & 1/4" A36 Gusset Plate',spec:'40 ft 1"x1"x14ga sq tube + 4"x48" 1/4" A36 flat bar per vehicle',qtyTractor:1,qtyPerCoach:1,unitCostUsd:95,vendorCategory:"online-metal",vendor:"Metals Depot",skuOrSearchTerm:"TSQ1114 / HRS144",leadTimeDays:5,notes:"Forms removable passenger shade roof posts, handrails, and 4WS steering bellcrank brackets.",powertrainFilter:"all"},{id:"us-coupler-hitch",subsystem:"Chassis & Frame",partName:'1-7/8" Forged A-Frame Trailer Ball Coupler & Safety Chains',spec:'2,000 lb Class I/II A-frame coupler + dual 36" S-hook safety chains',qtyTractor:0,qtyPerCoach:1,unitCostUsd:48,vendorCategory:"hardware-local",vendor:"Harbor Freight",skuOrSearchTerm:"Haul-Master 1-7/8 in. A-Frame Coupler",leadTimeDays:1,notes:'Mounts at 11.0" (280 mm) height; zero-lash adjustment nut keeps drawbar tracking crisp.',powertrainFilter:"all"},{id:"us-tractor-ball",subsystem:"Chassis & Frame",partName:'Rear Hitch Receiver Tongue & 1-7/8" Chrome Ball',spec:'Bolt-on hitch plate + 1-7/8" ball (3/4" shank) + coach rear tail ball',qtyTractor:1,qtyPerCoach:0,unitCostUsd:32,vendorCategory:"hardware-local",vendor:"Tractor Supply",skuOrSearchTerm:"Carry-On 1-7/8 in. Hitch Ball 3/4 in. Shank",leadTimeDays:1,notes:"Add an identical rear ball bracket to each coach tail to chain 1, 2, or 3 coaches.",powertrainFilter:"all"},{id:"us-4ws-dom-heim",subsystem:"Steering & Axles",partName:'4WS Crossed Linkage Kit (5/8" DOM Tube + 1/2"-20 Chromoly Heims)',spec:'14 ft 5/8"x0.120" DOM + 4x LH/RH 1/2"-20 Heim joints & weld bungs',qtyTractor:1,qtyPerCoach:1,unitCostUsd:135,vendorCategory:"kart-trailer",vendor:"Speedway Motors",skuOrSearchTerm:"91034525 DOM Tube / 1756050 Heim Joint",leadTimeDays:4,notes:"Right/left-hand threaded bungs allow on-driveway toe and center-tracking fine adjustment.",powertrainFilter:"all"},{id:"us-spindles-hubs",subsystem:"Steering & Axles",partName:'Weld-On 3/4" Spindle Brackets & 4-Bolt 4x4" Hubs (Axle Pair)',spec:'Heavy-duty kart/utility 3/4"x4.5" spindles, tapered bearings, 4x4" lug hubs',qtyTractor:2,qtyPerCoach:2,unitCostUsd:85,vendorCategory:"kart-trailer",vendor:"BMI Karts",skuOrSearchTerm:"400055 Spindle Set / 4x4 Hub 3/4 Bearing",leadTimeDays:4,notes:"Two steerable pairs per unit enable true 4WS counter-steering on every coach.",powertrainFilter:"all"},{id:"us-steer-column",subsystem:"Steering & Axles",partName:'Steering Rack/Gearbox, Column Shaft, U-Joint & 13" Wheel',spec:'17" alloy rack-and-pinion or 16:1 steering box, 5/8" shaft, 320 mm wheel',qtyTractor:1,qtyPerCoach:0,unitCostUsd:145,vendorCategory:"kart-trailer",vendor:"GoPowerSports",skuOrSearchTerm:"Go-Kart Steering Rack & Column Assembly",leadTimeDays:4,notes:"Gives tractor crisp automotive steering feel with +/-38 deg lock for 7.9 ft turning radius.",powertrainFilter:"all"},{id:"us-tires-wheels",subsystem:"Suspension & Brakes",partName:'16x6.50-8 Turf Tires on 4-Bolt 4x4" Steel Wheels (Set of 4)',spec:'4-ply wide turf tread, 620 lb load rating each, 4x4" bolt circle',qtyTractor:1,qtyPerCoach:1,unitCostUsd:180,vendorCategory:"kart-trailer",vendor:"Northern Tool",skuOrSearchTerm:"Ironton 16x6.50-8 4-Bolt Turf Tire & Wheel",leadTimeDays:3,notes:'Gentle on grass, pavers, and asphalt driveways; 16.0" OD gives 5.7" underframe clearance.',powertrainFilter:"all"},{id:"us-leaf-springs",subsystem:"Suspension & Brakes",partName:"1,000 lb Slipper Leaf Springs, Hangers & U-Bolt Kit (4-Corner Set)",spec:'20.5" eye-to-slipper trailer springs (4x) + weld-on hangers & shackles',qtyTractor:1,qtyPerCoach:1,unitCostUsd:115,vendorCategory:"kart-trailer",vendor:"Tractor Supply",skuOrSearchTerm:"Carry-On 20.5 in. 3-Leaf Slipper Spring",leadTimeDays:2,notes:"Provides smooth ride over driveway expansion joints and yard bumps without bottoming out.",powertrainFilter:"all"},{id:"us-tractor-brakes",subsystem:"Suspension & Brakes",partName:"Tractor Dual Hydraulic Disc Brake Kit (Master + Calipers + Rotors)",spec:'Split hydraulic pedal master cylinder, dual calipers, 8" drilled rotors',qtyTractor:1,qtyPerCoach:0,unitCostUsd:185,vendorCategory:"kart-trailer",vendor:"BMI Karts",skuOrSearchTerm:"Dual Caliper Hydraulic Disc Brake Kit",leadTimeDays:4,notes:"Stops full 1+3 train on 6% driveway grades; pairs with 12V coach electric brake controller.",powertrainFilter:"all"},{id:"us-coach-brakes",subsystem:"Suspension & Brakes",partName:'7"x1-1/4" Electric Trailer Brake Pair + Breakaway Switch Kit',spec:"12V proportional electric drum brakes wired to tractor brake-light trigger",qtyTractor:0,qtyPerCoach:1,unitCostUsd:145,vendorCategory:"kart-trailer",vendor:"Speedway Motors",skuOrSearchTerm:"7 in. Electric Trailer Brake Assembly + Breakaway",leadTimeDays:4,notes:"Prevents coach push/jackknife when braking downhill; scales down the Mali ANASER safety architecture.",powertrainFilter:"all"},{id:"us-ev-transaxle",subsystem:"Powertrain & Energy",partName:"48V 5 kW BLDC Differential Transaxle + 350A Controller & Pedal",spec:"10:1 internal gear differential, 48V 350A sine controller, Hall pedal, F-N-R switch",qtyTractor:1,qtyPerCoach:0,unitCostUsd:1120,vendorCategory:"ev-power",vendor:"BatteryHookup / GoPowerSports",skuOrSearchTerm:"48V 5kW Golf Cart BLDC Transaxle Kit",leadTimeDays:7,notes:"Direct bolt-in rear drive axle; quiet operation ideal for indoor/neighborhood events & regen braking.",powertrainFilter:"electric"},{id:"us-ev-battery",subsystem:"Powertrain & Energy",partName:"Vatrer 48V 100Ah (5.12 kWh) LiFePO4 Golf Cart Battery + 200A BMS",spec:"51.2V 100Ah IP65 steel-case LFP pack, LCD SoC gauge, 4,000+ cycles",qtyTractor:1,qtyPerCoach:0,unitCostUsd:1350,vendorCategory:"ev-power",vendor:"Vatrer / BatteryHookup",skuOrSearchTerm:"Vatrer 48V 100Ah LiFePO4 Golf Cart Battery",leadTimeDays:5,notes:"Delivers ~24 mi (38 km) continuous ride-on operation at 1+2 load; drops straight into under-seat cradle.",powertrainFilter:"electric"},{id:"us-ev-charger",subsystem:"Powertrain & Energy",partName:"48V 18A Smart LiFePO4 Garage Charger (110V) + 48V-to-12V Converter",spec:"NEMA 5-15 110V garage plug charger + 30A 48V->12V buck converter for lights/brakes",qtyTractor:1,qtyPerCoach:0,unitCostUsd:215,vendorCategory:"ev-power",vendor:"Vatrer",skuOrSearchTerm:"58.4V 18A LiFePO4 Charger + 48V 12V 30A Converter",leadTimeDays:5,notes:"Full overnight recharge from any standard 110V US garage outlet in ~6.5 hours.",powertrainFilter:"electric"},{id:"us-ev-solar",subsystem:"Powertrain & Energy",partName:"Renogy 200W Monocrystalline Solar Canopy Panel + MPPT Boost Charger",spec:"200W 12V/24V rigid PV panel + step-up MPPT charge controller (48V output)",qtyTractor:1,qtyPerCoach:0,unitCostUsd:295,vendorCategory:"ev-power",vendor:"Renogy",skuOrSearchTerm:"Renogy 200W Mono Solar Panel + Boost MPPT",leadTimeDays:4,notes:"Mounts onto tractor roof canopy; adds ~1 kWh/day trickle charge during outdoor park events.",powertrainFilter:"electric"},{id:"us-gas-engine",subsystem:"Powertrain & Energy",partName:"Predator 420cc (13 HP) Horizontal OHV Gas Engine (Electric Start)",spec:'420cc 4-stroke, 1" keyed shaft, 12V electric key start + 1.7 gal tank',qtyTractor:1,qtyPerCoach:0,unitCostUsd:420,vendorCategory:"hardware-local",vendor:"Harbor Freight",skuOrSearchTerm:"Predator 420cc Electric Start Engine SKU 60340",leadTimeDays:1,notes:"In-stock locally across US Harbor Freight stores; high low-end torque for towing 3 loaded coaches.",powertrainFilter:"gas"},{id:"us-gas-cvt-fnr",subsystem:"Powertrain & Energy",partName:"40-Series Torque Converter CVT + F-N-R Gearbox & #420 Chain",spec:'1" bore 40-Series driver/driven CVT + heavy-duty Forward/Neutral/Reverse box',qtyTractor:1,qtyPerCoach:0,unitCostUsd:485,vendorCategory:"kart-trailer",vendor:"BMI Karts",skuOrSearchTerm:"40 Series Torque Converter + FNR Reverse Gearbox",leadTimeDays:4,notes:"Essential F-N-R gearbox allows effortless driveway reversing without pushing the train.",powertrainFilter:"gas"},{id:"us-gas-live-axle",subsystem:"Powertrain & Energy",partName:'1" Live Rear Axle Kit, Differential Hub, Pillow Blocks & 12V Battery',spec:'36" keyed 1" chromoly axle, #420 60T sprocket, 2x pillow block bearings, U1 battery',qtyTractor:1,qtyPerCoach:0,unitCostUsd:385,vendorCategory:"kart-trailer",vendor:"GoPowerSports",skuOrSearchTerm:"1 in. Live Axle Kit 36 in. + 60T Sprocket",leadTimeDays:4,notes:"Provides durable mechanical reduction (~9:1 overall) capping top speed cleanly at ~10 mph.",powertrainFilter:"gas"},{id:"us-fasteners-misc",subsystem:"Hardware & Safety",partName:"Grade 8 Hardware, Bronze Kingpin Bushings & Grease Zerks",spec:'1/2" & 3/8" Grade 8 flange bolts, Nyloc nuts, SAE 841 bronze bushings, zerks',qtyTractor:1,qtyPerCoach:1,unitCostUsd:75,vendorCategory:"online-metal",vendor:"McMaster-Carr",skuOrSearchTerm:"Grade 8 Flange Bolts / SAE 841 Sleeve Bearings",leadTimeDays:2,notes:"Next-day shipping from Elmhurst, IL warehouse; includes spare locknuts for 4WS joints.",powertrainFilter:"all"},{id:"us-body-decking",subsystem:"Bodywork & Seating",partName:'3/4" Marine Plywood Deck, Bench Slats & Rust-Oleum Enamel',spec:'3/4" exterior plywood floor, 2x4" cedar/composite bench slats, primer & 2-coat paint',qtyTractor:1,qtyPerCoach:1,unitCostUsd:150,vendorCategory:"hardware-local",vendor:"Home Depot / Lowe's",skuOrSearchTerm:"3/4 in. Exterior Plywood + Rust-Oleum Stops Rust",leadTimeDays:1,notes:"Locomotive nose cowl shaped from 16ga sheet + cedar trim; coaches feature slatted benches.",powertrainFilter:"all"},{id:"us-canopy-fabric",subsystem:"Bodywork & Seating",partName:"UV Canopy Top, Side Safety Chains & Pipe Grab Rails",spec:'Waterproof UV canopy tarp/canvas, 3/16" coated safety chains, vinyl-dipped latches',qtyTractor:1,qtyPerCoach:1,unitCostUsd:85,vendorCategory:"hardware-local",vendor:"Harbor Freight",skuOrSearchTerm:"Canvas Canopy + Safety Chain & Snap Hooks",leadTimeDays:1,notes:"Matches open-air tropical canopy silhouette of the full-size Kala-Train M1.",powertrainFilter:"all"},{id:"us-lighting-harness",subsystem:"Electrical & Safety",partName:"12V LED Headlights, Amber Beacon, Trailer Lights & Wiring Loom",spec:"DOT LED tail/brake lights, 4-flat trailer plugs, amber strobe, train bell/horn",qtyTractor:1,qtyPerCoach:1,unitCostUsd:75,vendorCategory:"hardware-local",vendor:"Tractor Supply",skuOrSearchTerm:"LED Trailer Light Kit + 4-Way Harness + Amber Strobe",leadTimeDays:1,notes:"Provides brake-light sync and high visibility for dusk HOA / festival events.",powertrainFilter:"all"}],B0=[{week:"Week 1",title:"Design Lock, Steel Ordering & Garage Jig Setup",hours:14,toolsNeeded:['4.5" Angle Grinder w/ Cutoff Wheel',"180A+ MIG Welder (110V/240V)","Tape Measure & Framing Square","4x Jack Stands / Sawhorses"],tasks:["Order A36 steel tube kit (Metals Depot) and steering/hub hardware (BMI Karts, Speedway Motors).","Clear 1-bay garage floor, level two 8 ft sawhorses as a flat welding jig table.",'Cut all 2"x2" rails and 1.5"x1.5" cross-members per the US Steel Cut List; deburr and bevel weld joints.'],verificationGate:'All rails cut within +/-1/16"; diagonal corner-to-corner measurements match within 1/8".'},{week:"Week 2",title:"Weld Ladder Frames, Axle Beams & Leaf Spring Hangers",hours:20,toolsNeeded:['MIG Welder (0.030" ER70S-6 wire)',"Magnetic Welding Squares","Drill Press or Step Bit","C-Clamps"],tasks:['Tack and fully weld tractor frame (72.8"x26") and coach frames (80.7"x26") plus 1/4" corner gussets.','Weld 3/4" spindle brackets onto 2"x2"x3/16" axle beams ensuring 0 deg camber and 4 deg caster.','Weld slipper leaf-spring hangers and mount axles at 49.2" wheelbase and 5.7" static clearance.'],verificationGate:'Roll bare frames on 16" turf tires across garage floor; confirm zero axle bind and level 11.0" hitch height.'},{week:"Week 3",title:"4WS Crossed-Pantograph Linkage & Ball Couplers",hours:18,toolsNeeded:["MIG Welder",'1/2"-20 Tap & Wrench',"Laser Pointer / String Line",'9/16" & 3/4" Wrenches'],tasks:['Fabricate 1-7/8" A-frame drawbars (19.0" reach) and rear receiver hitch plates.','Build front steering bellcranks and cut 5/8" DOM crossed tie-rods with LH/RH 1/2"-20 weld bungs.',"Connect front drawbar steering arm to coach front spindles and cross-link to rear spindles (-alpha counter-steer)."],verificationGate:"Turn drawbar +30 deg left; verify front wheels steer +30 deg and rear wheels counter-steer -30 deg (+/-1 deg) via crossed rods."},{week:"Week 4",title:"Powertrain (48V BLDC / Predator 420cc) & Braking",hours:22,toolsNeeded:["Torque Wrench","Hydraulic Brake Bleeder","Wire Crimpers & Multimeter","Socket Set"],tasks:["Install 48V 5 kW BLDC transaxle + 100Ah LFP pack (or Predator 420cc + 40-Series CVT + F-N-R box) on tractor cradle.",'Plumb tractor dual hydraulic disc brakes and mount 12V 7" electric drum brakes + breakaway switch on coaches.',"Wire 48V->12V converter, throttle pedal, key switch, and 4-flat inter-coach brake/light umbilical."],verificationGate:"Jack-stand drive test: smooth forward/reverse creep, emergency breakaway cable locks coach brakes cleanly."},{week:"Week 5",title:"Decking, Locomotive Cowling, Benches & Solar Canopy",hours:20,toolsNeeded:["Circular Saw / Jigsaw","Orbital Sander","Cordless Drill","Paint Roller / Spray Gun"],tasks:["Prime and paint all steel frames (Rust-Oleum industrial enamel in Mali green/gold or heritage red/black).",'Bolt down 3/4" exterior plywood floors, slatted passenger benches, side safety chains, and tractor nose cowl.','Mount 1"x1" socketed canopy frames, Sunbrella tops, and Renogy 200W solar panel + MPPT on tractor roof.'],verificationGate:'Static load test with 4 adults (~700 lb) per coach; check spring deflection maintains >=4.5" clearance.'},{week:"Week 6",title:"Driveway S-Curve Calibration & Scale-Up Validation",hours:16,toolsNeeded:["Chalk / Traffic Cones","Tape Measure","Clamp Ammeter / IR Thermometer","GPS Speed App"],tasks:["Lay out a 7.5 ft (2.3 m) wide cone S-curve in driveway/cul-de-sac and fine-tune 4WS Heim rod lengths.",'Compare 4WS active vs rear-pinned 2WS off-tracking with chalk wheel marks (target <6" off-track).',"Verify 10 mph speed cap, 20-minute hill climb motor temp, and full emergency stop distance from 10 mph."],verificationGate:"Zero cone strikes on 7.5 ft S-curve with 1+2 and 1+3 train; log kinematic ratio for Mali 1:1 CAD lock."}],z0=[{id:"metals-depot",name:"Metals Depot",city:"Winchester",state:"KY",role:"Structural A36 Square Tube & Plate Steel",category:"online-metal",lat:37.99,lon:-84.18,partsSupplied:['2"x2"x11ga A36 Main Frame Rails','1.5"x1.5"x11ga Cross-Members','2"x2"x3/16" Axle Tubes & 1" Canopy Tube','1/4" A36 Gusset Plate'],shippingDays:5,shippingNote:'Ships cut-to-length UPS Ground (under 96") or LTL freight for 20 ft sticks nationwide.',description:"Direct online metal distributor with no minimum order; supplies exact cut-to-length structural steel for garage frame fabrication."},{id:"mcmaster-carr",name:"McMaster-Carr",city:"Elmhurst",state:"IL",role:"Precision Grade 8 Fasteners, Bushings & Pins",category:"online-metal",lat:41.9,lon:-87.94,partsSupplied:["Grade 8 Structural Flange Bolts & Locknuts","SAE 841 Bronze Kingpin Sleeve Bearings","Grease Zerks & Hitch Detent Pins"],shippingDays:2,shippingNote:"1-2 day UPS delivery across most of the continental US with full CAD models for every fastener.",description:"Gold-standard industrial hardware catalog providing exact-spec bolts, bronze bushings, and downloadable STEP files."},{id:"bmi-karts",name:"BMI Karts & Parts",city:"Versailles",state:"OH",role:"Spindles, Hubs, Hydraulic Brakes & F-N-R Gearboxes",category:"kart-trailer",lat:40.223,lon:-84.484,partsSupplied:['3/4" Weld-On Steering Spindles & 4x4" Hubs',"Dual Hydraulic Disc Brake Kit","40-Series Torque Converter + F-N-R Box"],shippingDays:4,shippingNote:"Fast Midwest parcel shipping; carries deep inventory of utility kart and mini-shuttle driveline parts.",description:"Primary specialty supplier for heavy-duty kart axles, steering knuckles, hydraulic brakes, and reverse gearboxes."},{id:"tractor-supply",name:"Tractor Supply Co.",city:"Brentwood",state:"TN",role:"Trailer Leaf Springs, Hitch Balls & 12V Lighting",category:"hardware-local",lat:36.033,lon:-86.783,partsSupplied:['20.5" 1,000 lb Slipper Leaf Springs & Hangers','1-7/8" Chrome Hitch Balls & Receiver Tongues',"12V LED Trailer Lights & Safety Strobes"],shippingDays:1,shippingNote:"2,200+ local US retail stores for same-day pickup of trailer suspension and hitch hardware.",description:"Nationwide rural/utility retail chain providing DOT trailer springs, hitch hardware, and 12V safety lighting off the shelf."},{id:"gopowersports",name:"GoPowerSports",city:"Keller",state:"TX",role:"Steering Rack, Live Axles & Small-Vehicle Drivelines",category:"kart-trailer",lat:32.934,lon:-97.252,partsSupplied:["Rack-and-Pinion Steering Column & Wheel",'1" Live Rear Axle Kit & 60T Sprocket',"Speedway/Kart Linkage Components"],shippingDays:4,shippingNote:"Ships from Dallas-Fort Worth hub via UPS Ground in 3-5 business days.",description:"Leading US recreational & utility kart supplier for steering columns, live axles, and chain-drive hardware."},{id:"harbor-freight",name:"Harbor Freight Tools",city:"Calabasas",state:"CA",role:"Predator 420cc Engine, Ball Couplers & Garage Welding Tools",category:"hardware-local",lat:34.158,lon:-118.638,partsSupplied:["Predator 420cc (13 HP) Gas Engine",'1-7/8" Forged A-Frame Ball Couplers',"Titanium MIG Welder, Grinder & Canopy Tops"],shippingDays:1,shippingNote:"1,500+ US stores for same-day engine, coupler, and garage tool pickup.",description:"Accessible local retail source for the 420cc gas powertrain alternative, trailer couplers, and DIY fabrication tools."},{id:"renogy-ev",name:"Renogy & Vatrer EV Hub",city:"Ontario",state:"CA",role:"48V 100Ah LiFePO4 Pack, 5 kW Transaxle & 200W Solar Canopy",category:"ev-power",lat:34.063,lon:-117.651,partsSupplied:["Vatrer 48V 100Ah (5.12 kWh) LiFePO4 Pack","48V 5 kW BLDC Differential Transaxle","Renogy 200W Solar Panel + Boost MPPT"],shippingDays:5,shippingNote:"Free ground/hazmat-compliant ground delivery from California distribution warehouses.",description:"West Coast clean-energy and golf-cart EV distribution hub powering the zero-emission 48V garage prototype."},{id:"us-home-garage",name:"Your Home Garage / Local Fab Shop",city:"Kansas City (Central Hub)",state:"MO",role:"Final Frame Welding, 4WS Alignment & Driveway S-Curve Testing",category:"hardware-local",lat:39.099,lon:-94.578,partsSupplied:["Master Jig Frame Welding & Painting","4WS Crossed Tie-Rod Calibration","Decking, Benches & S-Curve Validation"],shippingDays:0,shippingNote:"Fits comfortably inside a standard 20x20 ft US 2-car garage (built in modular 6.5 ft units).",description:"Assembly anchor where all steel, kart, and EV shipments converge for a 6-week (~110 hr) weekend build."}],H0=[{id:"garage-weldability",title:"Garage Tooling & Weldability",score:94,status:"Highly Feasible — Standard 2-Car Garage",summary:'All frame rails use mild A36 11ga (0.120") steel easily cut with a 4.5" grinder or chop saw and welded with a standard 140A–180A MIG welder. Each unit is under 7 ft long and 365 lb, movable by two people.',keyRisks:["Frame twist during welding could bind 4WS steering geometry or misalign hitch heights.",'Welding 1/4" brackets to 11ga tubing risks burn-through for novice welders.'],mitigations:["Build on two leveled sawhorses/steel angle rails; tack-weld all corners and verify diagonals before full passes.",'Pre-heat 1/4" plates slightly and aim arc bias 70% onto the thicker plate.']},{id:"us-off-the-shelf",title:"Off-the-Shelf US Parts Sourcing",score:95,status:"Highly Feasible — 2–5 Day Delivery",summary:"100% of mechanical, electrical, and trailer components ship via standard UPS/retail pickup from established US vendors (Metals Depot, BMI Karts, Tractor Supply, Vatrer, Renogy) with zero customs clearance.",keyRisks:["Shipping 20 ft steel lengths incurs expensive LTL liftgate surcharges.","48V 5 kW BLDC transaxles occasionally face 2-week backorders during spring golf-cart season."],mitigations:['Order 70–78" pre-cut lengths via UPS Ground or pick up 20 ft sticks locally at a steel service center.',"Order transaxle and LFP battery in Week 1 while welding steel frames in Weeks 1–3."]},{id:"scale-validation",title:"4WS S-Curve Validation & Mali 1:1 Bridge",score:92,status:"High Engineering Value — Direct Scaling",summary:"At 1:2.5 scale (1.25 m wheelbase vs 3.20 m Mali wheelbase), the crossed-pantograph 4WS geometry preserves identical dimensionless steering ratios, letting you physically measure off-tracking in a US driveway before cutting Mali steel.",keyRisks:["Slop in cheap tie-rod ends can mask true Ackermann tracking behavior.","Dry US driveway pavement has higher friction than Bamako laterite shoulders."],mitigations:['Use precision 1/2"-20 chromoly Heim joints (zero backlash) rather than loose clevis pins.',"Test both tight S-curves and wet grass/gravel turns to validate drawbar forces before 1:1 fabrication."]},{id:"safety-compliance",title:"Safety & Private-Property Compliance",score:88,status:"Feasible — Off-Road / Private Event Use",summary:"Capped at 10 mph (16 km/h) with tractor hydraulic disc brakes, 12V proportional electric coach brakes, safety chains, and breakaway switch, the train operates safely at festivals, pumpkin patches, zoos, and private estates.",keyRisks:["Not FMVSS/DOT highway legal for public streets without municipal parade permits.","Passenger pinch/fall hazards during slow turns with children aboard."],mitigations:["Restrict operation to private property, closed parks, and permitted community parades.","Install side entry safety chains, non-slip decking, and an audible backup/departure bell."]},{id:"budget-rental-roi",title:"DIY Budget & Event Rental Economics",score:91,status:"Strong ROI — <1 Season Payback",summary:"A 1+2 Electric build lands at ~$8,233 (~$6,391 Gas) in DIY parts. Renting for weekend festivals, church carnivals, or pumpkin patches at $175/hr easily recoups full parts cost within a single 9-month event season.",keyRisks:["Adding a local welding shop for frame fabrication increases build cost by ~$2,400.","Commercial event liability insurance ($100–$150/mo) is required for public ticketed rides."],mitigations:["Subcontract only the 4WS axle/knuckle welds (~$450) if novice at welding, keeping frame assembly DIY.","Bundle trackless train rides into flat-rate $600–$800 half-day private event charters."]}],G0=[{id:"ladder-frame",name:'2"x2" 11ga A36 Garage Ladder Frame',category:"Chassis Structure",material:'A36 Mild Steel (2"x2"x0.120" rails, 1.5"x1.5" cross-members)',dimensions:'Tractor: 72.8" x 38.6" (1850 x 980 mm) | Coach: 80.7" x 38.6" (2050 x 980 mm)',massKg:48,vendor:"Metals Depot (Winchester, KY)",fabLocation:"Home 2-Car Garage (180A MIG Welder on Sawhorse Jig)",description:"Scaled 1:2.5 version of the Mali S355 ladder chassis. Sized to fit through standard residential gates and haul inside an 8 ft utility trailer or pickup bed."},{id:"steering-4ws",name:"4WS Crossed DOM & Heim Linkage",category:"Steering Kinematics",material:'5/8" OD x 0.120" DOM Tube + 1/2"-20 LH/RH Chromoly Heims',dimensions:'49.2" (1250 mm) wheelbase diagonal span, +/-38 deg lock',massKg:6.5,vendor:"Speedway Motors (Lincoln, NE) / BMI Karts",fabLocation:"Home Garage (Threaded LH/RH Weld Bungs)",description:'Exact mechanical scale twin of the Mali 4WS pantograph: +alpha front drawbar steer drives -alpha rear wheel counter-steer so coaches clear a 7.5 ft (2.3 m) driveway S-curve with <6" off-tracking.'},{id:"front-axle",name:'Steerable 3/4" Spindle Axles & 16" Turf Wheels',category:"Running Gear",material:'2"x2"x3/16" A36 Axle Beam + 3/4" Spindles + 4x4" Hubs',dimensions:'33.9" (860 mm) track | 16x6.50-8 4-ply turf tires',massKg:26,vendor:"BMI Karts (OH) & Northern Tool",fabLocation:"Weld-on Spindle Brackets in Garage",description:"Identical steerable axle assemblies on front and rear of every coach; wide 16x6.50-8 turf tires protect lawns and smooth over driveway cracks."},{id:"leaf-suspension",name:"1,000 lb Slipper Leaf Spring Suspension",category:"Suspension",material:'20.5" 3-Leaf Trailer Slipper Springs + Weld-On Hangers',dimensions:'5.7" (145 mm) static ground clearance',massKg:18,vendor:"Tractor Supply Co.",fabLocation:"Bolt/Weld Hangers in Home Garage",description:"Compact trailer leaf packs cushion 4 adult / 6 kid riders per coach over speed bumps and grass fields while holding predictable hitch height."},{id:"tow-coupler",name:'1-7/8" Forged Ball Coupler & A-Frame Drawbar',category:"Articulation",material:'Forged Class I/II Ball Coupler + 2"x2"x11ga A-Frame + Chains',dimensions:'19.0" (480 mm) drawbar | 11.0" (280 mm) coupler height',massKg:8.5,vendor:"Harbor Freight & Tractor Supply Co.",fabLocation:"Home Garage",description:'Zero-play 1-7/8" trailer ball coupling transfers steering yaw cleanly into the coach front steering yoke while tolerating driveway apron pitch.'},{id:"battery-bay",name:"48V 100Ah LiFePO4 Under-Seat Battery Bay",category:"Energy Storage",material:'Vatrer 51.2V 100Ah LFP Pack in 1.5"x1.5" Steel Drop Cradle',dimensions:'20.5" x 10.5" x 8.7" | 5.12 kWh (or 1.7 gal Tank for Gas)',massKg:43,vendor:"Vatrer / BatteryHookup (Ontario, CA)",fabLocation:"Drop-In Cradle under Tractor Seat",description:"Plug-and-play golf-cart LFP module with 200A BMS and 110V 15A garage charger delivering ~24 miles (38 km) of quiet ride-on runtime."},{id:"traction-motor",name:"48V 5 kW BLDC Transaxle (or Predator 420cc)",category:"Propulsion",material:"Aluminum 10:1 Differential Transaxle + 350A Sine Controller",dimensions:"5.0 kW electric / 52 Nm (or 13 HP 420cc Gas + F-N-R)",massKg:31,vendor:"GoPowerSports (TX) / Harbor Freight (Predator 420cc)",fabLocation:"Bolt-On Rear Axle Hangers",description:"High-torque 48V brushless differential rear axle with regenerative braking, or swap to a Predator 420cc + 40-Series CVT + F-N-R gearbox for $1,690 less."},{id:"brake-system",name:"Dual Hydraulic Tractor + 12V Electric Coach Brakes",category:"Safety & Braking",material:'Hydraulic Disc Calipers (Tractor) + 7" Electric Drums (Coaches)',dimensions:"4-flat wired proportional brake sync + breakaway lanyard",massKg:14,vendor:"BMI Karts & Speedway Motors",fabLocation:"Home Garage Integration",description:"Mirrors the full-size Mali safety design at 1:2.5 scale: tractor hydraulic disc brakes trigger synchronized 12V electric trailer drums on every coach."},{id:"solar-canopy",name:"200W Renogy Solar Canopy & Shade Roof",category:"Solar & Bodywork",material:'Monocrystalline 200W PV + 1"x1"x14ga Steel Canopy + Sunbrella',dimensions:'65.0" (1650 mm) overall canopy height',massKg:16,vendor:"Renogy (Ontario, CA) & Metals Depot",fabLocation:"Socketed Roof Posts in Home Garage",description:'Socketed 1"x1" canopy frame unbolts in 5 minutes for garage storage or pickup transport while demonstrating solar range-extension during outdoor rides.'}],Tn={coachesDefault:2,diyHoursBase:110,localShopWeldingCostUsd:2400,shippingTaxPct:9,eventRentalRatePerHrUsd:175,eventsPerMonth:6,hoursPerEvent:4,operatingMonthsPerYear:9,insuranceMonthlyUsd:120,maintenanceAnnualPct:5};function Nt(i){return"$"+Math.round(i).toLocaleString("en-US")}function ji(i){return Math.round(i*Ua).toLocaleString("en-US")+" XOF"}function V0(i){return Math.round(i).toLocaleString("en-US")+" XOF"}function bt(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function W0(i){return i==="mali-local"?'<span class="badge badge-mali">Mali Local</span>':i==="west-africa-regional"?'<span class="badge badge-regional">West Africa Regional</span>':'<span class="badge badge-import">Global Import</span>'}function q0(i){return i==="online-metal"?'<span class="badge badge-metal">Online Metal</span>':i==="kart-trailer"?'<span class="badge badge-kart">Kart &amp; Trailer</span>':i==="ev-power"?'<span class="badge badge-ev">EV &amp; Solar</span>':'<span class="badge badge-hardware">Hardware / Local</span>'}function nc(i){return i.map(e=>{const t=e.keyRisks??e.risks??[],n=e.mitigations??[];return`
        <div class="pillar-card">
          <div class="pillar-top">
            <h3 class="pillar-title">${bt(e.title)}</h3>
            <span class="pillar-score">${bt(String(e.score))}/100</span>
          </div>
          <div style="font-size:11.5px;font-weight:600;color:var(--accent-cyan);text-transform:uppercase;letter-spacing:0.04em;">
            ${bt(e.status??"Feasible")}
          </div>
          <p style="margin:0;font-size:12.5px;color:var(--text-primary);">${bt(e.summary)}</p>
          ${t.length?`<div>
                  <div style="font-size:11px;font-weight:700;color:var(--accent-amber);margin-bottom:3px;">KEY RISKS</div>
                  <ul class="pillar-list">${t.map(a=>`<li>${bt(a)}</li>`).join("")}</ul>
                </div>`:""}
          ${n.length?`<div>
                  <div style="font-size:11px;font-weight:700;color:var(--accent-emerald);margin-bottom:3px;">MITIGATIONS</div>
                  <ul class="pillar-list">${n.map(a=>`<li>${bt(a)}</li>`).join("")}</ul>
                </div>`:""}
        </div>
      `}).join("")}function X0(i,e="us-mini"){let t=e==="mali-full"?"mali-full":"us-mini";const n={coaches:3,powertrain:"electric",batchSize:1,ticketPriceXof:Ln?.ticketPriceXof,dailyTrips:Ln?.tripsPerDay,tierFilter:"all",subsystemFilter:"all",searchQuery:""},a={coaches:Tn?.coachesDefault,powertrain:"electric",fabMode:"diy",rentalRateUsd:Tn?.eventRentalRatePerHrUsd,eventsPerMonth:Tn?.eventsPerMonth,vendorFilter:"all",subsystemFilter:"all",searchQuery:""};function r(){const l=["all",...new Set(Cr.map(L=>L.subsystem))];i.innerHTML=`
      <div class="control-stack">
        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">Mali 1:1 Trainset &amp; Financial Configurator</h2>
            <span class="badge badge-regional">1 USD = ${Ua} XOF (UEMOA)</span>
          </div>
          <div class="panel-body">
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 14px;">
              <div class="control-group">
                <label class="control-label">
                  Passenger Coaches
                  <span class="control-value" id="feas-coaches-val">3 coaches</span>
                </label>
                <input id="feas-coaches" type="range" min="1" max="4" step="1" value="${n.coaches}" />
              </div>

              <div class="control-group">
                <span class="control-label">Powertrain Architecture</span>
                <div class="segmented" id="feas-powertrain">
                  <button type="button" class="seg-btn ${n.powertrain==="electric"?"active emerald":""}" data-val="electric">Electric LFP</button>
                  <button type="button" class="seg-btn ${n.powertrain==="diesel"?"active":""}" data-val="diesel">Diesel Donor</button>
                </div>
              </div>

              <div class="control-group">
                <span class="control-label">Production Batch</span>
                <div class="segmented" id="feas-batch">
                  <button type="button" class="seg-btn ${n.batchSize===1?"active":""}" data-val="1">1 Unit (Prototype)</button>
                  <button type="button" class="seg-btn ${n.batchSize===5?"active":""}" data-val="5">5 Units (Pilot)</button>
                </div>
              </div>

              <div class="control-group">
                <label class="control-label">
                  Ticket Fare (XOF / ride)
                  <span class="control-value" id="feas-fare-val">${n.ticketPriceXof} XOF</span>
                </label>
                <input id="feas-fare" type="range" min="150" max="1000" step="50" value="${n.ticketPriceXof}" />
              </div>

              <div class="control-group">
                <label class="control-label">
                  Daily Round Trips
                  <span class="control-value" id="feas-trips-val">${n.dailyTrips} trips/day</span>
                </label>
                <input id="feas-trips" type="range" min="4" max="20" step="1" value="${n.dailyTrips}" />
              </div>
            </div>
          </div>
        </div>

        <div class="kpi-strip" id="feas-kpis"></div>

        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">5-Pillar Engineering &amp; Operational Feasibility Scorecards</h2>
            <span style="font-size:12px;color:var(--text-secondary);">Bamako ACI 2000 – Parc National – Badalabougou Corridor</span>
          </div>
          <div class="panel-body">
            <div class="pillars-grid" id="feas-pillars"></div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">Itemized Bill of Materials (BOM)</h2>
            <span id="feas-bom-summary" style="font-family:var(--font-mono);font-size:12px;color:var(--accent-amber);"></span>
          </div>
          <div class="panel-body">
            <div class="table-toolbar">
              <div class="filter-pills" id="feas-tier-pills">
                <button type="button" class="filter-pill ${n.tierFilter==="all"?"active":""}" data-tier="all">All Tiers</button>
                <button type="button" class="filter-pill ${n.tierFilter==="mali-local"?"active":""}" data-tier="mali-local">Mali Local</button>
                <button type="button" class="filter-pill ${n.tierFilter==="west-africa-regional"?"active":""}" data-tier="west-africa-regional">West Africa Regional</button>
                <button type="button" class="filter-pill ${n.tierFilter==="global-import"?"active":""}" data-tier="global-import">Global Import</button>
              </div>
              <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
                <select id="feas-subsystem" class="select-input" style="width:auto; min-width:170px;">
                  ${l.map(L=>`<option value="${bt(L)}" ${n.subsystemFilter===L?"selected":""}>${L==="all"?"All Subsystems":bt(L)}</option>`).join("")}
                </select>
                <input
                  id="feas-search"
                  type="search"
                  class="text-input"
                  style="width:220px;"
                  value="${bt(n.searchQuery)}"
                  placeholder="Search part, spec, hub..."
                />
              </div>
            </div>

            <div class="table-scroll">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Subsystem</th>
                    <th>Part &amp; Specification</th>
                    <th>Origin Tier</th>
                    <th>Source Hub / Supplier</th>
                    <th class="num">Qty</th>
                    <th class="num">Unit (USD)</th>
                    <th class="num">Subtotal (USD)</th>
                    <th class="num">Subtotal (XOF)</th>
                    <th class="num">Lead</th>
                  </tr>
                </thead>
                <tbody id="feas-bom-tbody"></tbody>
                <tfoot id="feas-bom-tfoot"></tfoot>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;const c=i.querySelector("#feas-coaches"),p=i.querySelector("#feas-coaches-val"),h=i.querySelector("#feas-fare"),u=i.querySelector("#feas-fare-val"),m=i.querySelector("#feas-trips"),v=i.querySelector("#feas-trips-val"),_=i.querySelector("#feas-subsystem"),d=i.querySelector("#feas-search"),f=i.querySelector("#feas-kpis"),T=i.querySelector("#feas-pillars"),g=i.querySelector("#feas-bom-tbody"),S=i.querySelector("#feas-bom-tfoot"),O=i.querySelector("#feas-bom-summary");T.innerHTML=nc(N0);function k(){const L=Cr.filter(N=>N.powertrainFilter==="all"||N.powertrainFilter===n.powertrain),b=n.batchSize===5?.88:1,M=Ln?.shippingCustomsPctImport/100,y=Ln?.shippingRegionalPct/100,U=Ln?.localAssemblyOverheadPct/100;let F=0,A=0,K=0,G=0;const J=L.map(N=>{const Y=(N.qtyTractor??0)+(N.qtyPerCoach??0)*n.coaches,re=Y*N.unitCostUsd*b;let ie=1;return N.originTier==="global-import"?ie=1+M:N.originTier==="west-africa-regional"?(ie=1+y,K+=re):A+=re,F+=re,G+=re*ie,{...N,qty:Y,effectiveUnitUsd:N.unitCostUsd*b,subtotalUsd:re}}),q=F*U,pe=G+q,Q=tc?.coach?.seatsPerCoach,se=n.coaches*Q,oe=se>0?pe/se:0,W=F+q,V=W>0?(A+q)/W*100:0,$=W>0?K/W*100:0,de=7.5,ee=Ln?.operatingDaysPerYear,te=Ln?.avgOccupancyPct/100,ye=n.dailyTrips*de*ee,We=tc?.powertrainOptions?.[n.powertrain]?.opexPerKmUsd??(n.powertrain==="electric"?.14:.38),Ue=ye*We,C=Ln?.driverStaffMonthlyXof*12/Ua,Te=Ln?.maintenanceAnnualPct/100,me=pe*Te,xe=(Ue+C+me)/12,Se=se*te*n.ticketPriceXof*n.dailyTrips*ee/Ua,w=Se-xe*12,x=w>0?pe/w*12:1/0;return{rows:J,rawBomUsd:F,totalCapexUsd:pe,totalSeats:se,costPerSeatUsd:oe,maliLocalContentPct:V,regionalContentPct:$,monthlyOpexUsd:xe,annualRevenueUsd:Se,annualNetCashflowUsd:w,paybackMonths:x}}function P(){const L=k();p.textContent=`${n.coaches} coach${n.coaches>1?"es":""} (${L.totalSeats} seats)`,u.textContent=V0(n.ticketPriceXof),v.textContent=`${n.dailyTrips} trips/day`;const b=Number.isFinite(L.paybackMonths)?`${L.paybackMonths.toFixed(1)} mo`:"N/A";f.innerHTML=`
        <div class="kpi-card">
          <div class="kpi-label">Total Landed CapEx (1+${n.coaches})</div>
          <div class="kpi-main">${Nt(L.totalCapexUsd)}</div>
          <div class="kpi-sub">${ji(L.totalCapexUsd)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">CapEx per Seat (${L.totalSeats} seats)</div>
          <div class="kpi-main">${Nt(L.costPerSeatUsd)}</div>
          <div class="kpi-sub">${ji(L.costPerSeatUsd)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Local Mali / Regional Content</div>
          <div class="kpi-main" style="color:var(--accent-emerald);">${L.maliLocalContentPct.toFixed(1)}% Mali</div>
          <div class="kpi-sub">+${L.regionalContentPct.toFixed(1)}% UEMOA/ECOWAS</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Monthly OpEx</div>
          <div class="kpi-main">${Nt(L.monthlyOpexUsd)}</div>
          <div class="kpi-sub">${ji(L.monthlyOpexUsd)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Annual Revenue (${Ln?.avgOccupancyPct}% occ.)</div>
          <div class="kpi-main" style="color:var(--accent-cyan);">${Nt(L.annualRevenueUsd)}</div>
          <div class="kpi-sub">${ji(L.annualRevenueUsd)}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Estimated Payback</div>
          <div class="kpi-main" style="color:${L.paybackMonths<=30?"var(--accent-emerald)":"var(--accent-amber)"};">${b}</div>
          <div class="kpi-sub">Net ${Nt(L.annualNetCashflowUsd)}/yr</div>
        </div>
      `;const M=n.searchQuery.trim().toLowerCase(),y=L.rows.filter(F=>!(F.qty<=0||n.tierFilter!=="all"&&F.originTier!==n.tierFilter||n.subsystemFilter!=="all"&&F.subsystem!==n.subsystemFilter||M&&!`${F.subsystem} ${F.partName} ${F.spec} ${F.sourceLocation} ${F.supplierExample} ${F.notes}`.toLowerCase().includes(M))),U=y.reduce((F,A)=>F+A.subtotalUsd,0);O.textContent=`BOM Ex-Works: ${Nt(L.rawBomUsd)} | +Customs/Freight & Sotuba Assembly = ${Nt(L.totalCapexUsd)}`,g.innerHTML=y.length?y.map(F=>`
              <tr>
                <td><strong>${bt(F.subsystem)}</strong></td>
                <td>
                  <div style="font-weight:600;color:var(--text-primary);">${bt(F.partName)}</div>
                  <div style="font-size:11.5px;color:var(--text-secondary);">${bt(F.spec)}</div>
                </td>
                <td>${W0(F.originTier)}</td>
                <td>
                  <div>${bt(F.sourceLocation)}</div>
                  <div style="font-size:11.5px;color:var(--text-muted);">${bt(F.supplierExample)}</div>
                </td>
                <td class="num">${F.qty}</td>
                <td class="num">${Nt(F.effectiveUnitUsd)}</td>
                <td class="num">${Nt(F.subtotalUsd)}</td>
                <td class="num">${ji(F.subtotalUsd)}</td>
                <td class="num">${F.leadTimeWeeks??"-"}w</td>
              </tr>
            `).join(""):'<tr><td colspan="9" style="text-align:center;color:var(--text-muted);padding:24px;">No BOM items match the current filters.</td></tr>',S.innerHTML=`
        <tr>
          <td colspan="6">Filtered BOM Subtotal (${y.length} line items, Ex-Works before customs/assembly)</td>
          <td class="num">${Nt(U)}</td>
          <td class="num">${ji(U)}</td>
          <td></td>
        </tr>
      `}c.addEventListener("input",()=>{n.coaches=Number(c.value),P()}),h.addEventListener("input",()=>{n.ticketPriceXof=Number(h.value),P()}),m.addEventListener("input",()=>{n.dailyTrips=Number(m.value),P()}),i.querySelectorAll("#feas-powertrain .seg-btn").forEach(L=>{L.addEventListener("click",()=>{n.powertrain=L.dataset.val,i.querySelectorAll("#feas-powertrain .seg-btn").forEach(b=>{b.classList.toggle("active",b===L),b.classList.toggle("emerald",b===L&&n.powertrain==="electric")}),P()})}),i.querySelectorAll("#feas-batch .seg-btn").forEach(L=>{L.addEventListener("click",()=>{n.batchSize=Number(L.dataset.val),i.querySelectorAll("#feas-batch .seg-btn").forEach(b=>b.classList.toggle("active",b===L)),P()})}),i.querySelectorAll("#feas-tier-pills .filter-pill").forEach(L=>{L.addEventListener("click",()=>{n.tierFilter=L.dataset.tier,i.querySelectorAll("#feas-tier-pills .filter-pill").forEach(b=>b.classList.toggle("active",b===L)),P()})}),_.addEventListener("change",()=>{n.subsystemFilter=_.value,P()}),d.addEventListener("input",()=>{n.searchQuery=d.value,P()}),P()}function o(){const l=["all",...new Set(Rr.map(y=>y.subsystem))];i.innerHTML=`
      <div class="control-stack">
        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">US 1:2.5 Garage Prototype — Build &amp; Rental Configurator</h2>
            <span class="badge badge-ev">USD-Native DIY / Event Prototype</span>
          </div>
          <div class="panel-body">
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(195px, 1fr)); gap: 14px;">
              <div class="control-group">
                <label class="control-label">
                  Passenger Coaches
                  <span class="control-value" id="us-coaches-val">2 coaches</span>
                </label>
                <input id="us-coaches" type="range" min="1" max="3" step="1" value="${a.coaches}" />
              </div>

              <div class="control-group">
                <span class="control-label">Powertrain Option</span>
                <div class="segmented" id="us-powertrain">
                  <button type="button" class="seg-btn ${a.powertrain==="electric"?"active emerald":""}" data-val="electric">48V LFP Electric</button>
                  <button type="button" class="seg-btn ${a.powertrain==="gas"?"active":""}" data-val="gas">Predator 420cc Gas</button>
                </div>
              </div>

              <div class="control-group">
                <span class="control-label">Fabrication Method</span>
                <div class="segmented" id="us-fabmode">
                  <button type="button" class="seg-btn ${a.fabMode==="diy"?"active cyan":""}" data-val="diy">DIY Home Garage</button>
                  <button type="button" class="seg-btn ${a.fabMode==="shop"?"active":""}" data-val="shop">Local Welding Shop (+$2,400)</button>
                </div>
              </div>

              <div class="control-group">
                <label class="control-label">
                  Event Rental Rate ($/hr)
                  <span class="control-value" id="us-rate-val">$${a.rentalRateUsd}/hr</span>
                </label>
                <input id="us-rate" type="range" min="100" max="350" step="25" value="${a.rentalRateUsd}" />
              </div>

              <div class="control-group">
                <label class="control-label">
                  Events / Month (${Tn?.operatingMonthsPerYear} mo/yr)
                  <span class="control-value" id="us-events-val">${a.eventsPerMonth} events/mo</span>
                </label>
                <input id="us-events" type="range" min="1" max="15" step="1" value="${a.eventsPerMonth}" />
              </div>
            </div>
          </div>
        </div>

        <div class="kpi-strip" id="us-kpis"></div>

        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">5-Pillar US Garage Build &amp; Scale-Up Feasibility</h2>
            <span style="font-size:12px;color:var(--text-secondary);">1:2.5 Physical Testbed &rarr; Mali 1:1 Validation + Event Rental Revenue</span>
          </div>
          <div class="panel-body">
            <div class="pillars-grid" id="us-pillars"></div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">Garage Steel Cut-List (A36 Tube &amp; 5/8" DOM Steering)</h2>
            <span id="us-cut-summary" style="font-family:var(--font-mono);font-size:12px;color:var(--accent-cyan);"></span>
          </div>
          <div class="panel-body">
            <div class="table-scroll">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Structural Member</th>
                    <th>Steel Profile</th>
                    <th class="num">Length (in / mm)</th>
                    <th class="num">Qty (1+${a.coaches})</th>
                    <th class="num">Total Feet</th>
                    <th class="num">Total Weight (lb)</th>
                    <th>Garage Fabrication Notes</th>
                  </tr>
                </thead>
                <tbody id="us-cut-tbody"></tbody>
                <tfoot id="us-cut-tfoot"></tfoot>
              </table>
            </div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">US Vendor Bill of Materials (BOM)</h2>
            <span id="us-bom-summary" style="font-family:var(--font-mono);font-size:12px;color:var(--accent-amber);"></span>
          </div>
          <div class="panel-body">
            <div class="table-toolbar">
              <div class="filter-pills" id="us-vendor-pills">
                <button type="button" class="filter-pill ${a.vendorFilter==="all"?"active":""}" data-cat="all">All Vendors</button>
                <button type="button" class="filter-pill ${a.vendorFilter==="online-metal"?"active":""}" data-cat="online-metal">Online Metal</button>
                <button type="button" class="filter-pill ${a.vendorFilter==="kart-trailer"?"active":""}" data-cat="kart-trailer">Kart &amp; Trailer</button>
                <button type="button" class="filter-pill ${a.vendorFilter==="ev-power"?"active":""}" data-cat="ev-power">EV &amp; Solar</button>
                <button type="button" class="filter-pill ${a.vendorFilter==="hardware-local"?"active":""}" data-cat="hardware-local">Hardware / Local</button>
              </div>
              <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center;">
                <select id="us-subsystem" class="select-input" style="width:auto; min-width:170px;">
                  ${l.map(y=>`<option value="${bt(y)}" ${a.subsystemFilter===y?"selected":""}>${y==="all"?"All Subsystems":bt(y)}</option>`).join("")}
                </select>
                <input
                  id="us-search"
                  type="search"
                  class="text-input"
                  style="width:230px;"
                  value="${bt(a.searchQuery)}"
                  placeholder="Search vendor, part, SKU..."
                />
              </div>
            </div>

            <div class="table-scroll">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Subsystem</th>
                    <th>Part &amp; Specification</th>
                    <th>Category</th>
                    <th>US Vendor &amp; SKU / Search</th>
                    <th class="num">Qty</th>
                    <th class="num">Unit (USD)</th>
                    <th class="num">Subtotal (USD)</th>
                    <th class="num">Lead</th>
                  </tr>
                </thead>
                <tbody id="us-bom-tbody"></tbody>
                <tfoot id="us-bom-tfoot"></tfoot>
              </table>
            </div>
          </div>
        </div>
      </div>
    `;const c=i.querySelector("#us-coaches"),p=i.querySelector("#us-coaches-val"),h=i.querySelector("#us-rate"),u=i.querySelector("#us-rate-val"),m=i.querySelector("#us-events"),v=i.querySelector("#us-events-val"),_=i.querySelector("#us-subsystem"),d=i.querySelector("#us-search"),f=i.querySelector("#us-kpis"),T=i.querySelector("#us-pillars"),g=i.querySelector("#us-cut-tbody"),S=i.querySelector("#us-cut-tfoot"),O=i.querySelector("#us-cut-summary"),k=i.querySelector("#us-bom-tbody"),P=i.querySelector("#us-bom-tfoot"),L=i.querySelector("#us-bom-summary");T.innerHTML=nc(H0);function b(){const y=Rr.filter(w=>w.powertrainFilter==="all"||w.powertrainFilter===a.powertrain);let U=0;const F=y.map(w=>{const x=(w.qtyTractor??0)+(w.qtyPerCoach??0)*a.coaches,N=x*w.unitCostUsd;return U+=N,{...w,qty:x,subtotalUsd:N}}),A=Tn?.shippingTaxPct/100,K=U*A,G=a.fabMode==="shop"?Tn?.localShopWeldingCostUsd:0,J=U+K+G,q=a.coaches*ba?.coach?.seatsPerCoach,pe=a.coaches*ba?.coach?.kidSeatsPerCoach,Q=q>0?J/q:0;let se=0,oe=0;const W=O0.map(w=>{const x=(w.qtyTractor??0)+(w.qtyPerCoach??0)*a.coaches,N=w.lengthIn*x/12,Y=w.weightLbEach*x;return se+=N,oe+=Y,{...w,qty:x,feet:N,weightLb:Y}}).filter(w=>w.qty>0),V=ba?.tractor?.curbMassLb,$=ba?.coach?.curbMassLb,de=V+a.coaches*$,ee=Math.round(de*.453592),te=Tn?.diyHoursBase,ye=a.coaches-2,ke=a.fabMode==="diy"?Math.max(70,te+ye*18):Math.max(32,Math.round((te+ye*18)*.42)),We=Tn?.hoursPerEvent,Ue=Tn?.operatingMonthsPerYear,Fe=a.rentalRateUsd*We*a.eventsPerMonth*Ue,C=Tn?.insuranceMonthlyUsd*12,Te=U*(Tn?.maintenanceAnnualPct/100),me=ba?.powertrainOptions?.[a.powertrain],ue=a.eventsPerMonth*Ue*18*(me?.opexPerKmUsd??.05),qe=Fe-C-Te-ue,Se=qe>0?J/qe*12:1/0;return{rows:F,partsUsd:U,shippingTaxUsd:K,shopWeldingUsd:G,totalBuildUsd:J,adultSeats:q,kidSeats:pe,costPerAdultSeat:Q,cutRows:W,steelFeet:se,steelWeightLb:oe,totalCurbWeightLb:de,totalCurbWeightKg:ee,diyHours:ke,annualRevenueUsd:Fe,annualNetUsd:qe,paybackMonths:Se}}function M(){const y=b();p.textContent=`${a.coaches} coach${a.coaches>1?"es":""} (${y.adultSeats}A / ${y.kidSeats}K)`,u.textContent=`$${a.rentalRateUsd}/hr`,v.textContent=`${a.eventsPerMonth} events/mo`;const U=Number.isFinite(y.paybackMonths)?`${y.paybackMonths.toFixed(1)} mo`:"N/A";f.innerHTML=`
        <div class="kpi-card">
          <div class="kpi-label">Total Build Cost (1+${a.coaches})</div>
          <div class="kpi-main">${Nt(y.totalBuildUsd)}</div>
          <div class="kpi-sub">Parts ${Nt(y.partsUsd)} + 9% ship/tax${y.shopWeldingUsd?` + $${y.shopWeldingUsd} weld`:""}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Cost per Seat</div>
          <div class="kpi-main">${Nt(y.costPerAdultSeat)} / adult</div>
          <div class="kpi-sub">${y.adultSeats} adults / ${y.kidSeats} kids</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Steel &amp; Train Weight</div>
          <div class="kpi-main" style="color:var(--accent-cyan);">${Math.round(y.steelWeightLb)} lb steel</div>
          <div class="kpi-sub">${y.totalCurbWeightLb} lb (${y.totalCurbWeightKg} kg) dry train</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Est. Garage Build Hours</div>
          <div class="kpi-main">${y.diyHours} hrs</div>
          <div class="kpi-sub">${a.fabMode==="diy"?"~6 weekends (1-bay garage)":"Local fab welds frames; DIY assembly"}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">Event Rental Payback</div>
          <div class="kpi-main" style="color:${y.paybackMonths<=12?"var(--accent-emerald)":"var(--accent-amber)"};">${U}</div>
          <div class="kpi-sub">Rev ${Nt(y.annualRevenueUsd)}/yr &middot; Net ${Nt(y.annualNetUsd)}/yr</div>
        </div>
      `,O.textContent=`${y.steelFeet.toFixed(1)} ft total tubing · ${y.steelWeightLb.toFixed(1)} lb A36 + DOM`,g.innerHTML=y.cutRows.map(G=>`
          <tr>
            <td><strong>${bt(G.member)}</strong></td>
            <td style="font-family:var(--font-mono);font-size:12px;">${bt(G.profile)}</td>
            <td class="num">${G.lengthIn.toFixed(1)}" (${G.lengthMm} mm)</td>
            <td class="num">${G.qty}</td>
            <td class="num">${G.feet.toFixed(1)} ft</td>
            <td class="num">${G.weightLb.toFixed(1)} lb</td>
            <td style="font-size:12px;color:var(--text-secondary);">${bt(G.notes)}</td>
          </tr>
        `).join(""),S.innerHTML=`
        <tr>
          <td colspan="4">Total Steel Order (1 Tractor + ${a.coaches} Coach${a.coaches>1?"es":""})</td>
          <td class="num">${y.steelFeet.toFixed(1)} ft</td>
          <td class="num">${y.steelWeightLb.toFixed(1)} lb</td>
          <td style="font-size:12px;color:var(--text-muted);">Add ~10% kerf &amp; practice scrap allowance</td>
        </tr>
      `;const F=a.searchQuery.trim().toLowerCase(),A=y.rows.filter(G=>!(G.qty<=0||a.vendorFilter!=="all"&&G.vendorCategory!==a.vendorFilter||a.subsystemFilter!=="all"&&G.subsystem!==a.subsystemFilter||F&&!`${G.subsystem} ${G.partName} ${G.spec} ${G.vendor} ${G.skuOrSearchTerm} ${G.notes}`.toLowerCase().includes(F))),K=A.reduce((G,J)=>G+J.subtotalUsd,0);L.textContent=`Parts: ${Nt(y.partsUsd)} | Landed (+9% ship/tax): ${Nt(y.partsUsd+y.shippingTaxUsd)}`,k.innerHTML=A.length?A.map(G=>`
              <tr>
                <td><strong>${bt(G.subsystem)}</strong></td>
                <td>
                  <div style="font-weight:600;color:var(--text-primary);">${bt(G.partName)}</div>
                  <div style="font-size:11.5px;color:var(--text-secondary);">${bt(G.spec)}</div>
                </td>
                <td>${q0(G.vendorCategory)}</td>
                <td>
                  <div style="font-weight:600;">${bt(G.vendor)}</div>
                  <div style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted);">${bt(G.skuOrSearchTerm)}</div>
                </td>
                <td class="num">${G.qty}</td>
                <td class="num">${Nt(G.unitCostUsd)}</td>
                <td class="num">${Nt(G.subtotalUsd)}</td>
                <td class="num">${G.leadTimeDays??"-"}d</td>
              </tr>
            `).join(""):'<tr><td colspan="8" style="text-align:center;color:var(--text-muted);padding:24px;">No US BOM items match the current filters.</td></tr>',P.innerHTML=`
        <tr>
          <td colspan="6">Filtered Parts Subtotal (${A.length} line items, before 9% shipping/tax)</td>
          <td class="num">${Nt(K)}</td>
          <td></td>
        </tr>
      `}c.addEventListener("input",()=>{a.coaches=Number(c.value),M()}),h.addEventListener("input",()=>{a.rentalRateUsd=Number(h.value),M()}),m.addEventListener("input",()=>{a.eventsPerMonth=Number(m.value),M()}),i.querySelectorAll("#us-powertrain .seg-btn").forEach(y=>{y.addEventListener("click",()=>{a.powertrain=y.dataset.val,i.querySelectorAll("#us-powertrain .seg-btn").forEach(U=>{U.classList.toggle("active",U===y),U.classList.toggle("emerald",U===y&&a.powertrain==="electric")}),M()})}),i.querySelectorAll("#us-fabmode .seg-btn").forEach(y=>{y.addEventListener("click",()=>{a.fabMode=y.dataset.val,i.querySelectorAll("#us-fabmode .seg-btn").forEach(U=>{U.classList.toggle("active",U===y),U.classList.toggle("cyan",U===y&&a.fabMode==="diy")}),M()})}),i.querySelectorAll("#us-vendor-pills .filter-pill").forEach(y=>{y.addEventListener("click",()=>{a.vendorFilter=y.dataset.cat,i.querySelectorAll("#us-vendor-pills .filter-pill").forEach(U=>U.classList.toggle("active",U===y)),M()})}),_.addEventListener("change",()=>{a.subsystemFilter=_.value,M()}),d.addEventListener("input",()=>{a.searchQuery=d.value,M()}),M()}function s(){t==="mali-full"?r():o()}return s(),{setProfile(l){const c=l==="mali-full"?"mali-full":"us-mini";c!==t&&(t=c,s())},refresh:s,destroy(){i.innerHTML=""}}}function dt(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function wn(i){return"$"+Math.round(i).toLocaleString("en-US")}function mr(i){return Math.round(i*Ua).toLocaleString("en-US")+" XOF"}function ic(i){return i==="mali-local"?"#10b981":i==="west-africa-regional"?"#f59e0b":"#3b82f6"}function ac(i){return i==="mali-local"?'<span class="badge badge-mali">Make in Mali</span>':i==="west-africa-regional"?'<span class="badge badge-regional">Regional UEMOA / ECOWAS</span>':'<span class="badge badge-import">Global Import</span>'}function rc(i){return i==="online-metal"?"#94a3b8":i==="kart-trailer"?"#f59e0b":i==="ev-power"?"#06b6d4":"#10b981"}function sc(i){return i==="online-metal"?'<span class="badge badge-metal">Online Metal</span>':i==="kart-trailer"?'<span class="badge badge-kart">Kart &amp; Trailer</span>':i==="ev-power"?'<span class="badge badge-ev">EV &amp; Solar</span>':'<span class="badge badge-hardware">Hardware / Garage</span>'}const Ca=860,ea=540;function Mr(i,e,t){if(typeof i!="number"||typeof e!="number"||e<t.lonMin||e>t.lonMax||i<t.latMin||i>t.latMax)return null;const n=(e-t.lonMin)/(t.lonMax-t.lonMin)*(Ca-90)+45,a=ea-((i-t.latMin)/(t.latMax-t.latMin)*(ea-80)+40);return{x:n,y:a}}function oc(i,e){return i.map(([t,n],a)=>{const r=Mr(t,n,e);return`${a===0?"M":"L"}${r.x.toFixed(1)},${r.y.toFixed(1)}`}).join(" ")+" Z"}const Ms={lonMin:-18.8,lonMax:3.2,latMin:4,latMax:17.5},lc={lonMin:-125.5,lonMax:-66.5,latMin:24.5,latMax:49.5},$0=[{name:"MALI",highlight:!0,label:[14.1,-6.2],coords:[[16.8,-11.5],[17.3,-4.5],[17,2.2],[15,2.8],[14.2,.5],[13.3,-2.5],[10.8,-5.5],[10.2,-7.8],[11.8,-9.2],[13.2,-11.4],[14.7,-12.2]]},{name:"SENEGAL",highlight:!1,label:[14.4,-14.8],coords:[[16.1,-16.5],[16.6,-14.8],[14.7,-12.2],[12.4,-12.3],[12.3,-16.7],[14.7,-17.5]]},{name:"BURKINA FASO",highlight:!1,label:[12.2,-1.8],coords:[[15,.2],[14.2,.5],[12,2.2],[11,1],[11,-2.8],[9.6,-2.8],[10,-5.4],[11.6,-5],[13.3,-2.5]]},{name:"CÔTE D'IVOIRE",highlight:!1,label:[7.6,-5.6],coords:[[10.4,-7.6],[10,-5.4],[9.6,-2.8],[5.1,-3.1],[4.5,-7.5],[7.6,-8.4]]},{name:"GHANA",highlight:!1,label:[7.9,-1.2],coords:[[11,-2.8],[11,.2],[6.1,1.2],[5.5,-.2],[4.8,-2.1],[5.1,-3.1],[9.6,-2.8]]},{name:"TOGO",highlight:!1,label:[8.4,.9],coords:[[11,.2],[11,1],[6.1,1.7],[6.1,1.2]]},{name:"GUINEA",highlight:!1,label:[10.6,-11.4],coords:[[12.4,-14.2],[12.4,-12.3],[11.8,-9.2],[10.2,-8],[7.6,-8.4],[9.1,-13.3],[10.8,-14.6]]}],K0=[[48.4,-124.7],[49,-122.8],[49,-95.2],[47.9,-90],[46.5,-84.5],[43.6,-82.4],[41.7,-83.4],[42.9,-78.9],[45,-74.5],[47.3,-69],[45,-67.1],[41.7,-70],[40.6,-74],[38.8,-75],[36.9,-76],[35.2,-75.5],[32.1,-80.8],[25.2,-80.3],[25.9,-81.7],[29.8,-84],[30.2,-88],[29.2,-90],[29.4,-94.8],[26,-97.2],[29.8,-102],[31.8,-106.5],[31.3,-111],[32.5,-117.1],[34.4,-120.5],[37.8,-122.5],[42,-124.3],[46.2,-124]];function Y0(i,e="us-mini"){let t=e==="mali-full"?"mali-full":"us-mini";function n(){const o=U0.map((d,f)=>{const T=Mr(d.lat,d.lon,Ms);if(T)return{...d,px:T.x,py:T.y,isOffshore:!1};const g=[{x:92,y:472},{x:185,y:495},{x:64,y:390}],S=g[f%g.length];return{...d,px:S.x,py:S.y,isOffshore:!0}}),s=o.find(d=>(d.city||d.name).toLowerCase().includes("bamako"))||o[0];let l=s?.id??o[0]?.id;const c={"mali-local":0,"west-africa-regional":0,"global-import":0};for(const d of Cr){if(d.powertrainFilter==="diesel")continue;const T=((d.qtyTractor??0)+(d.qtyPerCoach??0)*3)*d.unitCostUsd;c[d.originTier]!==void 0&&(c[d.originTier]+=T)}const p=c["mali-local"]+c["west-africa-regional"]+c["global-import"],h=d=>p>0?c[d]/p*100:0;i.innerHTML=`
      <div class="control-stack">
        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">Make in Mali vs Regional Buy vs Global Import (1+3 Electric BOM)</h2>
            <span style="font-family:var(--font-mono);font-size:12px;color:var(--text-secondary);">
              Ex-Works BOM Base: ${wn(p)} (${mr(p)})
            </span>
          </div>
          <div class="panel-body">
            <div class="bar-track" style="height:14px;margin-bottom:12px;">
              <div class="bar-seg-mali" style="width:${h("mali-local").toFixed(1)}%;" title="Mali Local"></div>
              <div class="bar-seg-regional" style="width:${h("west-africa-regional").toFixed(1)}%;" title="West Africa Regional"></div>
              <div class="bar-seg-import" style="width:${h("global-import").toFixed(1)}%;" title="Global Import"></div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;">
              <div class="telem-card status-ok">
                <div class="telem-label">Make in Mali (Sotuba / Ségou / Sikasso)</div>
                <div class="telem-value" style="color:#34d399;">${h("mali-local").toFixed(1)}% &middot; ${wn(c["mali-local"])}</div>
                <div class="telem-sub">${mr(c["mali-local"])} — Welding, body shell, assembly</div>
              </div>
              <div class="telem-card status-warn">
                <div class="telem-label">Regional Buy (UEMOA / ECOWAS)</div>
                <div class="telem-value" style="color:#fbbf24;">${h("west-africa-regional").toFixed(1)}% &middot; ${wn(c["west-africa-regional"])}</div>
                <div class="telem-sub">${mr(c["west-africa-regional"])} — Senegal, Côte d'Ivoire, Ghana, Burkina</div>
              </div>
              <div class="telem-card">
                <div class="telem-label">Global Import (via Dakar / Abidjan)</div>
                <div class="telem-value" style="color:#60a5fa;">${h("global-import").toFixed(1)}% &middot; ${wn(c["global-import"])}</div>
                <div class="telem-sub">${mr(c["global-import"])} — LFP cells, PMSM motor, 4WS axles</div>
              </div>
            </div>
          </div>
        </div>

        <div class="map-grid">
          <div class="panel">
            <div class="panel-header">
              <h2 class="panel-title">Mali &amp; West Africa Supply-Chain Corridors</h2>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <span class="badge badge-mali">Mali Local</span>
                <span class="badge badge-regional">Regional Corridor</span>
                <span class="badge badge-import">Maritime / Global</span>
              </div>
            </div>
            <div class="panel-body">
              <div class="map-svg-wrap">
                <svg class="map-svg" viewBox="0 0 ${Ca} ${ea}" role="img" aria-label="Mali and West Africa Manufacturing Corridor Map">
                  <defs>
                    <pattern id="map-grid-pat" width="32" height="32" patternUnits="userSpaceOnUse">
                      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(148,163,184,0.06)" stroke-width="1"/>
                    </pattern>
                  </defs>
                  <rect width="${Ca}" height="${ea}" fill="url(#map-grid-pat)" />

                  <text x="62" y="425" fill="rgba(96,165,250,0.28)" font-family="Space Grotesk, sans-serif" font-size="14" font-weight="700" letter-spacing="3">ATLANTIC / PORT</text>
                  <text x="62" y="443" fill="rgba(96,165,250,0.22)" font-family="IBM Plex Mono, monospace" font-size="10">GATEWAYS</text>

                  ${$0.map(d=>{const f=Mr(d.label[0],d.label[1],Ms);return`
                      <path
                        d="${oc(d.coords,Ms)}"
                        fill="${d.highlight?"rgba(16,185,129,0.10)":"rgba(30,41,59,0.55)"}"
                        stroke="${d.highlight?"rgba(16,185,129,0.55)":"rgba(148,163,184,0.28)"}"
                        stroke-width="${d.highlight?"1.8":"1.1"}"
                      />
                      <text
                        x="${f.x.toFixed(1)}"
                        y="${f.y.toFixed(1)}"
                        fill="${d.highlight?"rgba(52,211,153,0.65)":"rgba(148,163,184,0.4)"}"
                        font-family="Space Grotesk, sans-serif"
                        font-size="${d.highlight?"13":"10"}"
                        font-weight="700"
                        letter-spacing="1.8"
                        text-anchor="middle"
                      >${dt(d.name)}</text>
                    `}).join("")}

                  ${o.filter(d=>s&&d.id!==s.id).map(d=>{const f=(d.px+s.px)/2,T=(d.py+s.py)/2-22,g=ic(d.tier);return`
                        <path
                          d="M ${d.px.toFixed(1)},${d.py.toFixed(1)} Q ${f.toFixed(1)},${T.toFixed(1)} ${s.px.toFixed(1)},${s.py.toFixed(1)}"
                          class="corridor-line"
                          stroke="${g}"
                          stroke-opacity="0.72"
                          stroke-width="2.2"
                        />
                      `}).join("")}

                  ${o.map(d=>{const f=ic(d.tier),T=s&&d.id===s.id;return`
                        <g class="hub-node" data-hub-id="${dt(d.id)}" transform="translate(${d.px.toFixed(1)}, ${d.py.toFixed(1)})">
                          <circle
                            class="outer-ring"
                            r="${T?14:10}"
                            fill="${f}"
                            fill-opacity="0.2"
                            stroke="${f}"
                            stroke-width="2"
                          />
                          <circle r="${T?6:4.5}" fill="${f}" />
                          <text
                            y="-14"
                            text-anchor="middle"
                            fill="#f1f5f9"
                            font-family="Inter, sans-serif"
                            font-size="11"
                            font-weight="700"
                            paint-order="stroke"
                            stroke="#09101a"
                            stroke-width="3"
                          >${dt(d.city||d.name)}</text>
                        </g>
                      `}).join("")}
                </svg>
              </div>

              <div class="hub-cards-list" id="map-hub-cards"></div>
            </div>
          </div>

          <div class="panel" id="map-hub-inspector">
            <div class="panel-header">
              <h2 class="panel-title">Hub &amp; Corridor Inspector</h2>
            </div>
            <div class="panel-body" id="map-inspector-body"></div>
          </div>
        </div>
      </div>
    `;const u=i.querySelector("#map-hub-cards"),m=i.querySelector("#map-inspector-body");function v(d){const f=[d.city,d.country,d.name].filter(Boolean).map(T=>T.toLowerCase().split(/[\s/(,]+/)[0]).filter(T=>T.length>=4);return Cr.filter(T=>{const g=`${T.sourceLocation??""} ${T.supplierExample??""}`.toLowerCase();return f.some(S=>g.includes(S))})}function _(){const d=o.find(g=>g.id===l)||o[0];if(!d)return;u.innerHTML=o.map(g=>`
          <button type="button" class="hub-mini-card ${g.id===d.id?"active":""}" data-hub-id="${dt(g.id)}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
              <strong style="font-size:12.5px;">${dt(g.city||g.name)}</strong>
              <span style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted);">${dt(g.country)}</span>
            </div>
            <div style="font-size:11.5px;color:var(--text-secondary);margin-bottom:5px;">${dt(g.role)}</div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              ${ac(g.tier)}
              <span style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted);">${g.corridorToBamakoKm??0} km</span>
            </div>
          </button>
        `).join(""),u.querySelectorAll(".hub-mini-card").forEach(g=>{g.addEventListener("click",()=>{l=g.dataset.hubId,_()})}),i.querySelectorAll(".hub-node").forEach(g=>{const S=g.querySelector(".outer-ring"),O=g.dataset.hubId===d.id;S&&(S.setAttribute("stroke-width",O?"3.5":"2"),S.setAttribute("fill-opacity",O?"0.38":"0.18"))});const f=Array.isArray(d.partsSupplied)?d.partsSupplied:[],T=v(d);m.innerHTML=`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
          <div>
            <h3 style="margin:0;font-family:var(--font-display);font-size:17px;">${dt(d.name)}</h3>
            <div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px;">
              ${dt(d.city)}, ${dt(d.country)} &mdash; ${dt(d.role)}
            </div>
          </div>
          ${ac(d.tier)}
        </div>

        <dl class="inspector-kv">
          <dt>To Bamako</dt>
          <dd>${d.corridorToBamakoKm??0} km</dd>
          <dt>Transit Time</dt>
          <dd>${d.transitDays??0} day(s)</dd>
          <dt>Customs / Tariff</dt>
          <dd style="font-family:var(--font-sans);">${dt(d.tariffNote||"N/A")}</dd>
        </dl>

        <p style="font-size:13px;color:var(--text-primary);margin:0 0 12px;">${dt(d.description)}</p>

        <div style="margin-bottom:14px;">
          <div class="control-label" style="margin-bottom:6px;">Parts Fabricated / Sourced at This Hub</div>
          <ul class="pillar-list" style="color:var(--text-primary);">
            ${f.map(g=>`<li>${dt(g)}</li>`).join("")}
          </ul>
        </div>

        <div>
          <div class="control-label" style="margin-bottom:6px;">Mapped BOM Line Items (${T.length})</div>
          ${T.length?`<div style="display:flex;flex-direction:column;gap:6px;">
                  ${T.slice(0,6).map(g=>`
                    <div style="background:var(--bg-input);border:1px solid var(--border-subtle);border-radius:6px;padding:7px 10px;display:flex;justify-content:space-between;gap:8px;">
                      <div>
                        <div style="font-size:12px;font-weight:600;">${dt(g.partName)}</div>
                        <div style="font-size:11px;color:var(--text-muted);">${dt(g.subsystem)}</div>
                      </div>
                      <div style="font-family:var(--font-mono);font-size:12px;color:var(--accent-amber);white-space:nowrap;">
                        ${wn(g.unitCostUsd)}/u
                      </div>
                    </div>
                  `).join("")}
                </div>`:'<div style="font-size:12px;color:var(--text-muted);">Supports multi-subsystem corridor logistics into Bamako Sotuba assembly.</div>'}
        </div>
      `}i.querySelectorAll(".hub-node").forEach(d=>{d.addEventListener("click",()=>{l=d.dataset.hubId,_()})}),_()}function a(){const o=z0.map(d=>{const f=Mr(d.lat,d.lon,lc)||{x:430,y:270};return{...d,px:f.x,py:f.y}}),s=o.find(d=>d.id==="us-home-garage")||o[o.length-1];let l=o[0]?.id??s?.id;const c={"online-metal":0,"kart-trailer":0,"ev-power":0,"hardware-local":0};for(const d of Rr){if(d.powertrainFilter==="gas")continue;const T=((d.qtyTractor??0)+(d.qtyPerCoach??0)*2)*d.unitCostUsd;c[d.vendorCategory]!==void 0&&(c[d.vendorCategory]+=T)}const p=Object.values(c).reduce((d,f)=>d+f,0),h=d=>p>0?c[d]/p*100:0;i.innerHTML=`
      <div class="control-stack">
        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">US Small-Scale Parts Sourcing Breakdown (1+2 Electric Garage Build)</h2>
            <span style="font-family:var(--font-mono);font-size:12px;color:var(--text-secondary);">
              Parts Base: ${wn(p)} (100% Domestic Off-the-Shelf US Vendors)
            </span>
          </div>
          <div class="panel-body">
            <div class="bar-track" style="height:14px;margin-bottom:12px;">
              <div style="background:#94a3b8;width:${h("online-metal").toFixed(1)}%;" title="Online Metal & Fasteners"></div>
              <div style="background:var(--accent-amber);width:${h("kart-trailer").toFixed(1)}%;" title="Kart & Trailer Driveline"></div>
              <div style="background:var(--accent-cyan);width:${h("ev-power").toFixed(1)}%;" title="EV Power & Solar"></div>
              <div style="background:var(--accent-emerald);width:${h("hardware-local").toFixed(1)}%;" title="Hardware & Local Retail"></div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:10px;">
              <div class="telem-card">
                <div class="telem-label">Online Metal &amp; Hardware</div>
                <div class="telem-value" style="color:#e2e8f0;">${h("online-metal").toFixed(1)}% &middot; ${wn(c["online-metal"])}</div>
                <div class="telem-sub">Metals Depot, McMaster-Carr</div>
              </div>
              <div class="telem-card status-warn">
                <div class="telem-label">Kart &amp; Trailer Running Gear</div>
                <div class="telem-value" style="color:#fbbf24;">${h("kart-trailer").toFixed(1)}% &middot; ${wn(c["kart-trailer"])}</div>
                <div class="telem-sub">BMI Karts, GoPowerSports, Speedway</div>
              </div>
              <div class="telem-card">
                <div class="telem-label">EV Transaxle, LFP &amp; Solar</div>
                <div class="telem-value" style="color:#22d3ee;">${h("ev-power").toFixed(1)}% &middot; ${wn(c["ev-power"])}</div>
                <div class="telem-sub">Vatrer, Renogy, 48V 5 kW BLDC</div>
              </div>
              <div class="telem-card status-ok">
                <div class="telem-label">Local Retail &amp; Hardware</div>
                <div class="telem-value" style="color:#34d399;">${h("hardware-local").toFixed(1)}% &middot; ${wn(c["hardware-local"])}</div>
                <div class="telem-sub">Tractor Supply, Harbor Freight, Home Depot</div>
              </div>
            </div>
          </div>
        </div>

        <div class="map-grid">
          <div class="panel">
            <div class="panel-header">
              <h2 class="panel-title">US Supplier Distribution &amp; Parcel Shipping Network</h2>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                <span class="badge badge-metal">Metal</span>
                <span class="badge badge-kart">Kart/Trailer</span>
                <span class="badge badge-ev">EV/Solar</span>
                <span class="badge badge-hardware">Local/Garage</span>
              </div>
            </div>
            <div class="panel-body">
              <div class="map-svg-wrap">
                <svg class="map-svg" viewBox="0 0 ${Ca} ${ea}" role="img" aria-label="US Supplier Distribution Map">
                  <defs>
                    <pattern id="us-grid-pat" width="32" height="32" patternUnits="userSpaceOnUse">
                      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(148,163,184,0.06)" stroke-width="1"/>
                    </pattern>
                  </defs>
                  <rect width="${Ca}" height="${ea}" fill="url(#us-grid-pat)" />

                  <path
                    d="${oc(K0,lc)}"
                    fill="rgba(30,41,59,0.58)"
                    stroke="rgba(6,182,212,0.45)"
                    stroke-width="1.6"
                  />
                  <text
                    x="430"
                    y="150"
                    fill="rgba(148,163,184,0.28)"
                    font-family="Space Grotesk, sans-serif"
                    font-size="14"
                    font-weight="700"
                    letter-spacing="3"
                    text-anchor="middle"
                  >CONTINENTAL UNITED STATES (1–5 DAY PARCEL / LTL)</text>

                  ${o.filter(d=>s&&d.id!==s.id).map(d=>{const f=(d.px+s.px)/2,T=(d.py+s.py)/2-28,g=rc(d.category);return`
                        <path
                          d="M ${d.px.toFixed(1)},${d.py.toFixed(1)} Q ${f.toFixed(1)},${T.toFixed(1)} ${s.px.toFixed(1)},${s.py.toFixed(1)}"
                          class="corridor-line"
                          stroke="${g}"
                          stroke-opacity="0.72"
                          stroke-width="2.1"
                        />
                      `}).join("")}

                  ${o.map(d=>{const f=rc(d.category),T=s&&d.id===s.id;return`
                        <g class="hub-node" data-hub-id="${dt(d.id)}" transform="translate(${d.px.toFixed(1)}, ${d.py.toFixed(1)})">
                          <circle
                            class="outer-ring"
                            r="${T?14:10}"
                            fill="${f}"
                            fill-opacity="0.22"
                            stroke="${f}"
                            stroke-width="2"
                          />
                          <circle r="${T?6:4.5}" fill="${f}" />
                          <text
                            y="-14"
                            text-anchor="middle"
                            fill="#f1f5f9"
                            font-family="Inter, sans-serif"
                            font-size="11"
                            font-weight="700"
                            paint-order="stroke"
                            stroke="#09101a"
                            stroke-width="3"
                          >${dt(d.name.replace(" Tools","").replace(" & Parts","").replace(" Co.",""))}</text>
                        </g>
                      `}).join("")}
                </svg>
              </div>

              <div class="hub-cards-list" id="us-hub-cards"></div>
            </div>
          </div>

          <div class="panel">
            <div class="panel-header">
              <h2 class="panel-title">US Vendor Hub Inspector</h2>
            </div>
            <div class="panel-body" id="us-hub-inspector"></div>
          </div>
        </div>

        <div class="panel">
          <div class="panel-header">
            <h2 class="panel-title">6-Week Weekend Garage Build Roadmap (~110 hrs)</h2>
            <span class="badge badge-hardware">1-Bay Garage Compatible &middot; Verification Gates</span>
          </div>
          <div class="panel-body">
            <div class="roadmap-grid">
              ${B0.map(d=>`
                <div class="roadmap-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <span class="badge badge-ev">${dt(d.week)}</span>
                    <span style="font-family:var(--font-mono);font-size:12px;color:var(--accent-amber);">${d.hours} hrs</span>
                  </div>
                  <h3 style="margin:0;font-family:var(--font-display);font-size:14.5px;">${dt(d.title)}</h3>
                  <div style="font-size:11.5px;color:var(--text-secondary);">
                    <strong>Tools:</strong> ${dt((d.toolsNeeded||[]).join(", "))}
                  </div>
                  <ul class="pillar-list" style="color:var(--text-primary);">
                    ${(d.tasks||[]).map(f=>`<li>${dt(f)}</li>`).join("")}
                  </ul>
                  <div class="roadmap-gate">
                    Gate: ${dt(d.verificationGate)}
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    `;const u=i.querySelector("#us-hub-cards"),m=i.querySelector("#us-hub-inspector");function v(d){const f=d.name.toLowerCase().split(/[\s&]+/)[0];return Rr.filter(T=>`${T.vendor??""} ${T.notes??""}`.toLowerCase().includes(f))}function _(){const d=o.find(g=>g.id===l)||o[0];if(!d)return;u.innerHTML=o.map(g=>`
          <button type="button" class="hub-mini-card ${g.id===d.id?"active":""}" data-hub-id="${dt(g.id)}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px;">
              <strong style="font-size:12.5px;">${dt(g.name)}</strong>
              <span style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted);">${dt(g.state)}</span>
            </div>
            <div style="font-size:11.5px;color:var(--text-secondary);margin-bottom:5px;">${dt(g.role)}</div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              ${sc(g.category)}
              <span style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted);">${g.shippingDays===0?"On-Site":`${g.shippingDays}d ship`}</span>
            </div>
          </button>
        `).join(""),u.querySelectorAll(".hub-mini-card").forEach(g=>{g.addEventListener("click",()=>{l=g.dataset.hubId,_()})}),i.querySelectorAll(".hub-node").forEach(g=>{const S=g.querySelector(".outer-ring"),O=g.dataset.hubId===d.id;S&&(S.setAttribute("stroke-width",O?"3.5":"2"),S.setAttribute("fill-opacity",O?"0.38":"0.18"))});const f=Array.isArray(d.partsSupplied)?d.partsSupplied:[],T=v(d);m.innerHTML=`
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;">
          <div>
            <h3 style="margin:0;font-family:var(--font-display);font-size:17px;">${dt(d.name)}</h3>
            <div style="font-size:12.5px;color:var(--text-secondary);margin-top:2px;">
              ${dt(d.city)}, ${dt(d.state)} &mdash; ${dt(d.role)}
            </div>
          </div>
          ${sc(d.category)}
        </div>

        <dl class="inspector-kv">
          <dt>Transit Time</dt>
          <dd>${d.shippingDays===0?"On-site Home Garage":`${d.shippingDays} business day(s)`}</dd>
          <dt>Logistics</dt>
          <dd style="font-family:var(--font-sans);">${dt(d.shippingNote||"Standard UPS/LTL")}</dd>
        </dl>

        <p style="font-size:13px;color:var(--text-primary);margin:0 0 12px;">${dt(d.description)}</p>

        <div style="margin-bottom:14px;">
          <div class="control-label" style="margin-bottom:6px;">Key Parts Sourced</div>
          <ul class="pillar-list" style="color:var(--text-primary);">
            ${f.map(g=>`<li>${dt(g)}</li>`).join("")}
          </ul>
        </div>

        <div>
          <div class="control-label" style="margin-bottom:6px;">Matched US BOM Items (${T.length})</div>
          ${T.length?`<div style="display:flex;flex-direction:column;gap:6px;">
                  ${T.slice(0,6).map(g=>`
                    <div style="background:var(--bg-input);border:1px solid var(--border-subtle);border-radius:6px;padding:7px 10px;display:flex;justify-content:space-between;gap:8px;">
                      <div>
                        <div style="font-size:12px;font-weight:600;">${dt(g.partName)}</div>
                        <div style="font-family:var(--font-mono);font-size:11px;color:var(--text-muted);">${dt(g.skuOrSearchTerm)}</div>
                      </div>
                      <div style="font-family:var(--font-mono);font-size:12px;color:var(--accent-amber);white-space:nowrap;">
                        ${wn(g.unitCostUsd)}/u
                      </div>
                    </div>
                  `).join("")}
                </div>`:'<div style="font-size:12px;color:var(--text-muted);">Coordinates garage frame assembly and alignment checks.</div>'}
        </div>
      `}i.querySelectorAll(".hub-node").forEach(d=>{d.addEventListener("click",()=>{l=d.dataset.hubId,_()})}),_()}function r(){t==="mali-full"?n():a()}return r(),{setProfile(o){const s=o==="mali-full"?"mali-full":"us-mini";s!==t&&(t=s,r())},destroy(){i.innerHTML=""}}}function pn(i){return String(i??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}let At="us-mini";const Pe=document.querySelector("#app");Pe.innerHTML=`
  <div class="app-shell">
    <header class="topbar">
      <div class="brand">
        <div class="brand-mark">KT</div>
        <div>
          <h1 class="brand-title">Kala-Train — 4WS Trackless Train Engineering Workbench</h1>
          <p class="brand-subtitle" id="brand-subtitle"></p>
        </div>
      </div>

      <div class="topbar-right">
        <div class="profile-switcher" id="global-profile-switcher" role="group" aria-label="Build Scale Profile">
          <button type="button" class="profile-btn active" data-profile="us-mini">
            US Small-Scale (1:2.5 Garage)
          </button>
          <button type="button" class="profile-btn mali-mode" data-profile="mali-full">
            Mali Full-Size (1:1 Commercial)
          </button>
        </div>

        <nav class="tab-nav" role="tablist" aria-label="Engineering Workbench Tabs">
          <button type="button" class="tab-btn active" data-tab="sim" role="tab" aria-selected="true">
            <span class="tab-badge">01</span> Track Simulation (S-Curve)
          </button>
          <button type="button" class="tab-btn" data-tab="chassis" role="tab" aria-selected="false">
            <span class="tab-badge">02</span> Chassis Design (3D &amp; 2D)
          </button>
          <button type="button" class="tab-btn" data-tab="feasibility" role="tab" aria-selected="false">
            <span class="tab-badge">03</span> Feasibility, BOM &amp; ROI
          </button>
          <button type="button" class="tab-btn" data-tab="map" id="tab-btn-map" role="tab" aria-selected="false">
            <span class="tab-badge">04</span> US Suppliers &amp; Build Guide
          </button>
        </nav>
      </div>
    </header>

    <main class="workspace">
      <!-- TAB 1: TRACK SIMULATION -->
      <section class="tab-panel active" id="panel-sim" role="tabpanel">
        <div class="workbench-grid">
          <aside class="panel">
            <div class="panel-header">
              <h2 class="panel-title">Route &amp; Vehicle Controls</h2>
              <span class="badge badge-mali">4WS Follow-the-Leader</span>
            </div>
            <div class="panel-body control-stack">
              <div class="control-group">
                <label class="control-label" for="sim-track">Test Route / Corridor</label>
                <select id="sim-track" class="select-input"></select>
              </div>

              <div class="control-group">
                <span class="control-label">Steering Architecture</span>
                <div class="segmented" id="sim-steering">
                  <button type="button" class="seg-btn active emerald" data-val="4ws-sync">4WS Sync</button>
                  <button type="button" class="seg-btn" data-val="2ws-standard">2WS Standard</button>
                </div>
              </div>

              <div class="control-group">
                <label class="control-label" for="sim-coaches">
                  Coach Count
                  <span class="control-value" id="sim-coaches-val">2 coaches</span>
                </label>
                <input id="sim-coaches" type="range" min="1" max="3" step="1" value="2" />
              </div>

              <div class="control-group">
                <label class="control-label" for="sim-speed">
                  Target Cruise Speed
                  <span class="control-value" id="sim-speed-val">10 km/h</span>
                </label>
                <input id="sim-speed" type="range" min="3" max="16" step="1" value="10" />
              </div>

              <div class="control-group">
                <span class="control-label">Powertrain</span>
                <div class="segmented" id="sim-powertrain">
                  <button type="button" class="seg-btn active emerald" data-val="electric" id="sim-pt-elec">48V LFP Electric</button>
                  <button type="button" class="seg-btn" data-val="gas" id="sim-pt-comb">Predator 420cc Gas</button>
                </div>
              </div>

              <div class="control-group">
                <span class="control-label">Road Surface</span>
                <div class="segmented cols-3" id="sim-surface">
                  <button type="button" class="seg-btn active cyan" data-val="auto">Auto</button>
                  <button type="button" class="seg-btn" data-val="asphalt">Asphalt</button>
                  <button type="button" class="seg-btn" data-val="laterite">Laterite</button>
                </div>
              </div>

              <div class="control-group">
                <span class="control-label">Camera Framing</span>
                <div class="segmented" id="sim-camera">
                  <button type="button" class="seg-btn active" data-val="fit">Fit Track</button>
                  <button type="button" class="seg-btn" data-val="follow">Follow Train</button>
                </div>
              </div>

              <label class="toggle-pill">
                <span>Show Swept Path Envelope</span>
                <input id="sim-envelope" type="checkbox" checked />
              </label>

              <div class="btn-row">
                <button type="button" class="btn btn-primary" id="sim-play-pause" style="flex:1;">Pause</button>
                <button type="button" class="btn" id="sim-reset">Reset</button>
              </div>
            </div>
          </aside>

          <div class="panel">
            <div class="panel-header">
              <h2 class="panel-title">Kinematic &amp; S-Curve Swept Path Viewport</h2>
              <span id="sim-track-desc" style="font-size:12px;color:var(--text-secondary);"></span>
            </div>
            <div class="panel-body">
              <div class="ab-banner" id="sim-ab-banner">
                <span>Loading A/B off-tracking comparison...</span>
              </div>

              <div class="sim-canvas-wrap" id="sim-canvas-host"></div>

              <div class="telemetry-grid" id="sim-telemetry">
                <div class="telem-card" id="card-offtrack">
                  <div class="telem-label">Max Off-Tracking</div>
                  <div class="telem-value" id="tel-offtrack">0.00 m</div>
                  <div class="telem-sub" id="tel-offtrack-cur">Instant: 0.00 m</div>
                </div>
                <div class="telem-card" id="card-swept">
                  <div class="telem-label">Swept vs Road Width</div>
                  <div class="telem-value" id="tel-swept">0.00 m</div>
                  <div class="telem-sub" id="tel-road-width">Road: -- m</div>
                </div>
                <div class="telem-card status-ok" id="card-curb">
                  <div class="telem-label">Curb Clearance</div>
                  <div class="telem-value" id="tel-curb">CLEAR</div>
                  <div class="telem-sub" id="tel-jackknife">Articulation stable</div>
                </div>
                <div class="telem-card">
                  <div class="telem-label">Max Hitch Angle</div>
                  <div class="telem-value" id="tel-hitch">0.0°</div>
                  <div class="telem-sub" id="tel-speed">Speed: 0.0 km/h</div>
                </div>
                <div class="telem-card">
                  <div class="telem-label">Grade &amp; Traction Power</div>
                  <div class="telem-value" id="tel-power">0.0 kW</div>
                  <div class="telem-sub" id="tel-torque">0 Nm &middot; Grade 0.0%</div>
                </div>
                <div class="telem-card">
                  <div class="telem-label" id="tel-energy-label">Battery SoC / Range</div>
                  <div class="telem-value" id="tel-soc">100.0%</div>
                  <div class="telem-sub" id="tel-range">-- km remaining</div>
                </div>
                <div class="telem-card" id="card-temp">
                  <div class="telem-label" id="tel-temp-label">Motor Temp (22°C Amb)</div>
                  <div class="telem-value" id="tel-temp">22.0°C</div>
                  <div class="telem-sub" id="tel-dist">Dist: 0 m</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- TAB 2: CHASSIS DESIGN -->
      <section class="tab-panel" id="panel-chassis" role="tabpanel">
        <div class="chassis-grid">
          <aside class="panel">
            <div class="panel-header">
              <h2 class="panel-title">CAD &amp; Linkage Controls</h2>
            </div>
            <div class="panel-body control-stack">
              <div class="control-group">
                <span class="control-label">View Mode</span>
                <div class="segmented" id="cad-mode">
                  <button type="button" class="seg-btn active cyan" data-val="3d">3D Interactive CAD</button>
                  <button type="button" class="seg-btn" data-val="2d">2D Blueprints</button>
                </div>
              </div>

              <div class="control-group" id="cad-2d-subview-group" style="display:none;">
                <span class="control-label">Blueprint Projection</span>
                <div class="segmented cols-4" id="cad-2d-subview">
                  <button type="button" class="seg-btn active" data-val="all">All</button>
                  <button type="button" class="seg-btn" data-val="top">Top</button>
                  <button type="button" class="seg-btn" data-val="side">Side</button>
                  <button type="button" class="seg-btn" data-val="steering">4WS</button>
                </div>
              </div>

              <div class="control-group">
                <label class="control-label" for="cad-steer">
                  Steering Test Angle
                  <span class="control-value" id="cad-steer-val">0°</span>
                </label>
                <input id="cad-steer" type="range" min="-35" max="35" step="1" value="0" />
                <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--text-muted);">
                  <span>-35° Left</span>
                  <button type="button" class="btn btn-sm" id="cad-steer-center">Center 0°</button>
                  <span>+35° Right</span>
                </div>
              </div>

              <div class="control-group">
                <span class="control-label">Powertrain Configuration</span>
                <div class="segmented" id="cad-powertrain">
                  <button type="button" class="seg-btn active emerald" data-val="electric" id="cad-pt-elec">48V LFP</button>
                  <button type="button" class="seg-btn" data-val="gas" id="cad-pt-comb">Predator 420cc Gas</button>
                </div>
              </div>

              <div class="control-group" id="cad-layers-group">
                <span class="control-label">3D Assembly Layers</span>
                <label class="toggle-pill">
                  <span id="cad-layer-frame-label">2&quot;x2&quot; A36 Ladder Frame</span>
                  <input type="checkbox" data-layer="frame" checked />
                </label>
                <label class="toggle-pill">
                  <span>4WS Axles &amp; Cross-Linkage</span>
                  <input type="checkbox" data-layer="axles4ws" checked />
                </label>
                <label class="toggle-pill">
                  <span>Leaf Spring Suspension</span>
                  <input type="checkbox" data-layer="suspension" checked />
                </label>
                <label class="toggle-pill">
                  <span>Powertrain &amp; Brakes</span>
                  <input type="checkbox" data-layer="powertrain" checked />
                </label>
                <label class="toggle-pill">
                  <span>Coach Body Shell</span>
                  <input type="checkbox" data-layer="bodyShell" checked />
                </label>
                <label class="toggle-pill">
                  <span>Solar PV Roof Canopy</span>
                  <input type="checkbox" data-layer="solarRoof" checked />
                </label>
              </div>

              <label class="toggle-pill" id="cad-exploded-wrap">
                <span>Exploded Assembly View</span>
                <input id="cad-exploded" type="checkbox" />
              </label>

              <button type="button" class="btn" id="cad-reset-cam">Reset 3D Camera</button>
            </div>
          </aside>

          <div class="panel">
            <div class="panel-header">
              <h2 class="panel-title" id="cad-viewport-title">Tractor + Coach #1 — 3D Mechanical Assembly</h2>
              <span style="font-size:12px;color:var(--text-secondary);">Click any assembly or callout chip to inspect</span>
            </div>
            <div class="panel-body">
              <div class="chassis-viewport" id="cad-3d-host"></div>
              <div class="chassis-viewport" id="cad-2d-host" style="display:none;overflow:auto;"></div>
            </div>
          </div>

          <aside class="panel chassis-inspector-panel">
            <div class="panel-header">
              <h2 class="panel-title">Component Inspector</h2>
            </div>
            <div class="panel-body">
              <div class="control-label" style="margin-bottom:8px;">Subsystem Callouts</div>
              <div class="callout-chip-list" id="cad-callout-chips"></div>
              <div id="cad-inspector-detail" style="margin-top:14px;"></div>
            </div>
          </aside>
        </div>
      </section>

      <!-- TAB 3: FEASIBILITY, BOM & ROI -->
      <section class="tab-panel" id="panel-feasibility" role="tabpanel">
        <div id="feasibility-host"></div>
      </section>

      <!-- TAB 4: SUPPLIER MAP / BUILD ROADMAP -->
      <section class="tab-panel" id="panel-map" role="tabpanel">
        <div id="sourcing-map-host"></div>
      </section>
    </main>
  </div>
`;const dd=Pe.querySelectorAll(".tab-btn"),j0={sim:Pe.querySelector("#panel-sim"),chassis:Pe.querySelector("#panel-chassis"),feasibility:Pe.querySelector("#panel-feasibility"),map:Pe.querySelector("#panel-map")};let ht=null,Zt=null,po="3d";function Z0(i){dd.forEach(e=>{const t=e.dataset.tab===i;e.classList.toggle("active",t),e.setAttribute("aria-selected",String(t))}),Object.entries(j0).forEach(([e,t])=>{t.classList.toggle("active",e===i)}),i==="chassis"&&requestAnimationFrame(()=>{ht&&typeof ht.resize=="function"&&ht.resize()})}dd.forEach(i=>{i.addEventListener("click",()=>Z0(i.dataset.tab))});const $e={scaleProfile:At,trackId:"us-driveway-scurve",steeringMode:"4ws-sync",coachCount:2,targetSpeedKmh:10,powertrain:"electric",surface:"auto",cameraMode:"fit",showEnvelope:!0,playing:!0},cc=Pe.querySelector("#brand-subtitle"),dc=Pe.querySelector("#tab-btn-map"),mo=Pe.querySelector("#sim-track"),J0=Pe.querySelector("#sim-track-desc"),Q0=Pe.querySelector("#sim-ab-banner"),br=Pe.querySelector("#sim-play-pause"),ev=Pe.querySelector("#sim-reset"),oi=Pe.querySelector("#sim-coaches"),hd=Pe.querySelector("#sim-coaches-val"),li=Pe.querySelector("#sim-speed"),ud=Pe.querySelector("#sim-speed-val"),tv=Pe.querySelector("#sim-pt-elec"),hc=Pe.querySelector("#sim-pt-comb"),nv=Pe.querySelector("#tel-offtrack"),iv=Pe.querySelector("#tel-offtrack-cur"),av=Pe.querySelector("#tel-swept"),rv=Pe.querySelector("#tel-road-width"),uc=Pe.querySelector("#tel-curb"),sv=Pe.querySelector("#tel-jackknife"),ov=Pe.querySelector("#tel-hitch"),lv=Pe.querySelector("#tel-speed"),cv=Pe.querySelector("#tel-power"),dv=Pe.querySelector("#tel-torque"),fc=Pe.querySelector("#tel-energy-label"),pc=Pe.querySelector("#tel-soc"),mc=Pe.querySelector("#tel-range"),hv=Pe.querySelector("#tel-temp-label"),uv=Pe.querySelector("#tel-temp"),fv=Pe.querySelector("#tel-dist"),pv=Pe.querySelector("#card-curb"),mv=Pe.querySelector("#card-offtrack"),gv=Pe.querySelector("#card-temp");function fd(i){const e=_c(i),t=i==="us-mini"?"us-driveway-scurve":"s-curve";$e.trackId=e.some(n=>n.id===t)?t:e[0]?.id??"s-curve",mo.innerHTML=e.map(n=>`<option value="${pn(n.id)}" ${n.id===$e.trackId?"selected":""}>${pn(n.name)}</option>`).join("")}fd(At);function vv(i){if(!i)return;const e=Number(i.maxOffTrackM??0),t=Number(i.currentOffTrackM??0),n=Number(i.sweptPathWidthM??0),a=Number(i.roadWidthM??0),r=Number(i.maxHitchAngleDeg??0),o=Number(i.speedKmh??0),s=Number(i.powerKw??0),l=Number(i.torqueNm??0),c=Number(i.gradePct??0),p=Number(i.batterySocPct??100),h=Number(i.rangeRemainingKm??0),u=Number(i.motorTempC??(At==="us-mini"?22:42)),m=Number(i.distanceM??0),v=!!i.curbCollision,_=At==="us-mini"?.25:.6;if(nv.textContent=`${e.toFixed(2)} m`,iv.textContent=`Instant: ${t.toFixed(2)} m`,mv.className=`telem-card ${e>_?"status-warn":"status-ok"}`,av.textContent=`${n.toFixed(2)} m`,rv.textContent=`Road: ${a.toFixed(1)} m`,uc.textContent=v?"CURB STRIKE!":"CLEAR",uc.style.color=v?"var(--accent-rose)":"var(--accent-emerald)",pv.className=`telem-card ${v?"status-danger":"status-ok"}`,sv.textContent=i.jackknifeRisk==="HIGH"?"HIGH HITCH ANGLE!":i.jackknifeRisk==="MODERATE"?"Moderate articulation":"Articulation stable",ov.textContent=`${r.toFixed(1)}°`,lv.textContent=`Speed: ${o.toFixed(1)} km/h`,cv.textContent=`${s.toFixed(1)} kW`,dv.textContent=`${Math.round(l)} Nm · Grade ${c.toFixed(1)}%`,$e.powertrain==="electric")fc.textContent="Battery SoC / Range",pc.textContent=`${p.toFixed(1)}%`,mc.textContent=`${h.toFixed(1)} km est. range`;else{const d=Number(i.fuelRemainingL??(At==="us-mini"?6.5:110));fc.textContent=$e.powertrain==="gas"?"Gas Tank / Range":"Diesel Fuel / Range",pc.textContent=`${d.toFixed(1)} L`,mc.textContent=`${h.toFixed(1)} km est. range`}hv.textContent=At==="us-mini"?"Motor Temp (22°C Amb)":"Motor Temp (42°C Amb)",uv.textContent=`${u.toFixed(1)}°C`,gv.className=`telem-card ${u>85?"status-warn":""}`,fv.textContent=`Dist: ${Math.round(m)} m`}const rn=Rd(Pe.querySelector("#sim-canvas-host"),{scaleProfile:$e.scaleProfile,trackId:$e.trackId,steeringMode:$e.steeringMode,coachCount:$e.coachCount,targetSpeedKmh:$e.targetSpeedKmh,powertrain:$e.powertrain,surfaceOverride:$e.surface},vv);function Ha(){const e=_c(At).find(r=>r.id===$e.trackId);if(J0.textContent=e?.description??e?.name??"",typeof rn.getComparisonSummary!="function")return;const t=rn.getComparisonSummary();if(!t)return;const n=t["4ws-sync"]??t.fourWs??t.sync,a=t["2ws-standard"]??t.twoWs??t.standard;if(n&&a){const r=Number(n.maxOffTrackM??0),o=Number(a.maxOffTrackM??0),s=o>0?((1-r/o)*100).toFixed(0):"0";Q0.innerHTML=`
      <div>
        <strong>4WS vs 2WS A/B Check (${At==="us-mini"?"1:2.5 Mini":"1:1 Mali"}, ${$e.coachCount} coaches):</strong>
        4WS cuts off-tracking by <strong>${s}%</strong>
      </div>
      <div class="ab-metrics">
        <span style="color:var(--accent-emerald);">4WS Sync: ${r.toFixed(2)} m ${n.curbCollision?"(Curb Hit)":"(CLEAR)"}</span>
        <span style="color:var(--accent-rose);">2WS Standard: ${o.toFixed(2)} m ${a.curbCollision?"(CURB STRIKE)":"(Clear)"}</span>
      </div>
    `}}mo.addEventListener("change",()=>{$e.trackId=mo.value,rn.setConfig({trackId:$e.trackId}),Ha()});Pe.querySelectorAll("#sim-steering .seg-btn").forEach(i=>{i.addEventListener("click",()=>{$e.steeringMode=i.dataset.val,Pe.querySelectorAll("#sim-steering .seg-btn").forEach(e=>{e.classList.toggle("active",e===i),e.classList.toggle("emerald",e===i&&$e.steeringMode==="4ws-sync"),e.classList.toggle("rose",e===i&&$e.steeringMode==="2ws-standard")}),rn.setConfig({steeringMode:$e.steeringMode}),Ha()})});oi.addEventListener("input",()=>{$e.coachCount=Number(oi.value),hd.textContent=`${$e.coachCount} coach${$e.coachCount>1?"es":""}`,rn.setConfig({coachCount:$e.coachCount}),Ha()});li.addEventListener("input",()=>{$e.targetSpeedKmh=Number(li.value),ud.textContent=`${$e.targetSpeedKmh} km/h`,rn.setConfig({targetSpeedKmh:$e.targetSpeedKmh}),Ha()});Pe.querySelectorAll("#sim-powertrain .seg-btn").forEach(i=>{i.addEventListener("click",()=>{$e.powertrain=i.dataset.val,Pe.querySelectorAll("#sim-powertrain .seg-btn").forEach(e=>{e.classList.toggle("active",e===i),e.classList.toggle("emerald",e===i&&$e.powertrain==="electric")}),rn.setConfig({powertrain:$e.powertrain})})});Pe.querySelectorAll("#sim-surface .seg-btn").forEach(i=>{i.addEventListener("click",()=>{$e.surface=i.dataset.val,Pe.querySelectorAll("#sim-surface .seg-btn").forEach(e=>{e.classList.toggle("active",e===i),e.classList.toggle("cyan",e===i)}),rn.setConfig({surfaceOverride:$e.surface})})});Pe.querySelectorAll("#sim-camera .seg-btn").forEach(i=>{i.addEventListener("click",()=>{$e.cameraMode=i.dataset.val,Pe.querySelectorAll("#sim-camera .seg-btn").forEach(e=>e.classList.toggle("active",e===i)),rn.setCameraMode($e.cameraMode)})});Pe.querySelector("#sim-envelope").addEventListener("change",i=>{$e.showEnvelope=i.target.checked,rn.setShowEnvelope($e.showEnvelope)});br.addEventListener("click",()=>{$e.playing=!$e.playing,$e.playing?(rn.play(),br.textContent="Pause"):(rn.pause(),br.textContent="Play")});ev.addEventListener("click",()=>{rn.reset(),$e.playing||($e.playing=!0,rn.play(),br.textContent="Pause")});const pd=Pe.querySelector("#cad-3d-host"),md=Pe.querySelector("#cad-2d-host"),gc=Pe.querySelector("#cad-callout-chips"),yv=Pe.querySelector("#cad-inspector-detail"),go=Pe.querySelector("#cad-steer"),_v=Pe.querySelector("#cad-steer-val"),gd=Pe.querySelector("#cad-layers-group"),xv=Pe.querySelector("#cad-exploded-wrap"),Sv=Pe.querySelector("#cad-2d-subview-group"),vd=Pe.querySelector("#cad-viewport-title"),yd=Pe.querySelector("#cad-reset-cam"),Mv=Pe.querySelector("#cad-pt-elec"),vc=Pe.querySelector("#cad-pt-comb"),bv=Pe.querySelector("#cad-layer-frame-label");let Ra="ladder-frame";function Ev(i){return i==="us-mini"?G0:F0}function Ur(i){const e=Ev(At);Ra=i||Ra;const t=e.find(a=>a.id===Ra)||e[0];if(!t)return;Ra=t.id,gc.innerHTML=e.map(a=>`
      <button type="button" class="callout-chip ${a.id===t.id?"active":""}" data-callout="${pn(a.id)}">
        ${pn(a.name)}
      </button>
    `).join(""),gc.querySelectorAll(".callout-chip").forEach(a=>{a.addEventListener("click",()=>{const r=a.dataset.callout;Ur(r),ht&&typeof ht.selectCallout=="function"&&ht.selectCallout(r),Zt&&typeof Zt.selectCallout=="function"&&Zt.selectCallout(r)})});let n="";t.originTier?n=`<span class="badge ${t.originTier==="mali-local"?"badge-mali":t.originTier==="west-africa-regional"?"badge-regional":"badge-import"}">${pn(t.originTier)}</span>`:t.vendor&&(n=`<span class="badge badge-ev">${pn(t.vendor)}</span>`),yv.innerHTML=`
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;flex-wrap:wrap;">
      <div>
        <h3 style="margin:0;font-family:var(--font-display);font-size:16px;">${pn(t.name)}</h3>
        <div style="font-size:12px;color:var(--text-secondary);">${pn(t.category)}</div>
      </div>
      ${n}
    </div>
    <dl class="inspector-kv">
      <dt>Material</dt>
      <dd style="font-family:var(--font-sans);">${pn(t.material)}</dd>
      <dt>Dimensions</dt>
      <dd>${pn(t.dimensions)}</dd>
      <dt>Mass</dt>
      <dd>${pn(String(t.massKg))} kg (${Math.round(Number(t.massKg)*2.20462)} lb)</dd>
      <dt>Fabrication</dt>
      <dd style="font-family:var(--font-sans);">${pn(t.fabLocation)}</dd>
    </dl>
    <p style="margin:0;font-size:12.5px;color:var(--text-primary);">${pn(t.description)}</p>
  `}ht=D0(pd,i=>{i&&(Ur(i),Zt&&typeof Zt.selectCallout=="function"&&Zt.selectCallout(i))});Zt=k0(md,i=>{i&&(Ur(i),ht&&typeof ht.selectCallout=="function"&&ht.selectCallout(i))});Pe.querySelectorAll("#cad-mode .seg-btn").forEach(i=>{i.addEventListener("click",()=>{po=i.dataset.val,Pe.querySelectorAll("#cad-mode .seg-btn").forEach(t=>{t.classList.toggle("active",t===i),t.classList.toggle("cyan",t===i)});const e=po==="3d";pd.style.display=e?"block":"none",md.style.display=e?"none":"block",gd.style.display=e?"flex":"none",xv.style.display=e?"flex":"none",yd.style.display=e?"inline-flex":"none",Sv.style.display=e?"none":"flex",vd.textContent=e?`Tractor + Coach #1 — 3D Mechanical Assembly (${At==="us-mini"?"1:2.5 US Garage":"1:1 Mali"})`:`Tractor + Coach #1 — 2D Engineering Blueprints (${At==="us-mini"?"1:2.5 US Garage":"1:1 Mali"})`,e&&ht&&typeof ht.resize=="function"&&requestAnimationFrame(()=>ht.resize())})});Pe.querySelectorAll("#cad-2d-subview .seg-btn").forEach(i=>{i.addEventListener("click",()=>{Pe.querySelectorAll("#cad-2d-subview .seg-btn").forEach(e=>e.classList.toggle("active",e===i)),Zt&&typeof Zt.setView=="function"&&Zt.setView(i.dataset.val)})});function _d(i){_v.textContent=`${i>0?"+":""}${i}°`,ht&&typeof ht.setSteeringAngle=="function"&&ht.setSteeringAngle(i),Zt&&typeof Zt.setSteeringAngle=="function"&&Zt.setSteeringAngle(i)}go.addEventListener("input",()=>{_d(Number(go.value))});Pe.querySelector("#cad-steer-center").addEventListener("click",()=>{go.value="0",_d(0)});Pe.querySelectorAll("#cad-powertrain .seg-btn").forEach(i=>{i.addEventListener("click",()=>{const e=i.dataset.val;Pe.querySelectorAll("#cad-powertrain .seg-btn").forEach(t=>{t.classList.toggle("active",t===i),t.classList.toggle("emerald",t===i&&e==="electric")}),ht&&typeof ht.setPowertrain=="function"&&ht.setPowertrain(e)})});const yc={frame:!0,axles4ws:!0,suspension:!0,powertrain:!0,bodyShell:!0,solarRoof:!0};gd.querySelectorAll("input[data-layer]").forEach(i=>{i.addEventListener("change",()=>{yc[i.dataset.layer]=i.checked,ht&&typeof ht.setLayerVisibility=="function"&&ht.setLayerVisibility({...yc})})});Pe.querySelector("#cad-exploded").addEventListener("change",i=>{ht&&typeof ht.setExploded=="function"&&ht.setExploded(i.target.checked)});yd.addEventListener("click",()=>{ht&&typeof ht.resetCamera=="function"&&ht.resetCamera()});const bs=X0(Pe.querySelector("#feasibility-host"),At),Es=Y0(Pe.querySelector("#sourcing-map-host"),At);function xd(i,e=!0){At=i==="mali-full"?"mali-full":"us-mini";const t=At==="us-mini";Pe.querySelectorAll("#global-profile-switcher .profile-btn").forEach(r=>{r.classList.toggle("active",r.dataset.profile===At)}),t?(cc.innerHTML=`
      <span class="badge badge-ev" style="padding:1px 6px;font-size:10px;">1:2.5 US GARAGE</span>
      <span>2&quot;x2&quot; A36 Steel &middot; 48V BLDC / Predator 420cc &middot; Driveway S-Curve &amp; Off-the-Shelf US Vendors</span>
    `,dc.innerHTML='<span class="tab-badge">04</span> US Suppliers &amp; Build Guide'):(cc.innerHTML=`
      <span class="mali-flag-bar" aria-hidden="true"><span></span><span></span><span></span></span>
      <span>Bamako 4WS Shuttle &middot; S355 Modular Chassis &middot; S-Curve &amp; UEMOA Supply Chain</span>
    `,dc.innerHTML='<span class="tab-badge">04</span> Mali &amp; Regional Map'),$e.scaleProfile=At,fd(At),e&&(t?(oi.min="1",oi.max="3",$e.coachCount=2,oi.value="2",li.min="3",li.max="16",$e.targetSpeedKmh=10,li.value="10",$e.powertrain==="diesel"&&($e.powertrain="gas")):(oi.min="1",oi.max="4",$e.coachCount=3,oi.value="3",li.min="5",li.max="30",$e.targetSpeedKmh=18,li.value="18",$e.powertrain==="gas"&&($e.powertrain="diesel"))),hd.textContent=`${$e.coachCount} coach${$e.coachCount>1?"es":""}`,ud.textContent=`${$e.targetSpeedKmh} km/h`,tv.textContent=t?"48V LFP Electric":"Electric LFP",hc.textContent=t?"Predator 420cc Gas":"Diesel",hc.dataset.val=t?"gas":"diesel",Pe.querySelectorAll("#sim-powertrain .seg-btn").forEach(r=>{const o=r.dataset.val===$e.powertrain;r.classList.toggle("active",o),r.classList.toggle("emerald",o&&$e.powertrain==="electric")}),rn.setConfig({scaleProfile:At,trackId:$e.trackId,coachCount:$e.coachCount,targetSpeedKmh:$e.targetSpeedKmh,powertrain:$e.powertrain,surfaceOverride:$e.surface}),Ha(),bv.textContent=t?'2"x2" A36 Ladder Frame':"S355 Ladder Frame",Mv.textContent=t?"48V LFP":"Electric LFP",vc.textContent=t?"Predator 420cc Gas":"Diesel Donor",vc.dataset.val=t?"gas":"diesel";const a=Pe.querySelector("#cad-powertrain .seg-btn.active")?.dataset?.val||"electric";Pe.querySelectorAll("#cad-powertrain .seg-btn").forEach(r=>{const o=r.dataset.val===a;r.classList.toggle("active",o),r.classList.toggle("emerald",o&&a==="electric")}),ht&&typeof ht.setScaleProfile=="function"&&ht.setScaleProfile(At),ht&&typeof ht.setPowertrain=="function"&&ht.setPowertrain(a),Zt&&typeof Zt.setScaleProfile=="function"&&Zt.setScaleProfile(At),vd.textContent=po==="3d"?`Tractor + Coach #1 — 3D Mechanical Assembly (${t?"1:2.5 US Garage":"1:1 Mali"})`:`Tractor + Coach #1 — 2D Engineering Blueprints (${t?"1:2.5 US Garage":"1:1 Mali"})`,Ur(Ra),bs&&typeof bs.setProfile=="function"&&bs.setProfile(At),Es&&typeof Es.setProfile=="function"&&Es.setProfile(At)}Pe.querySelectorAll("#global-profile-switcher .profile-btn").forEach(i=>{i.addEventListener("click",()=>{i.dataset.profile!==At&&xd(i.dataset.profile,!0)})});xd("us-mini",!0);
